/**
 * THÔNG TIN DOANH NGHIỆP & CẤU HÌNH CHUNG
 * Sửa trực tiếp ở đây, toàn bộ website sẽ tự cập nhật.
 */
export const site = {
  brand: "PG Food",
  companyName: "CÔNG TY TNHH TẬP ĐOÀN PHẠM GROUP",
  companyNameEn: "PHAM GROUP COMPANY LIMITED",
  slogan: "Plan Growth",
  taxCode: "5702102594",
  address: "Thôn 2, Xã Hải Ninh, Thành phố Quảng Ninh, Việt Nam",
  /** Văn phòng giao dịch */
  office: "Số 557 phố Nguyễn Văn Cừ, Phường Bồ Đề, Thành phố Hà Nội",
  hotline: "0856 791 816",
  hotlineRaw: "0856791816",
  zaloUrl: "https://zalo.me/0856791816",
  email: "phamthanhtungxnk2015@gmail.com",
  representative: "Ông Phạm Thanh Tùng – Giám đốc",
  /** Tìm kiếm dùng cho bản đồ Google Maps nhúng ở trang Liên hệ */
  /** Bản đồ văn phòng Hà Nội (557 Nguyễn Văn Cừ): mã nhúng chính thức của Google Maps + link chỉ đường */
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3723.518099659878!2d105.8852833!3d21.051959599999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135a9828983d6d1%3A0xf613ee8c2cd83452!2zNTU3IMSQLiBOZ3V54buFbiBWxINuIEPhu6ssIELhu5MgxJDhu4EsIEjDoCBO4buZaSwgVmnhu4d0IE5hbQ!5e0!3m2!1svi!2s!4v1796647410558!5m2!1svi!2s",
  mapUrl: "https://www.google.com/maps/place/557+%C4%90.+Nguy%E1%BB%85n+V%C4%83n+C%E1%BB%AB,+B%E1%BB%93+%C4%90%E1%BB%81,+H%C3%A0+N%E1%BB%99i/@21.0519596,105.8852833,17z",
  logo: "/logo-pg-food.png",
  ogImage: "/og-pg-food-4.jpg",

  /** Thông tin chuyển khoản hiển thị ở trang Đặt hàng & chính sách thanh toán */
  bank: {
    // TODO: điền thông tin tài khoản ngân hàng thật. Khi còn trống, web chỉ ghi "nhân viên sẽ gửi thông tin chuyển khoản".
    bankName: "",
    accountNumber: "",
    accountName: "",
  },

  /** Logo "Đã thông báo Bộ Công Thương" ở chân trang – bật khi đã có */
  bctNotified: {
    enabled: false,
    image: "/bct-da-thong-bao.png", // TODO: chép ảnh logo BCT vào public/
    url: "", // TODO: đường dẫn hồ sơ trên online.gov.vn
  },


  /** Bật/tắt hiệu ứng */
  features: {
    cursorGlow: true, // vệt sáng vàng đi theo con trỏ trên máy tính
  },
} as const;

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");
