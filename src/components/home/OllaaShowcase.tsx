"use client";

import { m, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";

/**
 * Chai Ollaa hương dâu + "thành phần bay" quanh chai (vẽ SVG, nhẹ hơn video).
 * - Khi hiện ra: các thành phần bay từ ngoài vào, sau đó lơ lửng.
 * - Rê chuột (máy tính): chai nghiêng 3D, thành phần tản ra. Chạm (điện thoại): chai nảy.
 * Lưu ý: nhãn ghi "hương liệu thực phẩm" → chỉ dùng chữ "Hương dâu", không ghi "dâu tươi".
 */

const Strawberry = () => (
  <svg viewBox="-30 -34 60 70" className="h-full w-full" aria-hidden>
    <defs>
      <radialGradient id="sb" cx="35%" cy="30%" r="80%">
        <stop offset="0" stopColor="#ff6b6b" />
        <stop offset="0.6" stopColor="#e3262f" />
        <stop offset="1" stopColor="#b5121b" />
      </radialGradient>
    </defs>
    <path d="M0 -20 C 18 -22 27 -4 19 12 C 13 24 4 31 0 33 C -4 31 -13 24 -19 12 C -27 -4 -18 -22 0 -20 Z" fill="url(#sb)" />
    {[[-9, -6], [0, -9], [9, -6], [-12, 4], [-3, 2], [6, 3], [13, 6], [-7, 13], [2, 12], [8, 18], [-2, 22]].map(([x, y], i) => (
      <ellipse key={i} cx={x} cy={y} rx="1.3" ry="2" fill="#ffd66b" />
    ))}
    <path d="M0 -20 L -12 -28 L -5 -19 L -14 -17 L -3 -15 L 0 -24 L 3 -15 L 14 -17 L 5 -19 L 12 -28 Z" fill="#3a9a3f" />
    <path d="M0 -22 V -32" stroke="#2f7d33" strokeWidth="2.2" strokeLinecap="round" />
    <ellipse cx="-8" cy="-8" rx="4" ry="7" fill="#fff" opacity="0.28" transform="rotate(20 -8 -8)" />
  </svg>
);

const StrawberryHalf = () => (
  <svg viewBox="-30 -34 60 70" className="h-full w-full" aria-hidden>
    <path d="M0 -20 C 18 -22 27 -4 19 12 C 13 24 4 31 0 33 C -4 31 -13 24 -19 12 C -27 -4 -18 -22 0 -20 Z" fill="#e3262f" />
    <path d="M0 -15 C 13 -16 20 -3 14 10 C 10 19 3 25 0 26 C -3 25 -10 19 -14 10 C -20 -3 -13 -16 0 -15 Z" fill="#ff8f8f" />
    <path d="M0 -10 C 6 -6 7 6 0 20 C -7 6 -6 -6 0 -10 Z" fill="#fff1f1" opacity="0.9" />
    {[[-9, 2], [9, 2], [-6, 12], [6, 12], [-10, -6], [10, -6]].map(([x, y], i) => (
      <ellipse key={i} cx={x} cy={y} rx="1.2" ry="1.8" fill="#ffd9a0" />
    ))}
    <path d="M0 -20 L -12 -28 L -5 -19 L -14 -17 L -3 -15 L 0 -24 L 3 -15 L 14 -17 L 5 -19 L 12 -28 Z" fill="#3a9a3f" />
  </svg>
);

const Leaf = () => (
  <svg viewBox="-20 -30 40 60" className="h-full w-full" aria-hidden>
    <path d="M0 -28 C 18 -14 18 14 0 28 C -18 14 -18 -14 0 -28 Z" fill="#5bbf4f" />
    <path d="M0 -26 V 26 M0 -8 L 9 -14 M0 4 L -9 -2 M0 14 L 8 9" stroke="#2f8a34" strokeWidth="1.6" fill="none" strokeLinecap="round" />
  </svg>
);

const Flower = () => (
  <svg viewBox="-20 -20 40 40" className="h-full w-full" aria-hidden>
    {[0, 72, 144, 216, 288].map((a) => (
      <ellipse key={a} cx="0" cy="-10" rx="7" ry="10" fill="#fff" stroke="#f3d6de" strokeWidth="1" transform={`rotate(${a})`} />
    ))}
    <circle r="5.5" fill="#f5c518" />
  </svg>
);

const MilkDrop = () => (
  <svg viewBox="-20 -30 40 52" className="h-full w-full" aria-hidden>
    <path d="M0 -28 C 10 -12 18 -2 18 10 A 18 18 0 0 1 -18 10 C -18 -2 -10 -12 0 -28 Z" fill="#fff" stroke="#e9d6dc" strokeWidth="1.5" />
    <ellipse cx="-6" cy="6" rx="4" ry="7" fill="#fdf2f5" />
  </svg>
);

type Item = { el: React.ReactNode; x: string; y: string; w: number; from: [number, number]; spread: [number, number]; rot: number; dur: number; delay: number; front?: boolean; mobile?: boolean };

const items: Item[] = [
  { el: <Strawberry />, x: "6%", y: "62%", w: 78, from: [-260, 60], spread: [-24, 8], rot: -14, dur: 5.5, delay: 0.1, front: true, mobile: true },
  { el: <StrawberryHalf />, x: "76%", y: "66%", w: 84, from: [260, 80], spread: [24, 10], rot: 12, dur: 6, delay: 0.2, front: true, mobile: true },
  { el: <Strawberry />, x: "80%", y: "18%", w: 50, from: [240, -160], spread: [22, -16], rot: 18, dur: 6.5, delay: 0.35, mobile: true },
  { el: <Strawberry />, x: "3%", y: "22%", w: 44, from: [-240, -140], spread: [-22, -14], rot: -22, dur: 7, delay: 0.45 },
  { el: <Leaf />, x: "14%", y: "8%", w: 34, from: [-180, -200], spread: [-14, -18], rot: -30, dur: 7.5, delay: 0.5, mobile: true },
  { el: <Leaf />, x: "86%", y: "44%", w: 30, from: [220, 0], spread: [20, 0], rot: 40, dur: 6.8, delay: 0.55 },
  { el: <Flower />, x: "20%", y: "80%", w: 34, from: [-160, 200], spread: [-14, 14], rot: 0, dur: 6.2, delay: 0.6, front: true },
  { el: <Flower />, x: "68%", y: "86%", w: 28, from: [160, 200], spread: [14, 14], rot: 20, dur: 5.8, delay: 0.65, front: true },
  { el: <MilkDrop />, x: "24%", y: "30%", w: 22, from: [-120, -220], spread: [-16, -12], rot: -10, dur: 5, delay: 0.7, mobile: true },
  { el: <MilkDrop />, x: "72%", y: "32%", w: 18, from: [120, -220], spread: [16, -12], rot: 14, dur: 5.6, delay: 0.75 },
  { el: <MilkDrop />, x: "12%", y: "46%", w: 16, from: [-200, 0], spread: [-18, 0], rot: 0, dur: 4.8, delay: 0.8 },
];

const tags = [
  { t: "Sữa", x: "0%", y: "38%", c: "bg-white text-pg-blue", d: 0.9, s: [-18, 0] },
  { t: "Lợi khuẩn", x: "70%", y: "6%", c: "bg-pg-green text-white", d: 1.0, s: [16, -10] },
  { t: "Hương dâu", x: "74%", y: "52%", c: "bg-[#ec4f86] text-white", d: 1.1, s: [18, 6] },
  { t: "72 giờ lên men", x: "2%", y: "88%", c: "bg-white text-pg-green", d: 1.2, s: [-12, 10] },
];

/** Chai Ollaa: thân hồng dựng bằng SVG, nhãn cắt từ file nhãn gốc */
function Bottle() {
  return (
    <svg viewBox="0 0 300 470" className="h-auto w-full drop-shadow-[0_26px_30px_rgba(194,62,108,.3)]" aria-hidden>
      <defs>
        <linearGradient id="ob" x1="0" x2="1">
          <stop offset="0" stopColor="#f39bb5" />
          <stop offset="0.28" stopColor="#ffd5e0" />
          <stop offset="0.55" stopColor="#fbbfd0" />
          <stop offset="1" stopColor="#e98aa7" />
        </linearGradient>
        <linearGradient id="foil" x1="0" x2="1">
          <stop offset="0" stopColor="#9aa1aa" />
          <stop offset="0.3" stopColor="#f4f6f8" />
          <stop offset="0.55" stopColor="#c3c8ce" />
          <stop offset="0.8" stopColor="#eef0f2" />
          <stop offset="1" stopColor="#8e959e" />
        </linearGradient>
        <clipPath id="obClip">
          <path d="M104 70 L196 70 C 203 96 232 102 236 126 L 236 152 C 236 172 214 180 214 198 C 214 216 246 224 250 252 L 250 426 Q 250 452 224 452 L 76 452 Q 50 452 50 426 L 50 252 C 54 224 86 216 86 198 C 86 180 64 172 64 152 L 64 126 C 68 102 97 96 104 70 Z" />
        </clipPath>
      </defs>
      {/* thân chai */}
      <path d="M104 70 L196 70 C 203 96 232 102 236 126 L 236 152 C 236 172 214 180 214 198 C 214 216 246 224 250 252 L 250 426 Q 250 452 224 452 L 76 452 Q 50 452 50 426 L 50 252 C 54 224 86 216 86 198 C 86 180 64 172 64 152 L 64 126 C 68 102 97 96 104 70 Z" fill="url(#ob)" />
      <g clipPath="url(#obClip)">
        {/* dải chữ trên vai chai */}
        <text x="150" y="146" textAnchor="middle" fontSize="15" fontWeight="900" fill="#e0457a" fontFamily="Georgia, serif" letterSpacing="0.5">LITTLE HAPPY · BIG LOVE</text>
        {/* nhãn */}
        <image href="/products/ollaa-label-art.png" x="54" y="236" width="192" height="191" preserveAspectRatio="xMidYMid meet" />
        {/* bóng sáng */}
        <rect x="70" y="80" width="16" height="370" rx="8" fill="#fff" opacity="0.35" />
        <rect x="222" y="90" width="10" height="350" rx="5" fill="#b8456b" opacity="0.15" />
      </g>
      {/* nắp giấy bạc */}
      <rect x="94" y="16" width="112" height="58" rx="10" fill="url(#foil)" />
      <path d="M100 22 v46 M110 20 v50 M120 20 v50 M130 20 v50 M140 20 v50 M150 20 v50 M160 20 v50 M170 20 v50 M180 20 v50 M190 20 v50 M200 22 v46" stroke="#fff" strokeOpacity="0.55" strokeWidth="2" />
      <rect x="94" y="12" width="112" height="14" rx="7" fill="#d9dde2" />
    </svg>
  );
}

export function OllaaShowcase() {
  const ref = useRef<HTMLDivElement>(null);
  const [motionOk, setMotionOk] = useState(false);
  const [hover, setHover] = useState(false);
  const [boing, setBoing] = useState(0);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rx = useSpring(useTransform(py, [-0.5, 0.5], [8, -8]), { stiffness: 150, damping: 18 });
  const ry = useSpring(useTransform(px, [-0.5, 0.5], [-8, 8]), { stiffness: 150, damping: 18 });

  useEffect(() => setMotionOk(!window.matchMedia("(prefers-reduced-motion: reduce)").matches), []);
  const fine = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  return (
    <div
      ref={ref}
      className="ollaa-stage relative mx-auto aspect-[1/1.08] w-full max-w-[460px] select-none [perspective:1000px]"
      onPointerMove={(e) => {
        if (!motionOk || !fine() || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        px.set((e.clientX - r.left) / r.width - 0.5);
        py.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
      onPointerLeave={() => {
        setHover(false);
        px.set(0);
        py.set(0);
      }}
      onPointerDown={() => setBoing((b) => b + 1)}
    >
      {/* nền: vòng hồng tỏa sáng + sữa bắn phía sau */}
      <div aria-hidden className="absolute inset-[6%] rounded-full bg-[radial-gradient(circle,rgba(255,214,226,.95),rgba(255,182,204,.45)_45%,rgba(255,182,204,0)_70%)]" />
      <svg aria-hidden viewBox="0 0 400 140" className="absolute inset-x-[2%] bottom-[11%] w-[96%]">
        <path d="M20 120 C 40 80 60 60 70 30 C 76 60 90 70 110 64 C 100 90 130 96 150 100 L 250 100 C 270 96 300 90 290 64 C 310 70 324 60 330 30 C 340 60 360 80 380 120 Z" fill="#fff" opacity="0.95" />
        <circle cx="70" cy="18" r="7" fill="#fff" />
        <circle cx="330" cy="16" r="6" fill="#fff" />
        <circle cx="96" cy="40" r="4" fill="#fff" />
        <circle cx="306" cy="42" r="4" fill="#fff" />
      </svg>
      {/* bục trưng bày */}
      <div aria-hidden className="absolute bottom-[3%] left-1/2 h-[12%] w-[64%] -translate-x-1/2 rounded-[50%] bg-gradient-to-b from-white to-[#f7dbe4] shadow-[0_18px_30px_-16px_rgba(194,62,108,.45)]" />

      {/* thành phần phía sau chai */}
      {items.filter((i) => !i.front).map((it, k) => (
        <Fly key={k} it={it} hover={hover} motionOk={motionOk} />
      ))}

      {/* chai */}
      <m.div className="absolute bottom-[8%] left-1/2 w-[46%] -translate-x-1/2" style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}>
        <m.div
          key={boing}
          initial={motionOk ? { y: 40, opacity: 0, scale: 0.9 } : false}
          animate={boing ? { y: [0, -26, 0, -8, 0], scale: [1, 1.05, 0.98, 1] } : { y: 0, opacity: 1, scale: 1 }}
          transition={boing ? { duration: 0.7 } : { type: "spring", stiffness: 120, damping: 12 }}
        >
          <div className={motionOk ? "ollaa-float" : ""}>
            <Bottle />
          </div>
        </m.div>
      </m.div>

      {/* thành phần phía trước chai */}
      {items.filter((i) => i.front).map((it, k) => (
        <Fly key={k} it={it} hover={hover} motionOk={motionOk} />
      ))}

      {/* nhãn thành phần bay */}
      {tags.map((g) => (
        <m.span
          key={g.t}
          className={`absolute whitespace-nowrap rounded-full px-3 py-1 text-xs font-extrabold shadow-[0_8px_20px_-10px_rgba(194,62,108,.6)] ring-1 ring-black/5 md:text-sm ${g.c}`}
          style={{ left: g.x, top: g.y }}
          initial={motionOk ? { opacity: 0, scale: 0.4, y: 20 } : false}
          animate={{ opacity: 1, scale: 1, y: 0, x: hover ? g.s[0] : 0, translateY: hover ? g.s[1] : 0 }}
          transition={{ delay: hover ? 0 : g.d, type: "spring", stiffness: 260, damping: 16 }}
        >
          {g.t}
        </m.span>
      ))}
    </div>
  );
}

function Fly({ it, hover, motionOk }: { it: Item; hover: boolean; motionOk: boolean }) {
  return (
    <m.span
      className={`absolute block ${it.mobile ? "" : "max-md:hidden"}`}
      style={{ left: it.x, top: it.y, width: it.w }}
      initial={motionOk ? { x: it.from[0], y: it.from[1], opacity: 0, rotate: it.rot - 90 } : false}
      animate={{ x: hover ? it.spread[0] : 0, y: hover ? it.spread[1] : 0, opacity: 1, rotate: it.rot }}
      transition={{ delay: hover ? 0 : it.delay, type: "spring", stiffness: 70, damping: 12 }}
    >
      <span className={`block ${motionOk ? "ingredient-bob" : ""}`} style={{ animationDuration: `${it.dur}s`, animationDelay: `${-it.delay * 4}s` }}>
        {it.el}
      </span>
    </m.span>
  );
}
