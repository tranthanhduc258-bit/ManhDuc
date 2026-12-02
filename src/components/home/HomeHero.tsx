import Link from "next/link";
import { ArrowRightIcon } from "@/components/Icons";
import Image from "next/image";
import { Curve } from "@/components/ui/Scenery";

/** Banner trang chủ: ảnh nền trời xanh – đồi cỏ có bò sữa hoạt hình, sản phẩm mới Ollaa (ảnh gốc, nổi lên khi rê chuột) */
export function HomeHero() {
  return (
    <section className="relative isolate overflow-hidden pb-40 pt-6 md:pb-52 md:pt-10">
      <h1 className="sr-only">PG Food – Sữa chua uống lợi khuẩn Ollaa và Chun Yi Tian</h1>
      <Image src="/scenes/banner-dong-co.jpg" alt="" fill priority sizes="100vw" className="-z-20 object-cover object-[center_bottom]" />
      {/* lớp trắng mờ giúp chữ dễ đọc */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_25%_45%,rgba(255,255,255,.88),rgba(255,255,255,.55)_40%,rgba(255,255,255,0)_70%)] max-md:bg-[linear-gradient(180deg,rgba(255,255,255,.7),rgba(255,255,255,.5)_60%,rgba(255,255,255,0))]" />
      <div className="mx-auto max-w-3xl px-4 md:py-6">
        <div className="text-center">
          <p className="eyebrow">Sữa chua uống lợi khuẩn PG Food</p>
          <p className="font-script bounce-letters mt-2 text-5xl leading-tight text-[var(--color-pink)] drop-shadow-[0_3px_0_#fff] md:text-8xl" aria-label="Ollaa">
            {"Ollaa".split("").map((c, i) => (
              <span key={i} aria-hidden style={{ ["--i" as string]: i }}>{c}</span>
            ))}
          </p>
          <p className="mt-1 text-sm font-extrabold uppercase tracking-[0.2em] text-[#c2366b]">Little happy · Big love</p>
          <h2 className="mt-4 text-2xl font-black leading-tight text-pg-blue md:text-4xl">Sữa chua uống lợi khuẩn – 4 hương vị</h2>
          <p className="mx-auto mt-3 max-w-xl text-base font-semibold leading-relaxed text-ink/80 md:text-lg">
            Dâu, nguyên bản, việt quất, dứa – lên men 72 giờ, vị chua ngọt dịu, chai 108ml xinh xắn cho bé và cả nhà.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link href="/mua-hang" className="btn btn-red btn-shine text-lg">
              Đặt mua ngay <ArrowRightIcon width={20} height={20} />
            </Link>
            <Link href="/dai-ly" className="btn btn-gold neon-border-gold text-lg">Làm đại lý</Link>
          </div>
        </div>
      </div>
      <Curve position="bottom" color="#ffffff" />
    </section>
  );
}
