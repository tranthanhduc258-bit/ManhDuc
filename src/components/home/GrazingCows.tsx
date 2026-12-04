import Image from "next/image";

/**
 * Nền banner trang chủ: đồng cỏ (đã bỏ bò & bóng) + chú bò hoạt hình ngẩng lên / cúi xuống gặm cỏ.
 * - Máy tính: khung nền tỉ lệ 2:1 phủ kín banner (neo đáy), 5 con bò đặt theo % khung nên luôn khớp.
 * - Điện thoại: khung 2:1 bị cắt hai bên, nên dùng hàng 3 con bò riêng ở đáy banner.
 */
type Cow = { k: string; ar: number; dur: number; delay: number };
const SPRITES: Record<string, Cow> = {
  den: { k: "den", ar: 359 / 257, dur: 14, delay: -2 },
  vang: { k: "vang", ar: 420 / 306, dur: 17, delay: -9 },
  "nau-nho": { k: "nau-nho", ar: 362 / 223, dur: 13, delay: -5 },
  loang: { k: "loang", ar: 387 / 257, dur: 16, delay: -12 },
  nau: { k: "nau", ar: 394 / 299, dur: 18, delay: -4 },
};

const desktop = [
  { k: "den", left: 7.3, bottom: 8.2, h: 13.5 },
  { k: "vang", left: 20.5, bottom: 8.0, h: 17.3 },
  { k: "nau-nho", left: 34.9, bottom: 10.6, h: 9.9 },
  { k: "loang", left: 67.2, bottom: 8.1, h: 13.5 },
  { k: "nau", left: 81.6, bottom: 7.2, h: 17.0 },
];
const mobile = [
  { k: "vang", left: "2%", bottom: "17%", w: "33%" },
  { k: "nau-nho", left: "38%", bottom: "21%", w: "23%" },
  { k: "loang", right: "2%", bottom: "16%", w: "32%" },
];

function CowSprite({ c, style, className = "" }: { c: Cow; style: React.CSSProperties; className?: string }) {
  return (
    <span className={`cow absolute block ${className}`} style={{ ...style, aspectRatio: c.ar, ["--dur" as string]: `${c.dur}s`, ["--delay" as string]: `${c.delay}s` }}>
      <span className="cow-shadow" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/scenes/bo/${c.k}-len.png`} alt="" className="cow-up absolute inset-0 h-full w-full" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/scenes/bo/${c.k}-cui.png`} alt="" className="cow-down absolute inset-0 h-full w-full" />
    </span>
  );
}

export function GrazingCows() {
  return (
    <div aria-hidden className="absolute inset-0 -z-20 overflow-hidden [container-type:size]">
      <div className="absolute bottom-0 left-1/2 aspect-[2/1] w-[max(100cqw,200cqh)] -translate-x-1/2">
        <Image src="/scenes/dong-co-nen.jpg" alt="" fill priority sizes="100vw" className="object-cover" />
        {desktop.map((d) => (
          <CowSprite key={d.k} c={SPRITES[d.k]} className="max-md:hidden" style={{ left: `${d.left}%`, bottom: `${d.bottom}%`, height: `${d.h}%` }} />
        ))}
      </div>
      {mobile.map((d) => (
        <CowSprite key={d.k} c={SPRITES[d.k]} className="md:hidden" style={{ left: d.left, right: d.right, bottom: d.bottom, width: d.w }} />
      ))}
    </div>
  );
}
