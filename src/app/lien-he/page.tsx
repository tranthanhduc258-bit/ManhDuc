import type { Metadata } from "next";
import { ContactForm } from "@/components/forms/ContactForm";
import { MailIcon, PhoneIcon, PinIcon, ZaloIcon } from "@/components/Icons";
import { PageHero } from "@/components/ui/PageHero";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Liên hệ",
  description: `Liên hệ PG Food – ${site.companyName}. Hotline/Zalo ${site.hotline}. Địa chỉ: ${site.address}.`,
  path: "/lien-he",
});

export default function ContactPage() {
  const info = [
    { Icon: PhoneIcon, label: "Hotline / Zalo", value: site.hotline, href: `tel:${site.hotlineRaw}` },
    { Icon: MailIcon, label: "Email", value: site.email, href: `mailto:${site.email}` },
    { Icon: PinIcon, label: "Địa chỉ đăng ký kinh doanh", value: site.address },
    { Icon: PinIcon, label: "Địa chỉ văn phòng", value: site.office },
  ];
  return (
    <>
      <PageHero kicker="Liên hệ" title="Chúng tôi luôn sẵn sàng hỗ trợ" intro="Đặt hàng, hợp tác đại lý hay góp ý – hãy gọi, nhắn Zalo hoặc để lại lời nhắn." crumbs={[{ label: "Liên hệ" }]} accent="blue" />
      <section className="mx-auto grid max-w-6xl gap-8 px-4 pt-4 lg:grid-cols-[1fr_1.2fr]">
        <div className="space-y-5">
          <div className="rounded-3xl bg-pg-blue p-6 text-white">
            <p className="font-extrabold uppercase text-pg-gold">{site.companyName}</p>
            <p className="text-sm text-white/70">MSDN: {site.taxCode}</p>
            <ul className="mt-5 space-y-4">
              {info.map(({ Icon, label, value, href }) => (
                <li key={label} className="flex gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/10 text-pg-gold"><Icon width={20} height={20} /></span>
                  <div className="min-w-0">
                    <p className="text-sm text-white/60">{label}</p>
                    {href ? <a href={href} className="break-words font-semibold hover:text-pg-gold">{value}</a> : <p className="font-semibold">{value}</p>}
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <a href={`tel:${site.hotlineRaw}`} className="btn neon-box-blue bg-white text-pg-blue"><PhoneIcon width={20} height={20} /> Gọi ngay</a>
              <a href={site.zaloUrl} target="_blank" rel="noopener noreferrer" className="btn neon-box-blue bg-[#0068ff] text-white"><ZaloIcon width={34} height={34} /> Chat Zalo</a>
            </div>
          </div>
          {/* Thẻ bản đồ: không nhúng khung Google Maps (một số phần mềm diệt virus chặn), bấm để mở Google Maps */}
          <a
            href={site.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative block overflow-hidden rounded-3xl bg-[linear-gradient(135deg,#e3f1fc,#f4fbef)] p-6 ring-1 ring-pg-blue/10 transition hover:-translate-y-1 hover:shadow-[0_18px_40px_-24px_rgba(30,58,120,.6)]"
          >
            <div aria-hidden className="absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(30,58,120,.08)_1px,transparent_1px),linear-gradient(90deg,rgba(30,58,120,.08)_1px,transparent_1px)] [background-size:28px_28px]" />
            <div className="relative flex items-start gap-4">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-pg-red text-white shadow-[0_0_0_6px_rgba(215,25,32,.15)] transition-transform group-hover:-translate-y-1">
                <PinIcon width={26} height={26} />
              </span>
              <div>
                <p className="text-sm font-bold uppercase tracking-wide text-pg-blue/70">Văn phòng Hà Nội</p>
                <p className="mt-1 text-lg font-extrabold text-pg-blue">{site.office}</p>
                <span className="mt-3 inline-flex items-center gap-1 font-bold text-pg-red">Xem bản đồ &amp; chỉ đường →</span>
              </div>
            </div>
          </a>
        </div>
        <div>
          <h2 className="title-grad mb-4 text-2xl font-extrabold">Gửi lời nhắn</h2>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
