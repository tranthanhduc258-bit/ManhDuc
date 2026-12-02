"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, m } from "framer-motion";
import { useEffect, useState } from "react";
import { CheckIcon, CloseIcon } from "@/components/Icons";
import { Price } from "@/components/ui/Price";
import { Curve } from "@/components/ui/Scenery";
import { MilkBackground } from "@/components/ui/MilkBackground";
import type { Product } from "@/data/products";
import { categories } from "@/data/categories";

/** Nền màu theo dòng sản phẩm: Ollaa hồng dâu, Chun Yi Tian đỏ kem */
const blob = {
  pink: "from-[#ffd3e2] via-[#ffe6ef] to-[#fff5f9]",
  red: "from-[#ffe1c7] via-[#fff0e3] to-[#fffaf4]",
  green: "from-[#d4f0d2] via-[#e9f8e7] to-[#f6fcf5]",
  purple: "from-[#e2d9fb] via-[#efe9fd] to-[#f8f5ff]",
  yellow: "from-[#ffeeb0] via-[#fff6d6] to-[#fffcef]",
  blue: "from-[#d6e8fb] via-[#e9f3fd] to-[#f6faff]",
  brown: "from-[#f0dcc8] via-[#f8ece0] to-[#fdf8f2]",
} as const;

/**
 * Dòng sản phẩm kiểu Titimilk: thẻ sản phẩm nghiêng trên mảng màu, bật ra lần lượt khi cuộn tới.
 * Bấm vào sản phẩm → sản phẩm phóng to nổi lên giữa màn hình (hiệu ứng chia sẻ vị trí).
 */
export function ProductLines({ products }: { products: Product[] }) {
  const [open, setOpen] = useState<Product | null>(null);
  // Chia theo ngành hàng; chỉ hiện các ngành đang có sản phẩm
  const lines = categories.filter((c) => products.some((p) => p.category === c.slug));
  const [cat, setCat] = useState<string>(lines[0]?.slug ?? "");
  const shown = products.filter((p) => p.category === cat).slice(0, 8);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-b from-[var(--color-sky)] to-[#f5faff] py-16 md:py-24">
      <MilkBackground variant="page" />
      <Curve position="top" color="#ffffff" />
      <div className="mx-auto max-w-6xl px-4">
        <div className="text-center">
          <p className="eyebrow">Sản phẩm PG Food</p>
          <h2 className="section-title title-grad mt-1 text-2xl md:text-4xl">Các ngành hàng</h2>
          <p className="mx-auto mt-3 max-w-xl font-semibold text-ink/70">Chọn ngành hàng, bấm vào sản phẩm để xem lớn hơn.</p>
        </div>
        <div role="tablist" aria-label="Ngành hàng" className="-mx-4 mt-8 flex gap-2 overflow-x-auto px-4 pb-1 md:justify-center">
          {lines.map((c) => (
            <button key={c.slug} type="button" role="tab" aria-selected={cat === c.slug} onClick={() => setCat(c.slug)}
              className={`min-h-11 shrink-0 rounded-full px-5 text-[15px] font-extrabold transition ${cat === c.slug ? "bg-pg-red text-white shadow-md" : "bg-white text-pg-blue ring-1 ring-[var(--color-sky)] hover:bg-pg-blue/10"}`}>
              {c.name}
            </button>
          ))}
        </div>
        <ul key={cat} className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {shown.map((p, i) => (
            <m.li
              key={p.slug}
              initial={{ opacity: 0, y: 60, scale: 0.6, rotate: i % 2 ? 8 : -8 }}
              whileInView={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ type: "spring", stiffness: 160, damping: 12, delay: i * 0.1 }}
            >
              <div className="group relative flex h-full flex-col overflow-hidden rounded-[28px] bg-white shadow-[0_14px_34px_-22px_rgba(11,111,184,.55)] ring-1 ring-[var(--color-sky)] transition-transform duration-300 hover:-translate-y-1.5">
                <button type="button" onClick={() => setOpen(p)} className="relative block aspect-square cursor-zoom-in overflow-hidden" aria-label={`Xem lớn: ${p.name}`}>
                  <span aria-hidden className={`absolute inset-4 rounded-[40%_60%_55%_45%/50%_45%_55%_50%] bg-gradient-to-br ${blob[p.theme ?? "red"]} transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110`} />
                  <m.span layoutId={`pimg-${p.slug}`} className="absolute inset-6 block">
                    <Image src={p.images[0]} alt={p.name} fill sizes="(max-width: 640px) 90vw, 280px" className="rotate-[-4deg] rounded-2xl object-contain transition-transform duration-500 group-hover:rotate-0 group-hover:scale-105" />
                  </m.span>
                  {p.badge && <span className="absolute left-3 top-3 rounded-full bg-[var(--color-pink)] px-3 py-1 text-xs font-extrabold text-white shadow-[0_0_14px_rgba(236,79,134,.6)]">{p.badge}</span>}
                </button>
                <div className="flex flex-1 flex-col px-5 pb-5">
                  <h3 className="text-[17px] font-extrabold leading-snug text-pg-blue">{p.name.replace("Sữa chua uống lợi khuẩn ", "")}</h3>
                  <p className="mt-1 text-sm font-semibold text-ink/65">{p.size}</p>
                  <div className="mt-auto flex items-center justify-between gap-2 pt-3">
                    <Price value={p.retailPrice} className="text-lg" />
                    <Link href={`/mua-hang?sp=${p.slug}`} className="btn btn-red btn-shine min-h-10 px-4 py-2 text-sm">Đặt mua</Link>
                  </div>
                </div>
              </div>
            </m.li>
          ))}
        </ul>
        <div className="mt-8 text-center">
          <Link href={`/san-pham?nganh=${cat}`} className="btn btn-ghost">Xem tất cả sản phẩm</Link>
        </div>
      </div>
      <Curve position="bottom" color="#ffffff" />

      {/* sản phẩm phóng to */}
      <AnimatePresence>
        {open && (
          <m.div
            className="fixed inset-0 z-[70] grid place-items-center bg-pg-blue/45 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            role="dialog"
            aria-modal="true"
            aria-label={open.name}
          >
            <m.div
              className="relative grid max-h-[90dvh] w-full max-w-3xl overflow-auto rounded-[32px] bg-white p-5 shadow-2xl md:grid-cols-2 md:gap-6 md:p-8"
              initial={{ scale: 0.85, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20, opacity: 0 }}
              transition={{ type: "spring", stiffness: 220, damping: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button type="button" onClick={() => setOpen(null)} aria-label="Đóng" className="absolute right-3 top-3 z-10 grid h-11 w-11 place-items-center rounded-full bg-[var(--color-sky)] text-pg-blue hover:bg-pg-blue hover:text-white">
                <CloseIcon />
              </button>
              <div className="relative aspect-square">
                <span aria-hidden className={`absolute inset-0 rounded-[40%_60%_55%_45%/50%_45%_55%_50%] bg-gradient-to-br ${blob[open.theme ?? "red"]}`} />
                <m.span layoutId={`pimg-${open.slug}`} className="absolute inset-3 block">
                  <Image src={open.images[0]} alt={open.name} fill sizes="(max-width: 768px) 90vw, 380px" className="rounded-3xl object-contain" />
                </m.span>
              </div>
              <div className="mt-4 flex flex-col md:mt-0 md:justify-center">
                <h3 className="pr-10 text-2xl font-black leading-snug text-pg-blue">{open.name}</h3>
                <p className="mt-1 font-semibold text-ink/65">{open.size}</p>
                <Price value={open.retailPrice} className="mt-3 text-3xl" />
                <ul className="mt-4 space-y-2">
                  {open.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2 font-semibold text-pg-green">
                      <CheckIcon width={18} height={18} /> {h}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <Link href={`/mua-hang?sp=${open.slug}`} className="btn btn-red btn-shine flex-1">Đặt mua</Link>
                  <Link href={`/san-pham/${open.slug}`} className="btn btn-ghost flex-1">Xem chi tiết</Link>
                </div>
              </div>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </section>
  );
}
