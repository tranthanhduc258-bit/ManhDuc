/**
 * DANH MỤC SẢN PHẨM = sản phẩm viết sẵn trong src/data/products.ts
 *                   + sản phẩm khách tự thêm ở trang quản trị /crm (lưu trên Vercel Blob).
 */
import { unstable_cache } from "next/cache";
import { del, list, put } from "@vercel/blob";
import { products as baseProducts, type Product } from "@/data/products";

export type AdminProduct = Product & { hidden?: boolean; createdAt?: string };

const PREFIX = "catalog/products";
export const CATALOG_TAG = "catalog";
const hasStore = () => Boolean(process.env.BLOB_READ_WRITE_TOKEN);

/** Đọc trực tiếp (không cache) – dùng trong trang quản trị */
export async function readAdminProducts(): Promise<AdminProduct[]> {
  if (!hasStore()) return [];
  const { blobs } = await list({ prefix: PREFIX });
  if (!blobs.length) return [];
  const latest = blobs.sort((a, b) => +new Date(b.uploadedAt) - +new Date(a.uploadedAt))[0];
  const res = await fetch(latest.url, { cache: "no-store" });
  return res.ok ? ((await res.json()) as AdminProduct[]) : [];
}

export async function writeAdminProducts(items: AdminProduct[]) {
  const { blobs: old } = await list({ prefix: PREFIX });
  await put(`${PREFIX}.json`, JSON.stringify(items), { access: "public", addRandomSuffix: true, contentType: "application/json" });
  if (old.length) await del(old.map((b) => b.url));
}

const cachedAdminProducts = unstable_cache(readAdminProducts, ["catalog-admin-products"], { tags: [CATALOG_TAG] });

/** Toàn bộ sản phẩm hiển thị trên web */
export async function getCatalog(): Promise<Product[]> {
  const extra = await cachedAdminProducts().catch(() => [] as AdminProduct[]);
  return [...baseProducts, ...extra.filter((p) => !p.hidden)];
}

export async function findProduct(slug: string) {
  return (await getCatalog()).find((p) => p.slug === slug);
}

export const baseSlugs = new Set(baseProducts.map((p) => p.slug));
