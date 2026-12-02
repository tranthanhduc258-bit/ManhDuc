"use client";

import Image from "next/image";
import Link from "next/link";
import { m } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ArrowRightIcon, ChevronIcon } from "@/components/Icons";
import { Curve } from "@/components/ui/Scenery";
import { MilkBackground } from "@/components/ui/MilkBackground";
import { Slogan } from "@/components/ui/Slogan";
import { HeroVisual } from "./HeroVisual";
import { t } from "@/i18n";

/**
 * Banner trang chủ tràn màn hình trên nền trời – đồng cỏ (vẽ SVG), trượt 2 slide:
 * 1) Ollaa hương dâu (chai động + thành phần bay)  2) Chun Yi Tian + slogan Plan Growth.
 * Hai slide xếp chồng cùng ô lưới nên chiều cao không nhảy khi chuyển.
 */
export function HeroSlider({ cytImage, cytAlt }: { cytImage: string; cytAlt: string }) {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const startX = useRef<number | null>(null);
  const total = 2;

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(() => setIdx((i) => (i + 1) % total), 8000);
    return () => clearTimeout(id);
  }, [idx, paused]);

  const go = (d: number) => setIdx((i) => (i + d + total) % total);

  const slides = [
    <div key="ollaa" className="grid items-center gap-6 md:grid-cols-2 md:gap-10">
      <div className="relative text-center md:text-left">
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
          <Link href="/san-pham/ollaa-loc-4" className="btn btn-ghost text-lg">Xem sản phẩm</Link>
        </div>
      </div>
      <div className="order-first mx-auto w-full max-w-[340px] md:order-none md:max-w-[480px]">
        {/* Ảnh quảng cáo Ollaa giữ nguyên 100%, chỉ nổi lên khi rê chuột / chạm */}
        <Link href="/san-pham/ollaa-loc-4" className="product-pop block overflow-hidden rounded-[2rem] ring-4 ring-white" aria-label="Xem sản phẩm Ollaa hương dâu">
          <Image src="/products/ollaa-dau.jpg" alt="Sữa chua uống lợi khuẩn Ollaa hương dâu" width={1200} height={1200} priority sizes="(max-width: 768px) 340px, 480px" className="block h-auto w-full" />
        </Link>
      </div>
    </div>,
    <div key="cyt" className="grid items-center gap-8 md:grid-cols-2 md:gap-10">
      <div className="text-center md:text-left">
        <p className="inline-flex items-center gap-2 rounded-full bg-white/85 px-4 py-1.5 text-sm font-bold text-pg-green ring-1 ring-pg-green/20">
          <span className="nav-dot" aria-hidden /> {t.home.heroKicker}
        </p>
        <p className="mt-4 text-5xl tracking-tight md:text-7xl">
          <Slogan neon />
        </p>
        <h2 className="title-grad mt-4 text-2xl font-black leading-tight md:text-4xl">{t.home.heroTitle}</h2>
        <p className="mx-auto mt-3 max-w-xl text-base font-semibold leading-relaxed text-ink/80 md:mx-0 md:text-lg">{t.home.heroText}</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center md:justify-start">
          <Link href="/mua-hang" className="btn btn-red btn-shine text-lg">
            {t.common.buyNow} <ArrowRightIcon width={20} height={20} />
          </Link>
          <Link href="/dai-ly" className="btn btn-gold neon-border-gold text-lg">{t.common.becomeDealer}</Link>
        </div>
      </div>
      <HeroVisual src={cytImage} alt={cytAlt} />
    </div>,
  ];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Sản phẩm nổi bật"
      className="relative isolate overflow-hidden pb-16 pt-6 md:pb-24 md:pt-10"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onPointerDown={(e) => (startX.current = e.clientX)}
      onPointerUp={(e) => {
        if (startX.current === null) return;
        const dx = e.clientX - startX.current;
        startX.current = null;
        if (Math.abs(dx) > 60) go(dx < 0 ? 1 : -1);
      }}
    >
      <h1 className="sr-only">PG Food – Sữa chua uống lợi khuẩn Ollaa và Chun Yi Tian</h1>
      <div aria-hidden className="absolute inset-0 -z-20 bg-gradient-to-b from-[#cfe8fb] via-[#e9f5fe] to-white" />
      <MilkBackground />
      {/* lớp trắng mờ giúp chữ dễ đọc */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_25%_45%,rgba(255,255,255,.88),rgba(255,255,255,.55)_40%,rgba(255,255,255,0)_70%)] max-md:bg-[linear-gradient(180deg,rgba(255,255,255,.75),rgba(255,255,255,.55)_60%,rgba(255,255,255,0))]" />

      <div className="mx-auto grid max-w-6xl px-4">
        {slides.map((s, i) => (
          <m.div
            key={i}
            className="col-start-1 row-start-1"
            initial={false}
            animate={{ opacity: i === idx ? 1 : 0, x: i === idx ? 0 : i < idx ? -40 : 40 }}
            transition={{ duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
            style={{ pointerEvents: i === idx ? "auto" : "none", visibility: i === idx ? "visible" : "hidden" }}
            aria-hidden={i !== idx}
            {...(i !== idx ? { inert: true } : {})}
          >
            {s}
          </m.div>
        ))}
      </div>

      {/* điều khiển */}
      <button type="button" onClick={() => go(-1)} aria-label="Slide trước" className="absolute left-3 top-1/2 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/80 text-pg-blue shadow-md hover:bg-white lg:grid">
        <ChevronIcon width={22} height={22} className="rotate-180" />
      </button>
      <button type="button" onClick={() => go(1)} aria-label="Slide sau" className="absolute right-3 top-1/2 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/80 text-pg-blue shadow-md hover:bg-white lg:grid">
        <ChevronIcon width={22} height={22} />
      </button>
      <div className="absolute inset-x-0 bottom-14 z-10 flex justify-center gap-2 md:bottom-20">
        {slides.map((_, i) => (
          <button key={i} type="button" onClick={() => setIdx(i)} aria-label={`Chuyển tới slide ${i + 1}`} aria-current={i === idx} className="grid h-6 w-8 place-items-center">
            <span className={`block h-2.5 rounded-full transition-all ${i === idx ? "w-7 bg-pg-red" : "w-2.5 bg-white ring-1 ring-pg-blue/30"}`} />
          </button>
        ))}
      </div>
      <Curve position="bottom" color="#ffffff" />
    </section>
  );
}
