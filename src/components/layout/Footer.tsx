import Image from "next/image";
import Link from "next/link";
import { LockIcon, MailIcon, PhoneIcon, PinIcon, ShieldIcon } from "@/components/Icons";
import { Slogan } from "@/components/ui/Slogan";
import { policies } from "@/data/policies";
import { site } from "@/data/site";
import { t } from "@/i18n";
import { navItems } from "./nav";

/** Chân trang: 4 cột liên hệ, logo khung tròn, nền trời nhạt, dải thông tin công ty */
export function Footer() {
  const cols = [
    { Icon: PinIcon, title: "Địa chỉ đăng ký kinh doanh", body: site.address },
    { Icon: PinIcon, title: "Địa chỉ văn phòng", body: site.office },
    { Icon: PhoneIcon, title: "Hotline / Zalo", body: site.hotline, href: `tel:${site.hotlineRaw}` },
    { Icon: MailIcon, title: "Email", body: site.email, href: `mailto:${site.email}` },
    { Icon: ShieldIcon, title: t.footer.taxCode, body: site.taxCode },
  ];
  return (
    <footer className="relative mt-10 isolate overflow-hidden">
      <div aria-hidden className="absolute inset-0 -z-20 bg-gradient-to-b from-white via-[#e6f3fd] to-[#cfe8fb]" />
      <div className="mx-auto max-w-6xl px-4 pt-14">
        <ul className="grid grid-cols-2 gap-6 text-center md:grid-cols-5">
          {cols.map(({ Icon, title, body, href }) => (
            <li key={title} className="flex flex-col items-center">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-white text-[var(--color-sky-deep)] shadow-md ring-4 ring-[var(--color-sky)]">
                <Icon width={22} height={22} />
              </span>
              <p className="mt-2 text-sm font-extrabold uppercase tracking-wide text-pg-blue">{title}</p>
              {href ? (
                <a href={href} className="mt-1 break-all text-sm font-semibold text-ink/75 hover:text-pg-blue">{body}</a>
              ) : (
                <p className="mt-1 text-sm font-semibold text-ink/75">{body}</p>
              )}
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-col items-center">
          <Link href="/" className="grid h-36 w-36 place-items-center rounded-full border-2 border-dashed border-pg-blue/40 bg-white/90 shadow-lg" aria-label="PG Food – Trang chủ">
            <Image src={site.logo} alt="PG Food" width={462} height={394} className="h-24 w-auto" sizes="110px" />
          </Link>
          <Slogan className="mt-3 text-2xl" />
        </div>
      </div>
      {/* dải đồng cỏ bò sữa (ảnh) */}
      {/* chiều cao tăng theo bề ngang màn hình để luôn thấy trọn con bò; mờ dần vào khối xanh bên dưới */}
      <div className="relative mt-10 h-64 sm:h-[34vw] md:h-[30vw] xl:h-[460px]">
        <Image src="/scenes/chan-trang-dong-co.jpg" alt="" fill sizes="100vw" className="object-cover object-[55%_100%]" />
        <div aria-hidden className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#cfe8fb] to-transparent" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-b from-transparent via-[#1e3a78]/60 to-[#1e3a78] md:h-16" />
      </div>
      <div className="bg-pg-blue text-white/85">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 text-sm md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-extrabold uppercase tracking-wide text-white">{site.companyName}</p>
            <p className="text-white/70">{site.companyNameEn}</p>
            <p className="mt-2">{t.footer.representative}: {site.representative}</p>
            <p className="mt-1">Địa chỉ đăng ký kinh doanh: {site.address}</p>
            <p className="mt-1">Địa chỉ văn phòng: {site.office}</p>
            <p className="mt-1">
              Điện thoại / Zalo:{" "}
              <a href={`tel:${site.hotlineRaw}`} className="font-bold text-white hover:text-pg-gold">{site.hotline}</a>
            </p>
            {site.bctNotified.enabled && (
              <a href={site.bctNotified.url || "#"} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block">
                <Image src={site.bctNotified.image} alt="Đã thông báo Bộ Công Thương" width={150} height={57} />
              </a>
            )}
          </div>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-1">
            {navItems.map((n) => (
              <li key={n.href}><Link href={n.href} className="inline-flex min-h-8 items-center hover:text-pg-gold">{n.label}</Link></li>
            ))}
          </ul>
          <ul className="space-y-1">
            {policies.map((p) => (
              <li key={p.slug}><Link href={`/chinh-sach/${p.slug}`} className="inline-flex min-h-8 items-center hover:text-pg-gold">{p.title}</Link></li>
            ))}
          </ul>
        </div>
        <div className="relative border-t border-white/10 px-12 py-3 text-center text-xs text-white/60">
          © {new Date().getFullYear()} {t.footer.rights} {site.companyName}
          <Link href="/crm" aria-label="Quản trị CRM" title="Quản trị CRM" className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-white/50 transition hover:bg-white/10 hover:text-white">
            <LockIcon width={16} height={16} />
          </Link>
        </div>
      </div>
    </footer>
  );
}
