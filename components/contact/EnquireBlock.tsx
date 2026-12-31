import Image from "next/image";
import { telHref } from "@/lib/content";
import type { IconName, SiteSettings } from "@/lib/content/types";
import { Icon } from "@/components/ui/Icon";
import { RevealMedia } from "@/components/ui/RevealMedia";
import { RevealLines } from "@/components/ui/Reveal";
import { EnquiryForm } from "./EnquiryForm";

type Content = { headline: string[]; copy: string[]; industries: string[] };

/** Final CTA — shared by every page (PDF: "FOOTER for all pages"). The route's destination. */
export function EnquireBlock({ content, settings }: { content: Content; settings: SiteSettings }) {
  const actions: { icon: IconName; label?: string; value?: string; href: string | null; download?: boolean }[] = [
    { icon: "phone", label: "Call us", value: settings.phone ?? undefined, href: settings.phone ? telHref(settings.phone) : null },
    ...(settings.phoneAlt ? [{ icon: "phone" as const, value: settings.phoneAlt, href: telHref(settings.phoneAlt) }] : []),
    { icon: "mail", label: "Email", value: settings.email ?? undefined, href: settings.email ? `mailto:${settings.email}` : null },
    { icon: "whatsapp", label: "WhatsApp", href: settings.whatsapp ? `https://wa.me/${settings.whatsapp}` : null },
    { icon: "download", label: "Download Park Brochure", href: settings.brochureUrl, download: true },
    ...settings.datasheets.map((d) => ({ icon: "download" as const, label: `Download ${d.label}`, href: d.url, download: true })),
  ];

  return (
    <section id="enquire" data-stage="enquire" aria-labelledby="enquire-title" className="relative overflow-hidden bg-stone section-pad">
      <div className="shell relative grid-12 gap-y-16">
        <div className="col-span-4 sm:col-span-8 lg:col-span-5">
          <p className="t-label flex items-center gap-3 text-ink">
            Enquire
          </p>
          <RevealLines
            id="enquire-title"
            lines={content.headline.map((l) => l)}
            className="t-xl mt-5 text-ink"
          />
          <div className="t-body-l mt-6 max-w-[36ch] text-steel-700">
            {content.copy.map((c) => (
              <p key={c}>{c}</p>
            ))}
          </div>

          <div className="relative mt-10 aspect-[16/10] overflow-hidden rounded-[2px] shadow-[var(--shadow-card)]">
            <RevealMedia>
              <Image
                src="/client/image-1720613648983.webp"
                alt="Aerial render of Path Logicity with the rail terminal and warehousing"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover [filter:contrast(1.06)_saturate(0.8)]"
              />
            </RevealMedia>
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-midnight/60 via-transparent to-transparent" />
            <p className="t-micro absolute bottom-4 left-4 text-paper/85">Dobbaspet · Bengaluru</p>
          </div>

          <ul className="mt-10 border-t border-ink/10">
            {actions.map((a) => (
              <li key={a.label ?? a.value} className={`border-b border-ink/10 ${a.href ? "" : "slot-annotation"}`}>
                {a.href ? (
                  <a href={a.href} download={a.download} className="group flex min-h-16 items-center gap-4 py-3 text-ink">
                    <Icon name={a.icon} size={22} draw className="text-indigo-700" />
                    <span>
                      {a.label ? <span className="t-micro block text-steel-500">{a.label}</span> : null}
                      {a.value ? <span className="mt-0.5 block text-[1rem] font-bold">{a.value}</span> : null}
                    </span>
                    <Icon name="arrow-right" size={18} className="arrow-nudge ml-auto text-indigo-700" />
                  </a>
                ) : (
                  <div className="flex h-16 items-center gap-4 text-ink/60">
                    <Icon name={a.icon} size={22} className="text-indigo-700/60" />
                    <span className="t-micro">{a.label}</span>
                    <span className="t-micro ml-auto text-steel-500">To be supplied</span>
                  </div>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {[
              { label: "Project site (Bengaluru)", lines: settings.siteAddress, map: settings.siteMapUrl },
              { label: "Registered Head Office", lines: settings.headOffice, map: null },
            ].map((o) =>
              o.lines ? (
                <address key={o.label} className="text-[0.9375rem] not-italic leading-relaxed text-steel-700">
                  <span className="t-micro block text-steel-500">{o.label}</span>
                  {o.lines.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                  {o.map ? (
                    <a href={o.map} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex min-h-11 items-center gap-2 font-semibold text-indigo-700 underline decoration-yellow-400 decoration-2 underline-offset-4">
                      <Icon name="crosshair" size={16} />
                      View on Google Maps
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : null}
                </address>
              ) : null,
            )}
          </div>
          <div className="mt-6 flex gap-2">
            {settings.socials.map((s) =>
              s.href ? (
                <a key={s.label} href={s.href} aria-label={s.label} target="_blank" rel="noopener noreferrer" className="flex h-11 w-11 items-center justify-center border border-ink/15 bg-paper text-indigo-700 transition-colors hover:border-indigo-700 hover:bg-indigo-700 hover:text-paper">
                  <Icon name={s.icon} size={17} />
                </a>
              ) : (
                <span key={s.label} role="img" aria-label={`${s.label} (link to be supplied)`} className="slot-annotation flex h-11 w-11 items-center justify-center border border-ink/10 text-ink/35">
                  <Icon name={s.icon} size={17} />
                </span>
              ),
            )}
          </div>
        </div>

        <div className="col-span-4 sm:col-span-8 lg:col-span-6 lg:col-start-7">
          <div className="relative border border-ink/10 bg-paper p-6 shadow-[0_24px_60px_-30px_rgb(26_28_70/0.3)] sm:p-10 lg:p-12">
            <span aria-hidden className="absolute -top-px left-0 h-[3px] w-24 bg-yellow-400" />
            <EnquiryForm industries={content.industries} contact={{ phone: settings.phone, email: settings.email }} />
          </div>
        </div>
      </div>
    </section>
  );
}
