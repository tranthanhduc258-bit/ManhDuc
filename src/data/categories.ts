/** Ngành hàng (danh mục). Thêm ngành mới: thêm 1 dòng, rồi dùng `slug` ở products.ts */
export const categories = [
  { slug: "sua-chua-uong", name: "Sữa chua uống" },
  { slug: "banh-quy", name: "Bánh quy & bánh que" },
  { slug: "keo-socola", name: "Kẹo & socola" },
  { slug: "keo-cao-su", name: "Kẹo cao su" },
  { slug: "mi-an-vat", name: "Mì & đồ ăn vặt" },
] as const;

export type CategorySlug = (typeof categories)[number]["slug"];
