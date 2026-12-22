import { findProduct } from "@/lib/catalog";
import { makeCode, vnNow } from "@/lib/codes";
import { notifyAll, orderMessage } from "@/lib/notify";
import { getDestination } from "@/lib/orderDestination";
import { fail, preflight, withDedupe } from "@/lib/submit";
import type { OrderItem, OrderRecord } from "@/lib/types";
import { clean, isValidVnPhone, normalizePhone } from "@/lib/validation";

/** Nhận yêu cầu "Liên hệ mua hàng" – không thanh toán trên web, nhân viên gọi chốt đơn */
export async function POST(req: Request) {
  const pre = await preflight(req, "PG");
  if ("stop" in pre) return pre.stop;
  const { body, submissionId } = pre;

  const name = clean(body.name, 100);
  const phone = normalizePhone(clean(body.phone, 20));
  const province = clean(body.province, 60);
  const address = clean(body.address, 300);
  const note = clean(body.note, 1000);

  const fields: Record<string, string> = {};
  if (!name) fields.name = "required";
  if (!isValidVnPhone(phone)) fields.phone = "invalid";
  if (!province) fields.province = "required";
  if (!address) fields.address = "required";
  if (Object.keys(fields).length) return fail(400, "Vui lòng kiểm tra lại thông tin", fields);

  // Tên & giá luôn lấy từ dữ liệu trên máy chủ
  const rawItems = Array.isArray(body.items) ? body.items.slice(0, 50) : [];
  const items: OrderItem[] = [];
  for (const it of rawItems as { slug?: unknown; qty?: unknown; pack?: unknown }[]) {
    const p = await findProduct(String(it?.slug ?? ""));
    const qty = Math.floor(Number(it?.qty));
    if (!p || p.status !== "available" || !Number.isFinite(qty) || qty < 1 || qty > 999) continue;
    // Sản phẩm có nhiều quy cách → ghi rõ quy cách khách chọn
    const pack = p.packs ? p.packs[Math.min(Math.max(0, Math.floor(Number(it?.pack) || 0)), p.packs.length - 1)] : null;
    const name = pack ? `${p.name} – ${pack.label}` : p.name;
    if (items.some((x) => x.name === name)) continue;
    items.push({ slug: p.slug, name, size: pack ? pack.size : p.size, qty, unitPrice: p.retailPrice, lineTotal: p.retailPrice * qty });
  }
  if (!items.length) return fail(400, "Vui lòng chọn ít nhất 1 sản phẩm", { products: "required" });

  const total = items.every((i) => i.unitPrice > 0) ? items.reduce((s, i) => s + i.lineTotal, 0) : 0;
  const contentKey = `order:${phone}:${items.map((i) => `${i.slug}x${i.qty}`).join(",")}`;

  return withDedupe([`order:${submissionId}`, contentKey], async () => {
    const order: OrderRecord = {
      code: makeCode("PG"),
      createdAt: vnNow(),
      submissionId,
      name, phone, province, address, note, items, total,
      status: "Mới",
    };
    await getDestination().saveOrder(order);
    await notifyAll(`Đơn hàng mới ${order.code}`, orderMessage(order));
    return order.code;
  });
}
