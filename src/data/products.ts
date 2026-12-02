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
  theme?: "pink" | "red" | "green" | "purple" | "yellow" | "blue" | "brown";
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

/** ===== OLLAA – 4 hương vị, mỗi vị bán theo vỉ 5 chai / thùng 80 chai (chai 108ml) ===== */
const ollaaPacks = [
  { label: "Vỉ 5 chai", size: "5 chai x 108ml", bottles: 5 },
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
    size: "Vỉ 5 chai / Thùng 80 chai x 108ml",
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

/** ===== BÁNH KẸO & ĐỒ ĂN VẶT – thông tin đọc từ ảnh bao bì; TODO: đối chiếu nhãn phụ tiếng Việt, điền giá ===== */
const snack = (p: Omit<Product, "status" | "retailPrice"> & { retailPrice?: number }): Product => ({
  status: "available",
  retailPrice: 0, // TODO: giá bán lẻ
  ...p,
});

products.push(
  snack({
    slug: "banh-que-socola-thick-cut",
    name: "Bánh que phủ socola Thick-Cut (Qiaomannong) – 4 vị",
    category: "banh-quy",
    size: "Hộp 15g · thùng 12 x 20 hộp",
    images: ["/products/banh-que-thick-cut.jpg", "/products/banh-que-thick-cut-sua.jpg", "/products/banh-que-thick-cut-matcha.jpg"],
    highlights: ["Vị sữa, dâu, cacao, matcha", "Que bánh phủ socola giòn", "Hạn dùng 12 tháng"],
    theme: "blue",
    featured: true,
    description:
      "Bánh que giòn phủ lớp socola dày, rắc hạt cốm giòn bên ngoài. Có 4 vị: sữa thơm béo, dâu chua ngọt, cacao đậm đà và matcha thanh mát. Hộp nhỏ 15g tiện mang theo, phù hợp làm quà vặt cho bé và dân văn phòng.",
    ingredients: "Bánh que phủ socola (sản phẩm socola dùng bơ cacao thay thế). Thành phần chi tiết in trên bao bì.",
    storage: "Bảo quản nơi khô ráo, thoáng mát, tránh ánh nắng trực tiếp và nhiệt độ cao. Hạn sử dụng 12 tháng, ngày sản xuất in trên bao bì.",
  }),
  snack({
    slug: "banh-quy-nhan-shin-choctim",
    name: "Bánh quy nhân Crayon Shin-chan × Choctim",
    category: "banh-quy",
    size: "Hộp 48g",
    images: ["/products/banh-quy-shin.jpg"],
    highlights: ["Vị socola, vị dâu", "Nhân kem mềm", "Kèm thẻ hình Shin"],
    theme: "brown",
    featured: true,
    description:
      "Bánh quy giòn nhân kem, hộp in hình nhân vật Shin cậu bé bút chì đáng yêu. Hai vị socola thơm đậm và dâu ngọt dịu. Mỗi hộp kèm 1 thẻ hình sưu tầm.",
    ingredients: "Thành phần chi tiết in trên bao bì.",
    storage: "Bảo quản nơi khô ráo, thoáng mát, tránh ánh nắng trực tiếp. Ngày sản xuất và hạn dùng in ở đáy hộp.",
  }),
  snack({
    slug: "banh-quy-pizza-heshan",
    name: "Bánh quy pizza mix vị HeShan",
    category: "banh-quy",
    size: "Túi 206g · thùng 16 túi",
    images: ["/products/banh-quy-heshan.jpg"],
    highlights: ["6 vị trong một túi", "Gói nhỏ riêng từng chiếc", "Hợp làm quà"],
    theme: "pink",
    featured: true,
    description:
      "Bánh quy đế giòn hình pizza mini với nhiều lớp nhân: socola dâu, sữa hạnh nhân, socola, sữa chua nam việt quất, sữa hạt trái cây. Mỗi chiếc đóng gói riêng, túi 206g nhiều vị.",
    ingredients: "Thành phần chi tiết in trên bao bì.",
    storage: "Bảo quản nơi khô ráo, thoáng mát, tránh ánh nắng trực tiếp. Hạn dùng in trên bao bì.",
  }),
  snack({
    slug: "keo-boc-dau-tay-say-lanh",
    name: "Kẹo bọc dâu tây sấy lạnh Te Yi Shi – 4 vị",
    category: "keo-socola",
    size: "Gói 60g · thùng 40 gói",
    images: ["/products/keo-dau-tay-say-lanh.jpg"],
    highlights: ["Nguyên trái dâu sấy lạnh", "Vị matcha, sữa, socola, hoa hồng", "Gói 60g"],
    theme: "pink",
    featured: true,
    description:
      "Nguyên trái dâu tây sấy lạnh giòn xốp, bọc ngoài lớp socola mịn. Có 4 vị: matcha, sữa, socola và hoa hồng. Chua nhẹ của dâu hòa với vị ngọt béo của lớp vỏ.",
    ingredients: "Dâu tây sấy lạnh, lớp phủ socola theo vị. Thành phần chi tiết in trên bao bì.",
    storage: "Bảo quản nơi khô ráo, thoáng mát, tránh nhiệt độ cao để socola không chảy. Hạn dùng in trên bao bì.",
  }),
  snack({
    slug: "socola-marshmallow-matcha-oi",
    name: "Kẹo marshmallow phủ socola vị matcha ổi",
    category: "keo-socola",
    size: "Gói 52g",
    images: ["/products/marshmallow-matcha-oi.jpg"],
    highlights: ["Marshmallow mềm xốp", "Phủ socola vị ổi", "Nhân matcha"],
    theme: "green",
    description: "Viên marshmallow mềm xốp phủ socola vị ổi hồng, lõi matcha thanh nhẹ – vị chua ngọt lạ miệng.",
    ingredients: "Sản phẩm socola phủ. Thành phần chi tiết in trên bao bì.",
    storage: "Bảo quản nơi khô ráo, thoáng mát, tránh nhiệt độ cao. Hạn dùng in trên bao bì.",
  }),
  snack({
    slug: "keo-cao-su-bingo-bum",
    name: "Kẹo cao su xúc xắc nhân thạch chảy Bingo Bum",
    category: "keo-cao-su",
    size: "Lọ 200 viên x 4g · thùng 12 lọ",
    images: ["/products/keo-bingo-bum.jpg"],
    highlights: ["Hình xúc xắc vui nhộn", "Nhân thạch chảy", "Lọ 200 viên"],
    theme: "blue",
    featured: true,
    description:
      "Kẹo cao su hình xúc xắc, bên trong có nhân thạch chảy nhiều màu. Lọ 200 viên phù hợp bày bán lẻ tại cửa hàng tạp hóa, căng tin trường học.",
    ingredients: "Thành phần chi tiết in trên bao bì.",
    storage: "Bảo quản nơi khô ráo, thoáng mát, đậy kín nắp sau khi mở. Hạn dùng in trên bao bì.",
  }),
  snack({
    slug: "keo-cao-su-extra",
    name: "Kẹo cao su Wrigley's Extra – lọ",
    category: "keo-cao-su",
    size: "Lọ",
    images: ["/products/keo-cao-su-extra.jpg"],
    highlights: ["Vị việt quất, bạc hà, dâu", "Dạng lọ tiện dụng"],
    theme: "green",
    description: "Kẹo cao su Wrigley's Extra dạng lọ với các vị việt quất, bạc hà và dâu. Hơi thở thơm mát, tiện để trên xe hoặc bàn làm việc.",
    ingredients: "Thành phần chi tiết in trên bao bì.",
    storage: "Bảo quản nơi khô ráo, thoáng mát. Hạn dùng in trên bao bì.",
  }),
  snack({
    slug: "mi-gion-funny-castle",
    name: "Mì giòn tẩm gia vị Funny Castle",
    category: "mi-an-vat",
    size: "Gói 28g · thùng 20 bịch x 12 gói",
    images: ["/products/mi-gion-funny-castle.jpg"],
    highlights: ["Mì giòn ăn liền", "Vị gà", "Gói nhỏ 28g"],
    theme: "red",
    featured: true,
    description: "Mì giòn tẩm gia vị vị gà, ăn trực tiếp như snack. Gói nhỏ 28g, giòn rụm đậm vị – món ăn vặt quen thuộc của học sinh.",
    ingredients: "Thành phần chi tiết in trên bao bì.",
    storage: "Bảo quản nơi khô ráo, thoáng mát. Dùng ngay sau khi mở gói. Hạn dùng in trên bao bì.",
  }),
  snack({
    slug: "mi-udon-tron-kong-chai-dao",
    name: "Mì udon trộn sốt tương Kong Chai Dao",
    category: "mi-an-vat",
    size: "Gói 230g (mì 200g + sốt 30g)",
    images: ["/products/mi-udon-kong-chai-dao.jpg"],
    highlights: ["Sẵn sàng sau 60 giây", "Mì tươi ít béo, ít muối", "Kèm gói sốt tương"],
    theme: "blue",
    description: "Mì udon tươi sợi to dai kèm gói sốt tương đậm đà. Chế biến nhanh khoảng 60 giây – tiện cho bữa sáng hoặc bữa phụ.",
    ingredients: "Mì udon tươi, gói sốt tương. Thành phần chi tiết in trên bao bì.",
    storage: "Bảo quản nơi khô ráo, thoáng mát, tránh ánh nắng trực tiếp. Hạn dùng in trên bao bì.",
  }),
);

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
