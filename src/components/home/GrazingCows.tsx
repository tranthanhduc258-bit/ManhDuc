import Image from "next/image";

/**
 * Nền banner trang chủ: đồng cỏ (đã bỏ bò) + 5 chú bò hoạt hình ngẩng lên / cúi xuống gặm cỏ.
 * Khung nền giữ tỉ lệ 2:1 như ảnh gốc và "phủ kín" vùng banner (giống object-cover, neo đáy),
 * nên vị trí bò tính theo % ảnh luôn khớp với nền ở mọi khổ màn hình.
 */
const cows = [
  { k: "den", left: 7.3, bottom: 8.2, h: 13.5, ar: 359 / 257, dur: 14, delay: -2 },
  { k: "vang", left: 20.5, bottom: 8.0, h: 17.3, ar: 420 / 306, dur: 17, delay: -9 },
  { k: "nau-nho", left: 34.9, bottom: 10.6, h: 9.9, ar: 362 / 223, dur: 13, delay: -5 },
  { k: "loang", left: 67.2, bottom: 8.1, h: 13.5, ar: 387 / 257, dur: 16, delay: -12 },
  { k: "nau", left: 81.6, bottom: 7.2, h: 17.0, ar: 394 / 299, dur: 18, delay: -4 },
];

export function GrazingCows() {
  return (
    <div aria-hidden className="absolute inset-0 -z-20 overflow-hidden [container-type:size]">
      <div className="absolute bottom-0 left-1/2 aspect-[2/1] w-[max(100cqw,200cqh)] -translate-x-1/2">
        <Image src="/scenes/banner-dong-co-trong.jpg" alt="" fill priority sizes="100vw" className="object-cover" />
        {cows.map((c) => (
          <span
            key={c.k}
            className="cow absolute block"
            style={{ left: `${c.left}%`, bottom: `${c.bottom}%`, height: `${c.h}%`, aspectRatio: c.ar, ["--dur" as string]: `${c.dur}s`, ["--delay" as string]: `${c.delay}s` }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/scenes/bo/${c.k}-len.png`} alt="" className="cow-up absolute inset-0 h-full w-full" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/scenes/bo/${c.k}-cui.png`} alt="" className="cow-down absolute inset-0 h-full w-full" />
          </span>
        ))}
      </div>
    </div>
  );
}
