"use client";
import Image from "next/image";
import Link from "next/link";
import { useActionState, useEffect, useMemo, useState, useTransition } from "react";
import { categories } from "@/data/categories";
import type { AdminProduct } from "@/lib/catalog";
import { ProductCard } from "@/components/product/ProductCard";
import { deleteProduct, saveProduct, toggleProduct, type SaveResult } from "./product-actions";

const THEMES: [string, string][] = [["blue", "Xanh dương"], ["pink", "Hồng"], ["red", "Đỏ"], ["green", "Xanh lá"], ["purple", "Tím"], ["yellow", "Vàng"], ["brown", "Nâu"]];
type Img = { url: string; file?: File };
type FormState = { [k in "slug" | "name" | "category" | "size" | "retailPrice" | "packs" | "h1" | "h2" | "h3" | "theme" | "badge" | "status" | "description" | "ingredients" | "storage"]: string } & { featured: boolean };
const empty: FormState = { slug: "", name: "", category: categories[0].slug, size: "", retailPrice: "", packs: "", h1: "", h2: "", h3: "", theme: "blue", badge: "", featured: true, status: "available", description: "", ingredients: "", storage: "" };

/** Thu nhỏ ảnh trước khi tải lên (cạnh dài tối đa 1400px, WebP) */
async function shrink(file: File): Promise<File> {
  try {
    const bmp = await createImageBitmap(file);
    const k = Math.min(1, 1400 / Math.max(bmp.width, bmp.height));
    const c = Object.assign(document.createElement("canvas"), { width: Math.round(bmp.width * k), height: Math.round(bmp.height * k) });
    c.getContext("2d")!.drawImage(bmp, 0, 0, c.width, c.height);
    const blob = await new Promise<Blob | null>((r) => c.toBlob(r, "image/webp", 0.86));
    return blob ? new File([blob], file.name.replace(/\.\w+$/, "") + ".webp", { type: "image/webp" }) : file;
  } catch {
    return file;
  }
}

export default function ProductAdmin({ items }: { items: AdminProduct[] }) {
  const [v, setV] = useState<FormState>(empty);
  const [imgs, setImgs] = useState<Img[]>([]);
  const [state, action, pending] = useActionState<SaveResult | null, FormData>(saveProduct, null);
  const [msg, setMsg] = useState<SaveResult | null>(null);
  const [busy, startBusy] = useTransition();
  const set = (k: Exclude<keyof FormState, "featured">) => (e: { target: { value: string } }) => setV((s) => ({ ...s, [k]: e.target.value }));

  useEffect(() => {
    if (!state) return;
    setMsg(state);
    if (state.ok) { setV(empty); setImgs([]); }
  }, [state]);

  const edit = (p: AdminProduct) => {
    setV({
      slug: p.slug, name: p.name, category: p.category, size: p.size, retailPrice: p.retailPrice ? String(p.retailPrice) : "",
      packs: (p.packs || []).map((x) => `${x.label} | ${x.size}`).join("\n"),
      h1: p.highlights[0] || "", h2: p.highlights[1] || "", h3: p.highlights[2] || "",
      theme: p.theme || "blue", badge: p.badge || "", featured: p.featured !== false, status: p.status,
      description: p.description || "", ingredients: p.ingredients || "", storage: p.storage || "",
    });
    setImgs(p.images.map((url) => ({ url })));
    setMsg(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const addFiles = async (list: FileList | null) => {
    if (!list) return;
    const files = await Promise.all([...list].slice(0, 8).map(shrink));
    setImgs((s) => [...s, ...files.map((file) => ({ url: URL.createObjectURL(file), file }))].slice(0, 8));
  };
  const move = (i: number, d: number) => setImgs((s) => {
    const j = i + d; if (j < 0 || j >= s.length) return s;
    const n = [...s]; [n[i], n[j]] = [n[j], n[i]]; return n;
  });

  const submit = (fd: FormData) => {
    fd.set("keepImages", JSON.stringify(imgs.filter((x) => !x.file).map((x) => x.url)));
    fd.delete("newImages");
    imgs.filter((x) => x.file).forEach((x) => fd.append("newImages", x.file!));
    if (!v.featured) fd.delete("featured");
    action(fd);
  };

  const run = (fn: () => Promise<SaveResult>, confirmText?: string) => {
    if (confirmText && !window.confirm(confirmText)) return;
    startBusy(async () => setMsg(await fn()));
  };

  const preview = useMemo(() => ({
    slug: v.slug || "xem-truoc", name: v.name || "Tên sản phẩm", category: v.category, size: v.size || "Quy cách",
    retailPrice: Number(v.retailPrice.replace(/[^\d]/g, "")) || 0, images: imgs.length ? [imgs[0].url] : ["/products/hai-be-trong.png"],
    highlights: [v.h1 || categories.find((c) => c.slug === v.category)?.name || ""], status: "available" as const,
  }), [v, imgs]);

  const L = ({ children, hint }: { children: React.ReactNode; hint?: string }) => (
    <span className="mb-1 block text-sm font-semibold text-pg-blue">{children}{hint && <span className="ml-1 font-normal text-slate-500">{hint}</span>}</span>
  );

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
      <form action={submit} className="space-y-4 rounded-3xl bg-white p-5 shadow ring-1 ring-pg-blue/10 sm:p-7">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-xl font-extrabold text-pg-blue">{v.slug ? "Sửa sản phẩm" : "Thêm sản phẩm mới"}</h2>
          {v.slug && <button type="button" onClick={() => { setV(empty); setImgs([]); }} className="text-sm font-semibold text-pg-red underline">Hủy sửa</button>}
        </div>
        <input type="hidden" name="slug" value={v.slug} />
        <label className="block"><L>Tên sản phẩm *</L><input name="name" value={v.name} onChange={set("name")} className="field" required maxLength={160} /></label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block"><L>Ngành hàng *</L>
            <select name="category" value={v.category} onChange={set("category")} className="field">
              {categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
            </select>
          </label>
          <label className="block"><L hint="(để trống = Liên hệ)">Giá bán lẻ (đ)</L><input name="retailPrice" value={v.retailPrice} onChange={set("retailPrice")} inputMode="numeric" className="field" placeholder="Liên hệ" /></label>
        </div>
        <label className="block"><L>Quy cách *</L><input name="size" value={v.size} onChange={set("size")} className="field" required placeholder="VD: Vỉ 5 chai / Thùng 80 chai x 108ml" /></label>
        <label className="block"><L hint="(mỗi dòng 1 lựa chọn: Tên | Chi tiết; để trống nếu chỉ 1 loại)">Các quy cách cho khách chọn</L>
          <textarea name="packs" value={v.packs} onChange={set("packs")} rows={2} className="field" placeholder={"Vỉ 5 chai | 5 chai x 108ml\nThùng 80 chai | 80 chai x 108ml"} /></label>
        <div><L hint="(hiện thành nhãn ✓ trên trang sản phẩm; dòng 1 hiện trên ảnh)">Điểm nổi bật</L>
          <div className="grid gap-2 sm:grid-cols-3">
            {(["h1", "h2", "h3"] as const).map((k, i) => <input key={k} name={k} value={v[k]} onChange={set(k)} className="field" maxLength={60} placeholder={["VD: 72 giờ lên men", "VD: Hương dâu", "VD: Bổ sung lợi khuẩn"][i]} />)}
          </div>
        </div>
        <div>
          <L hint="(tối đa 8 ảnh; ảnh đầu tiên là ảnh đại diện)">Ảnh sản phẩm *</L>
          <div className="flex flex-wrap gap-3">
            {imgs.map((im, i) => (
              <div key={im.url} className="relative h-24 w-24 overflow-hidden rounded-xl bg-cream ring-1 ring-pg-blue/15">
                <Image src={im.url} alt="" fill unoptimized className="object-contain p-1" />
                <div className="absolute inset-x-0 bottom-0 flex justify-between bg-black/45 text-xs text-white">
                  <button type="button" onClick={() => move(i, -1)} className="px-1.5" aria-label="Lên trước">◀</button>
                  <button type="button" onClick={() => setImgs((s) => s.filter((_, j) => j !== i))} className="px-1.5" aria-label="Bỏ ảnh">✕</button>
                  <button type="button" onClick={() => move(i, 1)} className="px-1.5" aria-label="Ra sau">▶</button>
                </div>
                {i === 0 && <span className="absolute left-1 top-1 rounded bg-pg-red px-1 text-[10px] font-bold text-white">Ảnh chính</span>}
              </div>
            ))}
            {imgs.length < 8 && (
              <label className="grid h-24 w-24 cursor-pointer place-items-center rounded-xl border-2 border-dashed border-pg-blue/30 text-center text-xs font-semibold text-pg-blue hover:bg-cream">
                + Thêm ảnh
                <input type="file" accept="image/*" multiple className="hidden" onChange={(e) => { addFiles(e.target.files); e.target.value = ""; }} />
              </label>
            )}
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          <label className="block"><L>Màu chủ đạo</L>
            <select name="theme" value={v.theme} onChange={set("theme")} className="field">{THEMES.map(([k, n]) => <option key={k} value={k}>{n}</option>)}</select></label>
          <label className="block"><L>Trạng thái</L>
            <select name="status" value={v.status} onChange={set("status")} className="field"><option value="available">Đang bán</option><option value="coming-soon">Sắp ra mắt</option></select></label>
          <label className="block"><L hint="(VD: Mới)">Nhãn</L><input name="badge" value={v.badge} onChange={set("badge")} className="field" maxLength={30} /></label>
        </div>
        <label className="flex items-center gap-2 font-semibold text-pg-blue">
          <input type="checkbox" name="featured" checked={v.featured} onChange={(e) => setV((s) => ({ ...s, featured: e.target.checked }))} className="h-5 w-5 accent-[var(--color-pg-red)]" />
          Hiển thị ở trang chủ
        </label>
        <label className="block"><L>Mô tả sản phẩm</L><textarea name="description" value={v.description} onChange={set("description")} rows={4} className="field" /></label>
        <label className="block"><L>Thành phần</L><textarea name="ingredients" value={v.ingredients} onChange={set("ingredients")} rows={3} className="field" /></label>
        <label className="block"><L>Hướng dẫn bảo quản</L><textarea name="storage" value={v.storage} onChange={set("storage")} rows={2} className="field" /></label>
        {msg && <p className={`rounded-xl px-4 py-3 text-sm font-medium ${msg.ok ? "bg-green-50 text-green-700" : "bg-red-50 text-pg-red"}`}>{msg.msg}</p>}
        <button className="btn btn-red w-full" disabled={pending}>{pending ? "Đang lưu…" : v.slug ? "Lưu thay đổi" : "Thêm sản phẩm"}</button>
      </form>

      <aside className="space-y-6">
        <div>
          <p className="mb-2 text-sm font-semibold text-slate-500">Xem trước thẻ sản phẩm (rê chuột để xem hiệu ứng)</p>
          <div className="pointer-events-auto max-w-[340px]"><ProductCard product={preview} /></div>
        </div>
        <div className="rounded-3xl bg-white p-5 shadow ring-1 ring-pg-blue/10">
          <h3 className="mb-3 font-extrabold text-pg-blue">Sản phẩm đã thêm ({items.length})</h3>
          {!items.length && <p className="text-sm text-slate-500">Chưa có sản phẩm nào.</p>}
          <ul className="space-y-3">
            {items.map((p) => (
              <li key={p.slug} className={`flex gap-3 rounded-2xl p-2 ring-1 ring-slate-100 ${p.hidden ? "opacity-60" : ""}`}>
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-cream"><Image src={p.images[0]} alt="" fill sizes="56px" className="object-contain p-1" /></div>
                <div className="min-w-0 flex-1 text-sm">
                  <Link href={`/san-pham/${p.slug}`} target="_blank" className="line-clamp-2 font-semibold text-pg-blue hover:underline">{p.name}</Link>
                  {p.hidden && <span className="text-xs font-semibold text-pg-red">Đang ẩn</span>}
                  <div className="mt-1 flex gap-3 text-xs font-semibold">
                    <button type="button" disabled={busy} onClick={() => edit(p)} className="text-pg-blue underline">Sửa</button>
                    <button type="button" disabled={busy} onClick={() => run(() => toggleProduct(p.slug))} className="text-slate-600 underline">{p.hidden ? "Hiện" : "Ẩn"}</button>
                    <button type="button" disabled={busy} onClick={() => run(() => deleteProduct(p.slug), `Xóa hẳn "${p.name}"?`)} className="text-pg-red underline">Xóa</button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </div>
  );
}
