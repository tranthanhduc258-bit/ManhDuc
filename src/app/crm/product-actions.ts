"use server";
import { del, put } from "@vercel/blob";
import { revalidatePath, updateTag } from "next/cache";
import { categories } from "@/data/categories";
import type { Product } from "@/data/products";
import { isLoggedIn } from "@/lib/crm";
import { CATALOG_TAG, baseSlugs, readAdminProducts, writeAdminProducts, type AdminProduct } from "@/lib/catalog";

export type SaveResult = { ok: boolean; msg: string; at?: number };

const THEMES = ["pink", "red", "green", "purple", "yellow", "blue", "brown"] as const;
const MAX_IMAGES = 8;
const isBlobUrl = (u: string) => /^https:\/\/[a-z0-9]+\.public\.blob\.vercel-storage\.com\//.test(u);

function slugify(s: string) {
  return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/gi, "d").toLowerCase()
    .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 70) || "san-pham";
}

function refresh() {
  updateTag(CATALOG_TAG);
  revalidatePath("/", "layout");
}

async function guard() {
  if (!(await isLoggedIn())) throw new Error("Phiên đăng nhập đã hết, vui lòng đăng nhập lại.");
  if (!process.env.BLOB_READ_WRITE_TOKEN) throw new Error("Chưa kết nối kho lưu trữ (Vercel Blob).");
}

const str = (f: FormData, k: string, max = 2000) => String(f.get(k) ?? "").trim().slice(0, max);

export async function saveProduct(_: SaveResult | null, f: FormData): Promise<SaveResult> {
  try {
    await guard();
    const name = str(f, "name", 160);
    const category = str(f, "category");
    const size = str(f, "size", 160);
    if (!name || !size) return { ok: false, msg: "Vui lòng nhập Tên sản phẩm và Quy cách." };
    if (!categories.some((c) => c.slug === category)) return { ok: false, msg: "Vui lòng chọn ngành hàng." };

    const items = await readAdminProducts();
    const editing = str(f, "slug");
    const current = editing ? items.find((p) => p.slug === editing) : undefined;
    if (editing && !current) return { ok: false, msg: "Không tìm thấy sản phẩm cần sửa." };

    let slug = current?.slug || slugify(name);
    if (!current) {
      const taken = new Set([...baseSlugs, ...items.map((p) => p.slug)]);
      const root = slug;
      for (let i = 2; taken.has(slug); i++) slug = `${root}-${i}`;
    }

    // Ảnh: giữ ảnh cũ (theo thứ tự) + tải ảnh mới lên
    let keep: string[] = [];
    try { keep = (JSON.parse(str(f, "keepImages", 20000) || "[]") as string[]).filter((u) => current?.images.includes(u)); } catch {}
    const files = f.getAll("newImages").filter((x): x is File => x instanceof File && x.size > 0);
    if (keep.length + files.length === 0) return { ok: false, msg: "Vui lòng thêm ít nhất 1 ảnh sản phẩm." };
    if (keep.length + files.length > MAX_IMAGES) return { ok: false, msg: `Tối đa ${MAX_IMAGES} ảnh cho mỗi sản phẩm.` };
    if (files.some((x) => !x.type.startsWith("image/") || x.size > 3 * 1024 * 1024)) return { ok: false, msg: "Ảnh không hợp lệ hoặc quá lớn (tối đa 3MB/ảnh)." };
    const uploaded = await Promise.all(
      files.map((file, i) =>
        put(`products/${slug}-${i + 1}.${file.type === "image/png" ? "png" : file.type === "image/jpeg" ? "jpg" : "webp"}`, file, {
          access: "public", addRandomSuffix: true, contentType: file.type,
        }).then((b) => b.url),
      ),
    );

    const packs = str(f, "packs", 2000).split("\n").map((l) => l.split("|").map((s) => s.trim())).filter((a) => a[0])
      .slice(0, 6).map(([label, sz]) => ({ label: label.slice(0, 40), size: (sz || label).slice(0, 80), bottles: 0 }));
    const theme = str(f, "theme") as Product["theme"];
    const price = Math.max(0, Math.round(Number(str(f, "retailPrice").replace(/[^\d]/g, "")) || 0));

    const product: AdminProduct = {
      slug, name, category, size,
      retailPrice: price,
      images: [...keep, ...uploaded],
      highlights: [str(f, "h1", 60), str(f, "h2", 60), str(f, "h3", 60)].filter(Boolean),
      status: str(f, "status") === "coming-soon" ? "coming-soon" : "available",
      featured: f.get("featured") === "on",
      theme: THEMES.includes(theme as (typeof THEMES)[number]) ? theme : "blue",
      badge: str(f, "badge", 30) || undefined,
      packs: packs.length > 1 ? packs : undefined,
      description: str(f, "description", 4000) || undefined,
      ingredients: str(f, "ingredients", 4000) || undefined,
      storage: str(f, "storage", 2000) || undefined,
      hidden: current?.hidden,
      createdAt: current?.createdAt || new Date().toISOString(),
    };
    if (!product.highlights.length) product.highlights = [categories.find((c) => c.slug === category)!.name];

    const next = current ? items.map((p) => (p.slug === slug ? product : p)) : [...items, product];
    await writeAdminProducts(next);
    const removed = (current?.images || []).filter((u) => !product.images.includes(u) && isBlobUrl(u));
    if (removed.length) await del(removed).catch(() => {});
    refresh();
    return { ok: true, msg: current ? "Đã lưu thay đổi." : `Đã thêm sản phẩm. Xem tại /san-pham/${slug}`, at: Date.now() };
  } catch (e) {
    return { ok: false, msg: e instanceof Error ? e.message : "Có lỗi, vui lòng thử lại." };
  }
}

export async function toggleProduct(slug: string): Promise<SaveResult> {
  try {
    await guard();
    const items = await readAdminProducts();
    await writeAdminProducts(items.map((p) => (p.slug === slug ? { ...p, hidden: !p.hidden } : p)));
    refresh();
    return { ok: true, msg: "Đã cập nhật.", at: Date.now() };
  } catch (e) {
    return { ok: false, msg: e instanceof Error ? e.message : "Có lỗi." };
  }
}

export async function deleteProduct(slug: string): Promise<SaveResult> {
  try {
    await guard();
    const items = await readAdminProducts();
    const target = items.find((p) => p.slug === slug);
    if (!target) return { ok: false, msg: "Không tìm thấy sản phẩm." };
    await writeAdminProducts(items.filter((p) => p.slug !== slug));
    const urls = target.images.filter(isBlobUrl);
    if (urls.length) await del(urls).catch(() => {});
    refresh();
    return { ok: true, msg: "Đã xóa sản phẩm.", at: Date.now() };
  } catch (e) {
    return { ok: false, msg: e instanceof Error ? e.message : "Có lỗi." };
  }
}
