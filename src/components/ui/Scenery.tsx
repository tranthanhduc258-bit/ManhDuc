/** Đường cong ngăn giữa các mục (giống viền sữa) */
export function Curve({ position = "bottom", color = "#ffffff", className = "" }: { position?: "top" | "bottom"; color?: string; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 1440 80" preserveAspectRatio="none" className={`pointer-events-none absolute inset-x-0 h-10 w-full md:h-16 ${position === "bottom" ? "bottom-[-1px]" : "top-[-1px] rotate-180"} ${className}`}>
      <path d="M0 80 L0 30 Q 720 110 1440 30 L1440 80 Z" fill={color} />
    </svg>
  );
}
