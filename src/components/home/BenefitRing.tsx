"use client";

import Image from "next/image";
import { m } from "framer-motion";
import { useState } from "react";
import { BacteriaIcon, ClockIcon, SparkIcon, TruckIcon } from "@/components/Icons";
import { CountUp } from "@/components/ui/CountUp";
import { MilkBackground } from "@/components/ui/MilkBackground";
import { Slogan } from "@/components/ui/Slogan";

/** "Bé vui mỗi ngày": hai bé Ollaa ở giữa, 4 lợi ích chia hai bên (chữ viết tay như Titimilk) */
const benefits = [
  { Icon: ClockIcon, top: "Lên men", count: 72, bottom: "giờ" },
  { Icon: BacteriaIcon, top: "Bổ sung", bottom: "lợi khuẩn" },
  { Icon: SparkIcon, top: "Vị chua ngọt", bottom: "thơm dịu" },
  { Icon: TruckIcon, top: "Giao hàng", bottom: "tận nơi" },
];

function Benefit({ b, i }: { b: (typeof benefits)[number]; i: number }) {
  const [replay, setReplay] = useState(0);
  return (
    <m.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: i * 0.1 }}
      whileHover="hover"
      onHoverStart={() => b.count && setReplay((n) => n + 1)}
      onTap={() => b.count && setReplay((n) => n + 1)}
      className="flex flex-col items-center text-center"
    >
      <m.span
        variants={{ hover: { y: [0, -12, 0, -4, 0], rotate: [0, -8, 8, 0] } }}
        transition={{ duration: 0.7 }}
        className="grid h-16 w-16 place-items-center rounded-full bg-white text-[var(--color-sky-deep)] shadow-[0_10px_24px_-12px_rgba(11,111,184,.6)] ring-4 ring-[var(--color-sky)] md:h-20 md:w-20"
      >
        <b.Icon className="h-8 w-8 md:h-10 md:w-10" />
      </m.span>
      <p className="font-script mt-3 text-xl leading-snug text-[var(--color-sky-deep)] md:text-2xl">
        {b.top}
        <br />
        {b.count ? (
          <>
            <CountUp to={b.count} replay={replay} /> {b.bottom}
          </>
        ) : (
          b.bottom
        )}
      </p>
    </m.div>
  );
}

export function BenefitRing() {
  return (
    <section className="halftone relative isolate overflow-hidden py-14 md:py-20">
      <MilkBackground variant="page" />
      <div className="mx-auto max-w-6xl px-4 text-center">
        <p className="text-5xl tracking-tight md:text-7xl">
          <Slogan neon />
        </p>
        <h2 className="section-title title-grad mt-1 text-2xl md:text-4xl">Mỗi ngày một niềm vui nhỏ</h2>
        <p className="font-script mt-2 text-xl text-[var(--color-pink)] md:text-2xl">Little happy, big love</p>
      </div>
      <div className="mx-auto mt-8 grid max-w-6xl items-center gap-8 px-4 md:mt-12 md:grid-cols-[1fr_1.4fr_1fr]">
        <div className="order-2 grid grid-cols-2 gap-6 md:order-1 md:grid-cols-1 md:gap-12">
          <Benefit b={benefits[0]} i={0} />
          <Benefit b={benefits[1]} i={1} />
        </div>
        <m.div
          className="order-1 mx-auto w-full max-w-md md:order-2"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 120, damping: 14 }}
        >
          <div className="relative">
            <div aria-hidden className="absolute inset-[8%] rounded-full bg-[radial-gradient(circle,#fde7ef,rgba(253,231,239,0)_70%)]" />
            <Image src="/products/ollaa-kids.png" alt="Hai bé cùng thưởng thức Ollaa" width={484} height={335} className="ollaa-float relative h-auto w-full" sizes="(max-width: 768px) 90vw, 440px" />
          </div>
        </m.div>
        <div className="order-3 grid grid-cols-2 gap-6 md:grid-cols-1 md:gap-12">
          <Benefit b={benefits[2]} i={2} />
          <Benefit b={benefits[3]} i={3} />
        </div>
      </div>
    </section>
  );
}
