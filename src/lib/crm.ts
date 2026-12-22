/**
 * CRM – xem danh sách khách hàng đã gửi form trên website.
 * Dữ liệu đọc từ Google Sheet (qua Apps Script), không lưu thêm ở nơi khác.
 * Tài khoản quản trị đặt trong biến môi trường CRM_USER / CRM_PASS (không ghi trong code).
 */
import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";
import { getCatalog } from "@/lib/catalog";

export const CRM_COOKIE = "pg_crm";
const MAX_AGE = 8 * 60 * 60; // 8 giờ

const key = () => `${process.env.CRM_PASS || ""}|${process.env.GOOGLE_SCRIPT_SECRET || ""}|${process.env.CRM_USER || ""}`;
const sign = (v: string) => createHmac("sha256", key()).update(v).digest("hex");

function same(a: string, b: string) {
  const x = Buffer.from(a), y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

export function checkLogin(user: string, pass: string) {
  const u = process.env.CRM_USER, p = process.env.CRM_PASS;
  if (!u || !p) return false;
  return same(user.trim(), u) && same(pass, p);
}

export function newSession() {
  const exp = String(Math.floor(Date.now() / 1000) + MAX_AGE);
  return { value: `${exp}.${sign(exp)}`, maxAge: MAX_AGE };
}

export async function isLoggedIn() {
  const v = (await cookies()).get(CRM_COOKIE)?.value || "";
  const [exp, sig] = v.split(".");
  if (!exp || !sig || !process.env.CRM_PASS) return false;
  return Number(exp) * 1000 > Date.now() && same(sig, sign(exp));
}

export type Customer = {
  kind: "Mua hàng" | "Đại lý";
  code: string; time: string; name: string; phone: string; province: string;
  address: string; detail: string; note: string; status: string;
  /** Từng sản phẩm khách chọn (chỉ tên + số lượng, đã bỏ quy cách) */
  items: { name: string; qty: string }[];
};

/** "Tên – Vỉ 5 chai (5 chai x 108ml) x2" → { name: "Tên", qty: "2 × Vỉ 5 chai" } */
function parseItems(detail: string, names: string[]) {
  return detail.split("\n").map((l) => l.trim()).filter(Boolean).map((line) => {
    const m = line.match(/^(.*) \(.*\) x(\d+)$/);
    const head = m ? m[1] : line;
    const qty = m ? m[2] : "";
    const base = names.filter((n) => head.startsWith(n)).sort((a, b) => b.length - a.length)[0];
    const pack = base ? head.slice(base.length).replace(/^ – /, "").trim() : "";
    return { name: base || head, qty: pack ? `${qty} × ${pack}` : qty };
  });
}

export async function fetchCustomers(): Promise<{ list: Customer[]; error?: string }> {
  const url = process.env.GOOGLE_SCRIPT_URL;
  if (!url) return { list: [], error: "Chưa cấu hình GOOGLE_SCRIPT_URL." };
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action: "list", secret: process.env.GOOGLE_SCRIPT_SECRET || "" }),
      redirect: "follow",
      cache: "no-store",
      signal: AbortSignal.timeout(20000),
    });
    const j = JSON.parse(await res.text()) as { ok?: boolean; orders?: string[][]; dealers?: string[][]; error?: string };
    if (!j.ok || !j.orders) return { list: [], error: `Apps Script chưa có chức năng đọc dữ liệu – cần cập nhật Code.gs và Deploy bản mới${j.error ? ` (${j.error})` : ""}.` };
    const names = (await getCatalog().catch(() => [])).map((p) => p.name);
    const orders = j.orders.map((r): Customer => ({
      kind: "Mua hàng", code: r[0], time: r[1], name: r[2], phone: r[3], province: r[4],
      address: r[5], detail: r[6], note: r[9], status: r[10], items: parseItems(r[6], names),
    }));
    const dealers = (j.dealers || []).map((r): Customer => ({
      kind: "Đại lý", code: r[0], time: r[1], name: r[2], phone: r[3], province: r[4],
      address: [r[7], r[6]].filter(Boolean).join(" – "), detail: r[5], note: r[8], status: r[9],
      items: [{ name: `Đăng ký: ${r[5] || "đại lý"}`, qty: "" }],
    }));
    return { list: [...orders, ...dealers].reverse() };
  } catch {
    return { list: [], error: "Không đọc được dữ liệu từ Google Sheet. Thử lại sau." };
  }
}
