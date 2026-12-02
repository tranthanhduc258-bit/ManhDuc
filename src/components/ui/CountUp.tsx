"use client";

import { animate } from "framer-motion";
import { useEffect, useRef, useState } from "react";

/** Số đếm chạy từ 0 lên `to` mỗi lần hiện vào màn hình, hoặc khi `replay` đổi */
export function CountUp({ to, replay = 0 }: { to: number; replay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [val, setVal] = useState(to);
  const run = useRef<() => void>(() => {});

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let ctl: ReturnType<typeof animate> | null = null;
    run.current = () => {
      ctl?.stop();
      setVal(0);
      ctl = animate(0, to, { duration: 2, delay: 0.3, ease: "easeOut", onUpdate: (v) => setVal(Math.round(v)) });
    };
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && run.current()), { threshold: 0.9 });
    io.observe(el);
    return () => {
      io.disconnect();
      ctl?.stop();
    };
  }, [to]);
  useEffect(() => {
    if (replay) run.current();
  }, [replay]);

  return (
    <span ref={ref} className="tabular-nums">
      {val}
    </span>
  );
}
