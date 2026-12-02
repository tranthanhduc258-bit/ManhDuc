/**
 * DỮ LIỆU SẢN PHẨM
 * - Thêm sản phẩm mới: chép 1 khối { ... } và sửa lại, web tự hiện ra.
 * - retailPrice = 0  → hiện chữ "Liên hệ" (khách vẫn chọn được sản phẩm ở trang Liên hệ mua hàng).
 * - status: "available" (đang bán) | "coming-soon" (sắp ra mắt).
 * - Ảnh đặt trong thư mục public/products/.
 */
export type Product = {
  slug: string;
  name: string;
  category: string;
  size: string;
  retailPrice: number;
  images: string[];
  highlights: string[];
  status: "available" | "coming-soon";
  featured?: boolean;
  /** Màu chủ đạo của dòng sản phẩm trên web: "pink" (Ollaa) | "red" (Chun Yi Tian) */
  theme?: "pink" | "red" | "green" | "purple" | "yellow";
  /** Nhãn nổi bật trên thẻ, ví dụ "Mới" */
  badge?: string;
  /** Các quy cách bán của cùng một sản phẩm (khách chọn khi đặt mua). Bỏ trống → dùng `size`. */
  packs?: { label: string; size: string; bottles: number }[];
  /** Các tab ở trang chi tiết. Bỏ trống thì dùng nội dung chung bên dưới. */
  description?: string;
  ingredients?: string;
  storage?: string;
  /** Ảnh giấy công bố sản phẩm (đặt trong public/). Để trống → hiện "Đang cập nhật". */
  declarationImages?: string[];
};

/** Nội dung chung cho dòng Chun Yi Tian (dùng khi sản phẩm không khai báo riêng) */
export const defaultProductInfo = {
  description:
    "Sữa chua uống lợi khuẩn Chun Yi Tian được lên men suốt 72 giờ, cho vị chua ngọt dịu, thanh mát và dễ uống. Chai nhỏ 108ml vừa vặn cho một lần thưởng thức – phù hợp để mang theo đi học, đi làm hay dùng cùng cả gia đình mỗi ngày.",
  // TODO: điền đúng thành phần theo nhãn phụ / hồ sơ công bố sản phẩm
  ingredients:
    "Thành phần chi tiết được ghi trên nhãn phụ tiếng Việt của sản phẩm. Thông tin đang được cập nhật trên website.",
  storage:
    "Bảo quản nơi khô ráo, thoáng mát, tránh ánh nắng trực tiếp. Ngon hơn khi uống lạnh. Lắc nhẹ trước khi dùng. Sau khi mở nắp nên dùng hết ngay. Xem hạn sử dụng in trên bao bì.",
};

/** ===== OLLAA – 4 hương vị, mỗi vị bán theo lốc 4 / khay 20 / thùng 80 chai 108ml ===== */
const ollaaPacks = [
  { label: "Lốc 4 chai", size: "4 chai x 108ml", bottles: 4 },
  { label: "Khay 20 chai", size: "20 chai x 108ml", bottles: 20 },
  { label: "Thùng 80 chai", size: "80 chai x 108ml", bottles: 80 },
];
// Dịch từ nhãn gốc tiếng Anh (giống nhau cho 4 vị). TODO: đối chiếu với nhãn phụ tiếng Việt / hồ sơ công bố.
const ollaaIngredients =
  "Nước tinh khiết, siro bắp giàu fructose, sữa bột gầy (≥2,2%), đường trắng, sữa bột nguyên kem (≥0,2%), glucose, pectin, natri carboxymethyl cellulose, axit lactic, axit citric, sucralose, acesulfame kali, kali sorbat, màu tartrazine, màu sunset yellow, màu caramel, lợi khuẩn (Lactobacillus delbrueckii subsp. bulgaricus, Streptococcus salivarius subsp. thermophilus, Bifidobacterium animalis subsp. lactis), hương liệu thực phẩm. Dị ứng: có sữa và sản phẩm từ sữa (chứa lactose). Đạm ≥0,7 g/100 g. Giá trị dinh dưỡng trong 100 ml: năng lượng 48,8 kcal · đạm 0,7 g · chất béo 0,18 g (bão hòa 0,11 g) · carbohydrate 6,8 g (tổng đường 5,0 g) · natri 38 mg.";
const ollaaStorage =
  "Bảo quản ở nhiệt độ phòng, tránh ánh nắng trực tiếp; sau khi mở nắp nên để lạnh và dùng sớm. Ngon hơn khi uống lạnh. Hạn sử dụng 9 tháng – ngày sản xuất và hạn dùng in trên thân chai hoặc nắp. Có thể có ít cặn lắng tự nhiên, lắc đều trước khi uống. Không dùng nếu chai phồng, sữa tách lớp hoặc vón cục; liên hệ nhà phân phối để được đổi.";

function ollaa(slug: string, file: string, flavor: string, taste: string, theme: Product["theme"]): Product {
  return {
    slug,
    name: `Sữa chua uống lợi khuẩn Ollaa ${flavor}`,
    category: "sua-chua-uong",
    size: "Lốc 4 / Khay 20 / Thùng 80 chai x 108ml",
    packs: ollaaPacks,
    retailPrice: 0, // TODO: giá bán lẻ
    images: [`/products/ollaa-${file}.jpg`, `/products/ollaa-${file}-nhan.jpg`],
    highlights: ["72 giờ lên men", flavor.charAt(0).toUpperCase() + flavor.slice(1), "Bổ sung lợi khuẩn"],
    status: "available",
    featured: true,
    theme,
    description: `Ollaa – “Milk everyday, little happy big love”: mỗi ngày một niềm vui nhỏ, một tình yêu lớn. Sữa chua uống lợi khuẩn ${flavor} lên men 72 giờ, ${taste}, đựng trong chai 108ml nhỏ gọn – món quà vặt yêu thích của bé và cả nhà. Sản phẩm của PG Food, sản xuất tại Trung Sơn, Quảng Đông (Trung Quốc). Hình ảnh trên web chỉ mang tính minh họa.`,
    ingredients: ollaaIngredients,
    storage: ollaaStorage,
  };
}

const ollaaFlavors: Product[] = [
  ollaa("ollaa-dau", "dau", "hương dâu", "vị chua ngọt dịu thơm mùi dâu", "pink"),
  ollaa("ollaa-nguyen-ban", "nguyen-ban", "vị nguyên bản", "vị sữa chua thanh mát, chua ngọt hài hòa", "green"),
  ollaa("ollaa-viet-quat", "viet-quat", "hương việt quất", "vị chua ngọt dịu thơm mùi việt quất", "purple"),
  ollaa("ollaa-dua", "dua", "hương dứa", "vị chua ngọt tươi mát thơm mùi dứa", "yellow"),
];

export const products: Product[] = [
  ...ollaaFlavors,
  {
    slug: "chun-yi-tian-loc-4",
    theme: "red",
    name: "Sữa chua uống lợi khuẩn Chun Yi Tian – Lốc 4 chai",
    category: "sua-chua-uong",
    size: "4 chai x 108ml",
    retailPrice: 0, // TODO: điền giá bán lẻ (đơn vị: đồng, ví dụ 25000)
    images: ["/products/chun-yi-tian-loc-4.jpg"],
    highlights: ["72 giờ lên men", "Bổ sung lợi khuẩn", "Vị chua ngọt dịu"],
    status: "available",
    featured: true,
  },
  {
    slug: "chun-yi-tian-khay-20",
    theme: "red",
    name: "Sữa chua uống lợi khuẩn Chun Yi Tian – Khay 20 chai",
    category: "sua-chua-uong",
    size: "20 chai x 108ml",
    retailPrice: 0, // TODO
    images: ["/products/chun-yi-tian-khay-20.jpg"],
    highlights: ["72 giờ lên men", "Bổ sung lợi khuẩn", "Tiện cho gia đình"],
    status: "available",
    featured: true,
  },
  {
    slug: "chun-yi-tian-thung-80",
    theme: "red",
    name: "Sữa chua uống lợi khuẩn Chun Yi Tian – Thùng 80 chai",
    category: "sua-chua-uong",
    size: "80 chai x 108ml",
    retailPrice: 0, // TODO
    images: ["/products/chun-yi-tian-thung-80.jpg"],
    highlights: ["72 giờ lên men", "Bổ sung lợi khuẩn", "Tiết kiệm nhất"],
    status: "available",
    featured: true,
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
