import Link from "next/link";
import { MilkBackground } from "@/components/ui/MilkBackground";
import { about } from "@/data/about";

/** "Về PG Food" trên nền sáng có hiệp sĩ lợi khuẩn (ảnh trang trại chỉ dùng ở chân trang) */
export function AboutFarm() {
  return (
    <section className="relative isolate overflow-hidden py-16 md:py-24">
      <div aria-hidden className="absolute inset-0 -z-20 bg-gradient-to-b from-white via-[#eef7fe] to-white" />
      <MilkBackground variant="page" />
      <div className="mx-auto max-w-3xl px-4 text-center">
        <p className="eyebrow">Về chúng tôi</p>
        <h2 className="section-title title-grad mt-1 text-2xl md:text-4xl">Thương hiệu PG Food</h2>
        <p className="mt-4 text-base font-semibold leading-relaxed text-ink/85 md:text-lg">{about.intro}</p>
        <Link href="/gioi-thieu" className="btn btn-blue btn-shine mt-6">Tìm hiểu thêm</Link>
      </div>
    </section>
  );
}

/** Băng cam kết màu xanh */
export function CommitBand() {
  return (
    <section className="mx-auto my-14 max-w-6xl px-4 md:my-20">
      <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-r from-[var(--color-sky-deep)] to-pg-blue px-6 py-10 text-center text-white shadow-[0_24px_50px_-28px_rgba(11,111,184,.8)] md:px-12">
        <div aria-hidden className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10" />
        <div aria-hidden className="absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-pg-gold/15" />
        <p className="relative text-sm font-extrabold uppercase tracking-[0.18em] text-white/80">Công ty TNHH Tập đoàn Phạm Group</p>
        <p className="font-script relative mt-2 text-4xl md:text-5xl">Plan Growth</p>
        <p className="relative mx-auto mt-2 max-w-2xl text-lg font-semibold text-white/90">Có kế hoạch để cùng nhau tăng trưởng – sản phẩm chất lượng cho gia đình, chính sách tốt cho đại lý.</p>
        <div className="relative mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/mua-hang" className="btn btn-red btn-shine neon-btn-red">Đặt mua ngay</Link>
          <Link href="/dai-ly" className="btn btn-gold neon-border-gold">Đăng ký làm đại lý</Link>
        </div>
      </div>
    </section>
  );
}
