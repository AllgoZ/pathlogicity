"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { telHref } from "@/lib/content";
import type { NavItem, SiteSettings } from "@/lib/content/types";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "./Logo";
import { Magnetic } from "@/components/ui/Magnetic";
import { useHeroThreshold, useHideOnScroll, useScrolledPast } from "./useHeroThreshold";

export function Nav({ items, settings }: { items: NavItem[]; settings: SiteSettings }) {
  const pathname = usePathname();
  const threshold = useHeroThreshold();
  const [open, setOpen] = useState<number | null>(null);
  const [menu, setMenu] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const solid = useScrolledPast(threshold);
  // Hide on fast downward scroll after the hero; reveal on any upward scroll.
  const hidden = useHideOnScroll(threshold + 240, menu || open !== null);
  // the hero is light, so the nav keeps dark text everywhere (kept as a flag in case a page gets a photo-led hero)
  const onImage = false;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        setMenu(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (menu) window.__lenis?.stop();
    else window.__lenis?.start();
    document.documentElement.style.overflow = menu ? "hidden" : "";
    document.documentElement.toggleAttribute("data-menu-open", menu); // lets the mobile action bar step aside
    return () => document.documentElement.removeAttribute("data-menu-open");
  }, [menu]);

  useEffect(() => {
    setMenu(false);
    setOpen(null);
  }, [pathname]);

  const hoverOpen = (i: number | null) => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(i), i === null ? 160 : 110);
  };

  const isCurrent = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <a
        href="#main"
        className="fixed left-4 top-4 z-[100] -translate-y-24 bg-yellow-400 px-4 py-3 text-sm font-semibold text-ink focus:translate-y-0"
      >
        Skip to content
      </a>

      <header
        className={`${onImage ? "on-dark" : ""} fixed inset-x-0 top-0 z-50 transition-[transform,background-color,height,border-color] duration-300 ease-[var(--ease-out-expo)] ${
          hidden ? "-translate-y-full" : "translate-y-0"
        } ${solid || menu ? "border-b border-ink/[0.06] bg-porcelain/90 shadow-[0_8px_30px_-18px_rgb(17_18_51/0.25)] backdrop-blur-xl" : "border-b border-transparent bg-transparent"}`}
      >
        {/* the client pinwheel as a 2px signature stripe, drawn in once the nav turns solid */}
        <span
          aria-hidden
          className={`pinwheel-stripe absolute inset-x-0 bottom-0 h-[2px] origin-left transition-transform duration-700 ease-[var(--ease-out-expo)] ${solid && !menu ? "scale-x-100" : "scale-x-0"}`}
        />
        <div className={`shell flex items-center justify-between transition-[height] duration-300 ${solid ? "h-16" : "h-16 lg:h-[88px]"}`}>
          <Logo tone={onImage ? "light" : "dark"} className={`relative z-[60] transition-transform duration-300 ${solid ? "lg:scale-90" : ""} origin-left`} />

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-[clamp(14px,1.9vw,34px)]">
              {items.map((item, i) => (
                <li
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => item.children && hoverOpen(i)}
                  onMouseLeave={() => item.children && hoverOpen(null)}
                >
                  {item.children ? (
                    <>
                      <button
                        type="button"
                        aria-expanded={open === i}
                        aria-controls={`nav-panel-${i}`}
                        onClick={() => setOpen(open === i ? null : i)}
                        className={`group relative flex items-center gap-1.5 py-3 text-[0.875rem] font-semibold transition-colors ${
                          onImage ? (isCurrent(item.href) || open === i ? "text-paper" : "text-paper/75 hover:text-paper") : isCurrent(item.href) || open === i ? "text-indigo-700" : "text-ink/80 hover:text-indigo-700"
                        }`}
                      >
                        {item.label}
                        <svg width="9" height="9" viewBox="0 0 9 9" aria-hidden className={`transition-transform duration-300 ${open === i ? "rotate-180" : ""}`}>
                          <path d="M1 3l3.5 3L8 3" stroke="currentColor" strokeWidth="1.3" fill="none" />
                        </svg>
                        <Underline active={isCurrent(item.href)} />
                      </button>
                      <div
                        id={`nav-panel-${i}`}
                        className={`absolute left-1/2 top-full w-[324px] -translate-x-1/2 pt-3 transition-[opacity,transform,visibility] duration-300 ease-[var(--ease-out-expo)] ${
                          open === i ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"
                        }`}
                      >
                        {/* deep-ink panel with a soft gold glow (the footer's look), a gold edge that draws in, and rows that rise in turn */}
                        <div className="on-dark relative overflow-hidden rounded-[3px] border border-paper/10 bg-ink bg-[radial-gradient(120%_90%_at_100%_0%,rgb(255_214_10/0.12),transparent_55%)] shadow-[0_28px_60px_-18px_rgb(17_18_51/0.55)]">
                          <span
                            aria-hidden
                            className={`absolute left-0 top-0 h-[2px] w-full origin-left bg-yellow-400 transition-transform duration-500 ease-[var(--ease-out-expo)] ${
                              open === i ? "scale-x-100" : "scale-x-0"
                            }`}
                          />
                          <ul className="px-2 py-3">
                            {item.children.map((c, j) => (
                              <li
                                key={c.href}
                                className={`transition-[opacity,transform] duration-500 ease-[var(--ease-out-expo)] ${open === i ? "translate-y-0 opacity-100" : "translate-y-1.5 opacity-0"}`}
                                style={{ transitionDelay: open === i ? `${80 + j * 45}ms` : "0ms" }}
                              >
                                <Link
                                  href={c.href}
                                  className="group relative flex items-center gap-4 rounded-[2px] px-4 py-3.5 transition-colors duration-300 hover:bg-paper/[0.07] focus-visible:bg-paper/[0.07]"
                                >
                                  {/* gold bar grows in on hover / focus */}
                                  <span
                                    aria-hidden
                                    className="absolute inset-y-3 left-0 w-[2px] origin-center scale-y-0 bg-yellow-400 transition-transform duration-300 ease-[var(--ease-out-expo)] group-hover:scale-y-100 group-focus-visible:scale-y-100"
                                  />
                                  <span aria-hidden className="block h-1.5 w-1.5 shrink-0 rounded-full bg-yellow-400/80 transition-all duration-300 group-hover:scale-125 group-hover:bg-yellow-400 group-focus-visible:bg-yellow-400" />
                                  <span className="min-w-0 flex-1 transition-transform duration-300 ease-[var(--ease-out-expo)] group-hover:translate-x-0.5">
                                    <span className="block text-[0.9375rem] font-bold leading-tight text-paper">{c.label}</span>
                                    {c.note ? <span className="mt-1 block text-[0.8125rem] leading-snug text-paper/60 transition-colors duration-300 group-hover:text-paper/80">{c.note}</span> : null}
                                  </span>
                                  <Icon
                                    name="arrow-right"
                                    size={16}
                                    className="shrink-0 -translate-x-2 text-yellow-400 opacity-0 transition-all duration-300 ease-[var(--ease-out-expo)] group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
                                  />
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </>
                  ) : (
                    <Link
                      href={item.href}
                      aria-current={isCurrent(item.href) ? "page" : undefined}
                      className={`group relative block py-3 text-[0.875rem] font-semibold transition-colors ${
                        onImage ? (isCurrent(item.href) ? "text-paper" : "text-paper/75 hover:text-paper") : isCurrent(item.href) ? "text-indigo-700" : "text-ink/80 hover:text-indigo-700"
                      }`}
                    >
                      {item.label}
                      <Underline active={isCurrent(item.href)} />
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="relative z-[60] flex items-center gap-2 sm:gap-3">
            <Magnetic strength={0.22}>
            <Link
              href="#enquire"
              className="group inline-flex h-11 items-center gap-2 bg-yellow-400 px-2.5 text-center text-[0.625rem] font-bold uppercase leading-[1.25] tracking-[0.04em] text-ink transition-colors duration-300 hover:bg-indigo-700 hover:text-paper max-[359px]:px-2 max-[359px]:text-[0.5625rem] sm:px-4 sm:text-[0.75rem] xl:px-5"
            >
              {/* two lines where the bar is tight (phones and 1024–1279) */}
              <span>
                Explore Leasing
                <br className="sm:max-lg:hidden xl:hidden" /> Opportunity
              </span>
              <Icon name="arrow-right" size={15} className="arrow-nudge hidden shrink-0 sm:block" />
            </Link>
            </Magnetic>
            <button
              type="button"
              aria-expanded={menu}
              aria-controls="mobile-menu"
              aria-label={menu ? "Close menu" : "Open menu"}
              onClick={() => setMenu((m) => !m)}
              className="relative flex h-10 w-10 items-center justify-center lg:hidden"
            >
              <span className={`absolute h-0.5 w-6 transition-transform duration-300 ${onImage ? "bg-paper" : "bg-ink"} ${menu ? "rotate-45" : "-translate-y-[5px]"}`} />
              <span className={`absolute h-0.5 w-6 transition-transform duration-300 ${onImage ? "bg-paper" : "bg-ink"} ${menu ? "-rotate-45" : "translate-y-[5px]"}`} />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={menu} items={items} settings={settings} onClose={() => setMenu(false)} />
    </>
  );
}

function Underline({ active }: { active: boolean }) {
  return (
    <span
      aria-hidden
      className={`absolute bottom-1.5 left-1/2 h-[2px] w-full -translate-x-1/2 bg-yellow-400 transition-transform duration-200 ease-[var(--ease-out-expo)] ${
        active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
      }`}
    />
  );
}

function MobileMenu({ open, items, settings, onClose }: { open: boolean; items: NavItem[]; settings: SiteSettings; onClose: () => void }) {
  const [expanded, setExpanded] = useState<number | null>(null);
  const first = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    if (open) setTimeout(() => first.current?.focus(), 350);
  }, [open]);

  return (
    <div
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      className={`fixed inset-0 z-40 flex flex-col bg-porcelain transition-[clip-path,visibility] duration-700 ease-[var(--ease-out-expo)] lg:hidden ${
        open ? "visible [clip-path:inset(0_0_0_0)]" : "invisible [clip-path:inset(0_0_100%_0)]"
      }`}
      data-lenis-prevent
    >
      <div aria-hidden className="dot-field-light pointer-events-none absolute inset-0 opacity-60" />
      <nav aria-label="Mobile" className="relative flex-1 overflow-y-auto px-[var(--margin)] pb-6 pt-[88px]">
        <p className="t-micro mb-3 text-steel-500">Menu</p>
        <ol className="border-t border-ink/[0.09]">
          {items.map((item, i) => (
            <li
              key={item.label}
              className="border-b border-ink/[0.09]"
              style={{ transition: "opacity .6s, transform .8s var(--ease-out-expo)", transitionDelay: open ? `${120 + i * 50}ms` : "0ms", opacity: open ? 1 : 0, transform: open ? "none" : "translateY(24px)" }}
            >
              <div className="flex items-center justify-between">
                <Link ref={i === 0 ? first : undefined} href={item.href} onClick={onClose} className="flex flex-1 items-baseline gap-4 py-3.5">
                  <span aria-hidden className="t-micro tnum w-5 text-indigo-700/70">•</span>
                  <span className="text-[1.0625rem] font-medium leading-tight tracking-[-0.005em] text-ink">{item.label}</span>
                </Link>
                {item.children ? (
                  <button
                    type="button"
                    aria-expanded={expanded === i}
                    aria-label={`${item.label} sections`}
                    onClick={() => setExpanded(expanded === i ? null : i)}
                    className="flex h-11 w-11 items-center justify-center text-ink/70"
                  >
                    <Icon name="plus" size={16} className={`transition-transform duration-300 ${expanded === i ? "rotate-45" : ""}`} />
                  </button>
                ) : null}
              </div>
              {item.children ? (
                <div className={`grid transition-[grid-template-rows] duration-500 ease-[var(--ease-out-expo)] ${expanded === i ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                  <ul className="overflow-hidden pl-9 [&_li:last-child]:pb-1">
                    {item.children.map((c) => (
                      <li key={c.href}>
                        <Link href={c.href} onClick={onClose} className="block py-2.5 text-[0.875rem] text-steel-700 transition-colors active:text-indigo-700">
                          {c.label}
                        </Link>
                      </li>
                    ))}
                    <li className="h-3" />
                  </ul>
                </div>
              ) : null}
            </li>
          ))}
        </ol>
      </nav>
      <div className="relative border-t border-ink/10 px-[var(--margin)] pb-[max(20px,env(safe-area-inset-bottom))] pt-5">
        <Link href="#enquire" onClick={onClose} className="flex h-12 w-full items-center justify-center gap-3 bg-yellow-400 text-[0.8125rem] font-semibold uppercase tracking-[0.06em] text-ink">
          Explore Leasing Opportunity <Icon name="arrow-right" size={16} />
        </Link>
        <div className="mt-4 flex items-center justify-between">
          <div className="flex gap-2">
            <QuickIcon icon="phone" label="Call leasing team" href={settings.phone ? telHref(settings.phone) : null} />
            <QuickIcon icon="whatsapp" label="WhatsApp" href={settings.whatsapp ? `https://wa.me/${settings.whatsapp}` : null} />
          </div>
          <div className="flex gap-1">
            {settings.socials.map((s) => (
              <QuickIcon key={s.label} icon={s.icon} label={s.label} href={s.href} small />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function QuickIcon({ icon, label, href, small }: { icon: import("@/lib/content/types").IconName; label: string; href: string | null; small?: boolean }) {
  const cls = `flex items-center justify-center border border-ink/15 text-ink ${small ? "h-10 w-10" : "h-12 w-12"}`;
  // Contact links are CMS values (not yet supplied) — render inert until set.
  return href ? (
    <a href={href} aria-label={label} className={cls}>
      <Icon name={icon} size={small ? 16 : 20} />
    </a>
  ) : (
    <span aria-label={`${label} (link to be supplied)`} role="img" className={`slot-annotation ${cls} opacity-50`} title={`${label} — to be supplied`}>
      <Icon name={icon} size={small ? 16 : 20} />
    </span>
  );
}
