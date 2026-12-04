import Link from "next/link";
import { ArrowRightIcon } from "@/components/Icons";
import Image from "next/image";
import { Curve } from "@/components/ui/Scenery";
import { Slogan } from "@/components/ui/Slogan";
import { site } from "@/data/site";

/** Banner trang chủ: ảnh nền trời xanh – đồi cỏ có bò sữa hoạt hình, giới thiệu công ty */
export function HomeHero() {
  return (
    <section className="relative isolate overflow-hidden pb-40 pt-6 md:pb-52 md:pt-10">
      <h1 className="sr-only">PG Food – Công ty TNHH Tập đoàn Phạm Group</h1>
      <Image src="/scenes/banner-dong-co-2.jpg" alt="" fill priority sizes="100vw" className="-z-20 object-cover object-[center_bottom]" />
      {/* lớp trắng mờ giúp chữ dễ đọc */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_25%_45%,rgba(255,255,255,.88),rgba(255,255,255,.55)_40%,rgba(255,255,255,0)_70%)] max-md:bg-[linear-gradient(180deg,rgba(255,255,255,.7),rgba(255,255,255,.5)_60%,rgba(255,255,255,0))]" />
      <div className="mx-auto max-w-3xl px-4 md:py-6">
        <div className="text-center">
          <p className="eyebrow">{site.companyName}</p>
          <p className="mt-3 text-5xl tracking-tight md:text-7xl">
            <Slogan neon />
          </p>
          <h2 className="mt-4 text-2xl font-black leading-tight text-pg-blue md:text-4xl">Phân phối thực phẩm, đồ uống &amp; bánh kẹo</h2>
          <p className="mx-auto mt-3 max-w-xl text-base font-semibold leading-relaxed text-ink/80 md:text-lg">
            Sản phẩm chất lượng, nguồn gốc rõ ràng, giá hợp lý – giao hàng tận nơi và đồng hành cùng đại lý trên toàn quốc.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link href="/san-pham" className="btn btn-red btn-shine text-lg">
              Xem sản phẩm <ArrowRightIcon width={20} height={20} />
            </Link>
            <Link href="/dai-ly" className="btn btn-gold neon-border-gold text-lg">Làm đại lý</Link>
          </div>
        </div>
      </div>
      <Curve position="bottom" color="#ffffff" />
    </section>
  );
}
