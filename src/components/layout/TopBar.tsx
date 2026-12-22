import Link from "next/link";
import { LockIcon, PhoneIcon, ZaloIcon } from "@/components/Icons";
import { site } from "@/data/site";

/** Dải xanh trên cùng: hotline · tên công ty · liên hệ Zalo · ổ khóa vào CRM (cuộn đi theo trang) */
export function TopBar() {
  return (
    <div className="bg-[var(--color-sky-deep)] text-white">
      <div className="mx-auto flex h-9 max-w-6xl items-center justify-between gap-3 px-4 text-[13px] font-semibold">
        <a href={`tel:${site.hotlineRaw}`} className="inline-flex items-center gap-1.5 hover:text-pg-gold">
          <PhoneIcon width={15} height={15} /> HOTLINE: {site.hotline}
        </a>
        <span className="hidden uppercase tracking-wide md:inline">{site.companyName}</span>
        <div className="flex items-center gap-2">
          <a href={site.zaloUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-0.5 hover:bg-white/25">
            <ZaloIcon width={22} height={22} /> LIÊN HỆ NGAY
          </a>
          <Link href="/crm" aria-label="Quản trị CRM" title="Quản trị CRM" className="grid h-7 w-7 place-items-center rounded-full bg-white/15 hover:bg-pg-gold hover:text-pg-navy">
            <LockIcon width={15} height={15} />
          </Link>
        </div>
      </div>
    </div>
  );
}
