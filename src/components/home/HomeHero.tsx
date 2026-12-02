import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/Icons";
import { Curve, SkyScene } from "@/components/ui/Scenery";

/** Banner trang chủ: nền trời xanh – đồi cỏ có bò sữa vẽ nhỏ, sản phẩm mới Ollaa (ảnh gốc, nổi lên khi rê chuột) */
export function HomeHero() {
  return (
    <section className="relative isolate overflow-hidden pb-16 pt-6 md:pb-24 md:pt-10">
      <h1 className="sr-only">PG Food – Sữa chua uống lợi khuẩn Ollaa và Chun Yi Tian</h1>
      <SkyScene className="absolute inset-0 -z-20 h-full w-full" />
      {/* lớp trắng mờ giúp chữ dễ đọc */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_25%_45%,rgba(255,255,255,.88),rgba(255,255,255,.55)_40%,rgba(255,255,255,0)_70%)] max-md:bg-[linear-gradient(180deg,rgba(255,255,255,.7),rgba(255,255,255,.5)_60%,rgba(255,255,255,0))]" />
      <div className="mx-auto grid max-w-6xl items-center gap-6 px-4 md:grid-cols-[1.1fr_1fr] md:gap-10">
        <div className="text-center md:text-left">
          <span className="inline-flex items-center gap-2 rounded-full bg-[var(--color-pink)] px-4 py-1.5 text-sm font-extrabold text-white shadow-[0_8px_20px_-10px_rgba(236,79,134,.8)]">
            ✨ Sản phẩm mới
          </span>
          <p className="font-script bounce-letters mt-2 text-5xl leading-tight text-[var(--color-pink)] drop-shadow-[0_3px_0_#fff] md:text-8xl" aria-label="Ollaa">
            {"Ollaa".split("").map((c, i) => (
              <span key={i} aria-hidden style={{ ["--i" as string]: i }}>{c}</span>
            ))}
          </p>
          <p className="mt-1 text-sm font-extrabold uppercase tracking-[0.2em] text-[#c2366b]">Little happy · Big love</p>
          <h2 className="mt-4 text-2xl font-black leading-tight text-pg-blue md:text-4xl">Sữa chua uống lợi khuẩn hương dâu</h2>
          <p className="mx-auto mt-3 max-w-xl text-base font-semibold leading-relaxed text-ink/80 md:mx-0 md:text-lg">
            Lên men 72 giờ, vị chua ngọt dịu, chai 108ml xinh xắn – mỗi ngày một niềm vui nhỏ cho bé và cả nhà.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center md:justify-start">
            <Link href="/mua-hang?sp=ollaa-loc-4" className="btn btn-red btn-shine text-lg">
              Đặt mua Ollaa <ArrowRightIcon width={20} height={20} />
            </Link>
            <Link href="/dai-ly" className="btn btn-gold neon-border-gold text-lg">Làm đại lý</Link>
          </div>
        </div>
        <div className="order-first mx-auto w-full max-w-[280px] md:order-none md:max-w-[400px]">
          {/* Ảnh quảng cáo Ollaa giữ nguyên 100%, chỉ nổi lên khi rê chuột / chạm */}
          <Link href="/san-pham/ollaa-loc-4" className="product-pop block overflow-hidden rounded-[2rem] ring-4 ring-white" aria-label="Xem sản phẩm Ollaa hương dâu">
            <Image src="/products/ollaa-dau.jpg" alt="Sữa chua uống lợi khuẩn Ollaa hương dâu" width={1200} height={1200} priority sizes="(max-width: 768px) 280px, 400px" className="block h-auto w-full" />
          </Link>
        </div>
      </div>
      <Curve position="bottom" color="#ffffff" />
    </section>
  );
}
