"use client";

import Image from "next/image";
import { useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import type { NewsItem, NewsType } from "@/lib/content/types";
import { AutoplayToggle } from "@/components/ui/AutoplayToggle";
import { ArrowLink } from "@/components/ui/Button";
import { ContentSlot } from "@/components/ui/ContentSlot";
import { Icon } from "@/components/ui/Icon";
import { RevealLines } from "@/components/ui/Reveal";
import { useIsoLayoutEffect } from "@/lib/motion/hooks";
import { progressStyle, useAutoplay } from "@/lib/motion/useAutoplay";

const TABS: { id: NewsType; label: string }[] = [
  { id: "news", label: "News" },
  { id: "media", label: "Media coverage" },
  { id: "update", label: "Project updates" },
  { id: "event", label: "Events" },
  { id: "csr", label: "CSR activities" },
];

/** ms a story stays on top */
const DWELL = 6000;

/**
 * §10 — Path Logicity in the news. CMS-driven; designed to stay rich when sparse.
 * Client round 10 ("generic, make it interactive"): each tab is a deck of stories the visitor can drag or throw, not a static
 * grid of a feature and rows.
 */
export function NewsPreview({ items, standalone = false }: { items: NewsItem[]; standalone?: boolean }) {
  const [tab, setTab] = useState<NewsType>("update");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const underline = useRef<HTMLSpanElement>(null);
  const list = items.filter((i) => i.type === tab);

  // one underline that slides to the chosen tab
  useIsoLayoutEffect(() => {
    const place = () => {
      const t = tabRefs.current[TABS.findIndex((x) => x.id === tab)];
      const bar = underline.current;
      if (!t || !bar) return;
      bar.style.transform = `translateX(${t.offsetLeft}px) scaleX(${t.offsetWidth / 100})`;
      // narrow screens: the row of tabs scrolls, so bring the chosen one into it (never the page)
      const row = bar.parentElement!;
      const over = t.offsetLeft + t.offsetWidth + 24 - row.clientWidth;
      if (over > row.scrollLeft) row.scrollLeft = over;
      else if (t.offsetLeft < row.scrollLeft) row.scrollLeft = t.offsetLeft;
    };
    place();
    document.fonts?.ready.then(place);
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [tab]);

  const onKey = (e: KeyboardEvent, i: number) => {
    const n = TABS.length;
    const next = e.key === "ArrowRight" ? (i + 1) % n : e.key === "ArrowLeft" ? (i - 1 + n) % n : e.key === "Home" ? 0 : e.key === "End" ? n - 1 : -1;
    if (next < 0) return;
    e.preventDefault();
    setTab(TABS[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="news" data-stage="believe" aria-labelledby="news-title" className="relative overflow-hidden bg-porcelain text-ink section-pad">
      <div className="shell">
        <div className="grid-12 gap-y-6">
          <div className="col-span-4 sm:col-span-8 lg:col-span-8">
            <p className="t-label text-ink">Newsroom</p>
            <RevealLines id="news-title" lines={["Path Logicity", "in the *news*"]} className="t-xl mt-5 text-ink" />
          </div>
          <div className="col-span-4 flex items-end sm:col-span-8 lg:col-span-3 lg:col-start-10 lg:justify-end">
            {standalone ? null : <ArrowLink href="/news" className="min-h-11">View all</ArrowLink>}
          </div>
        </div>

        <div role="tablist" aria-label="News categories" className="no-scrollbar relative mt-12 flex gap-8 overflow-x-auto border-b border-ink/15 lg:mt-16">
          {TABS.map((t, i) => {
            const count = items.filter((x) => x.type === t.id).length;
            return (
              <button
                key={t.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                role="tab"
                id={`tab-${t.id}`}
                aria-selected={tab === t.id}
                aria-controls={`panel-${t.id}`}
                tabIndex={tab === t.id ? 0 : -1}
                onClick={() => setTab(t.id)}
                onKeyDown={(e) => onKey(e, i)}
                className={`flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-2 pb-4 text-[0.9375rem] font-bold transition-colors ${tab === t.id ? "text-indigo-700" : "text-steel-500 hover:text-ink"}`}
              >
                {t.label}
                {count ? <span className={`t-micro tnum rounded-full px-1.5 transition-colors ${tab === t.id ? "bg-yellow-400 text-ink" : "bg-ink/[0.07]"}`}>{count}</span> : null}
              </button>
            );
          })}
          <span ref={underline} aria-hidden className="absolute bottom-0 left-0 h-[3px] w-[100px] origin-left bg-yellow-400 transition-transform duration-500 ease-[var(--ease-out-expo)]" style={{ transform: "scaleX(0)" }} />
        </div>

        <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`} key={tab} className="mt-10 [animation:fade-up_.6s_var(--ease-out-expo)_both] lg:mt-14">
          {list.length ? <StoryDeck items={list} /> : <EmptyState label={TABS.find((t) => t.id === tab)!.label} />}
          {list.some((i) => i.placeholder) ? (
            <p className="t-micro mt-10 text-steel-700">CMS layout preview — no articles have been published yet. Placeholders are never shown as real coverage.</p>
          ) : null}
        </div>
      </div>
    </section>
  );
}

/**
 * The stories as a stack of prints. The top one is dragged or thrown to the back (left = next, right = previous), a click
 * turns it too, and the stack turns by itself until the visitor does.
 */
function StoryDeck({ items }: { items: NewsItem[] }) {
  const n = items.length;
  const root = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLElement | null)[]>([]);
  const drag = useRef<{ x: number; y: number; moved: boolean } | null>(null);
  const auto = useAutoplay(root, n);
  const { index } = auto;

  /** the card that travels round the stack: out to one side, then to its new place (which CSS already knows) */
  const travel = (dir: 1 | -1, side: 1 | -1) => {
    const el = cards.current[dir === 1 ? index : (index - 1 + n) % n];
    if (!el || n < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const from = getComputedStyle(el).transform;
    el.style.transition = "none";
    el.style.transform = "";
    const out = `translate3d(${side * 108}%, 0, 0) rotate(${side * 8}deg)`;
    const [before, after] = dir === 1 ? [n + 1, 0] : [0, n + 1];
    el.animate(
      [
        { transform: from, zIndex: before },
        { transform: out, zIndex: before, offset: 0.45 },
        { transform: out, zIndex: after, offset: 0.46 },
        { offset: 1 },
      ],
      { duration: 650, easing: "cubic-bezier(0.55, 0, 0.3, 1)" },
    ).onfinish = () => (el.style.transition = "");
  };

  const turn = (dir: 1 | -1, side: 1 | -1 = -1) => {
    travel(dir, side);
    auto.take((index + dir + n) % n);
  };
  const autoTurn = () => {
    travel(1, -1);
    auto.next();
  };

  const onPointerDown = (e: PointerEvent) => {
    if (n < 2 || (e.pointerType === "mouse" && e.button !== 0)) return;
    drag.current = { x: e.clientX, y: e.clientY, moved: false };
  };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    const el = cards.current[index];
    if (!d || !el) return;
    const dx = e.clientX - d.x;
    if (!d.moved) {
      // sideways only: an upward swipe stays a page scroll
      if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(e.clientY - d.y)) return;
      d.moved = true;
      auto.stop();
      e.currentTarget.setPointerCapture(e.pointerId);
      el.style.transition = "none";
    }
    el.style.transform = `translate3d(${dx}px, ${(e.clientY - d.y) * 0.12}px, 0) rotate(${dx * 0.03}deg)`;
  };
  const onPointerUp = (e: PointerEvent) => {
    const d = drag.current;
    drag.current = null;
    if (!d) return;
    const el = cards.current[index];
    const dx = e.clientX - d.x;
    if (!d.moved) {
      if (Math.abs(e.clientY - d.y) < 8) turn(1); // a click or tap turns the top one over
      return;
    }
    if (dx < -70) return turn(1, -1);
    if (el) {
      el.style.transition = "";
      el.style.transform = "";
    }
    if (dx > 70) turn(-1, -1);
  };
  const cancel = () => {
    drag.current = null;
    const el = cards.current[index];
    if (el) {
      el.style.transition = "";
      el.style.transform = "";
    }
  };

  return (
    <div ref={root} className="grid-12 gap-y-8">
      <div className="col-span-4 sm:col-span-8 lg:col-span-7">
        <div
          {...auto.hold}
          role="group"
          aria-roledescription="carousel"
          aria-label={n > 1 ? "Stories. Use the left and right arrow keys." : "Story"}
          tabIndex={n > 1 ? 0 : -1}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") turn(1);
            else if (e.key === "ArrowLeft") turn(-1);
            else return;
            e.preventDefault();
          }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={cancel}
          className={`relative ${n > 1 ? "cursor-grab touch-pan-y select-none pb-7 active:cursor-grabbing lg:pb-0 lg:pr-14 lg:pt-10" : ""}`}
        >
          <div className="relative aspect-[16/10]">
            {items.map((item, i) => {
              const pos = (i - index + n) % n;
              return (
                <figure
                  key={item.id}
                  ref={(el) => {
                    cards.current[i] = el;
                  }}
                  aria-hidden={pos !== 0}
                  className="deck-card absolute inset-0 rounded-[3px] bg-paper p-2 shadow-[var(--shadow-card)] lg:p-3"
                  style={{ "--k": Math.min(pos, 2), zIndex: n - pos, opacity: pos > 2 ? 0 : 1 } as CSSProperties}
                >
                  <div className="relative h-full w-full overflow-hidden rounded-[2px] bg-paper-2">
                    {item.image.src ? (
                      <Image src={item.image.src} alt={item.image.alt} fill sizes="(min-width: 1024px) 55vw, 92vw" draggable={false} className="img-grade object-cover" />
                    ) : null}
                    {/* the ones underneath sit back */}
                    <span aria-hidden className={`absolute inset-0 bg-paper transition-opacity duration-500 ${pos === 0 ? "opacity-0" : "opacity-45"}`} />
                  </div>
                </figure>
              );
            })}
          </div>
        </div>
      </div>

      <div className="col-span-4 flex flex-col sm:col-span-8 lg:col-span-4 lg:col-start-9 lg:pt-10">
        {/* every headline is stacked in one cell, so the column never changes height as the deck turns */}
        <div className="grid" aria-live={auto.stopped ? "polite" : "off"}>
          {items.map((item, i) => (
            <div key={item.id} className={`[grid-area:1/1] ${i === index ? "[animation:fade-up_.6s_var(--ease-out-expo)_.15s_both]" : "invisible"}`}>
              <Meta item={item} />
              <h3 className="t-l mt-3 max-w-[20ch] text-ink">{item.headline ?? <ContentSlot tone="light">Headline — to be published</ContentSlot>}</h3>
              {item.href ? (
                <ArrowLink href={item.href} className="mt-4">
                  Read more
                </ArrowLink>
              ) : null}
            </div>
          ))}
        </div>

        {n > 1 ? (
          <>
            <div className="mt-7 flex items-center gap-2">
              <button type="button" onClick={() => turn(-1)} aria-label="Previous story" className="flex h-11 w-11 shrink-0 items-center justify-center border border-ink/20 text-ink transition-colors hover:border-indigo-700 hover:bg-indigo-700 hover:text-paper">
                <Icon name="arrow-right" size={18} className="rotate-180" />
              </button>
              <button type="button" onClick={() => turn(1)} aria-label="Next story" className="flex h-11 w-11 shrink-0 items-center justify-center border border-ink/20 text-ink transition-colors hover:border-indigo-700 hover:bg-indigo-700 hover:text-paper">
                <Icon name="arrow-right" size={18} />
              </button>
              <AutoplayToggle stopped={auto.stopped} onToggle={auto.toggle} label="the stories" />
              <p className="t-micro ml-auto text-steel-500">
                <span className="[@media(pointer:coarse)]:hidden">Drag the picture to turn it</span>
                <span className="hidden [@media(pointer:coarse)]:inline">Swipe the picture</span>
              </p>
            </div>

            <ol className="mt-6 grid auto-cols-fr grid-flow-col gap-2 lg:mt-8 lg:grid-flow-row lg:gap-0">
              {items.map((item, i) => {
                const on = i === index;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      aria-current={on ? "true" : undefined}
                      onClick={() => (i === (index + 1) % n ? turn(1) : auto.take(i))}
                      className="group block min-h-11 w-full text-left lg:min-h-0"
                    >
                      <span aria-hidden className="relative block h-[3px] overflow-hidden bg-ink/10 lg:h-[2px]">
                        {on ? (
                          <span
                            key={`${index}-${auto.auto}`}
                            onAnimationEnd={autoTurn}
                            className="absolute inset-0 origin-left bg-yellow-400"
                            style={auto.auto ? progressStyle("fill-x", DWELL, auto.playing) : undefined}
                          />
                        ) : null}
                      </span>
                      <span className={`sr-only text-[0.875rem] font-semibold leading-snug transition-colors lg:not-sr-only lg:line-clamp-2 lg:py-3 ${on ? "text-ink" : "text-steel-500 group-hover:text-ink"}`}>
                        {item.headline}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </>
        ) : null}
      </div>
    </div>
  );
}

function Meta({ item }: { item: NewsItem }) {
  return (
    <p className="t-micro flex flex-wrap gap-3 text-indigo-700">
      {item.source ?? <ContentSlot tone="light">Source</ContentSlot>}
      <span aria-hidden className={item.source && item.date ? "" : "slot-annotation"}>
        ·
      </span>
      {item.date ?? <ContentSlot tone="light">Date</ContentSlot>}
    </p>
  );
}

/** A tab with nothing yet: the same stack, waiting for its first story. */
function EmptyState({ label }: { label: string }) {
  return (
    <div className="relative mr-6 mt-6">
      <span aria-hidden className="absolute inset-0 -translate-y-3 translate-x-3 rotate-[0.6deg] rounded-[3px] border border-ink/10 bg-paper/70" />
      <span aria-hidden className="absolute inset-0 -translate-y-6 translate-x-6 rotate-[1.2deg] rounded-[3px] border border-ink/10 bg-paper/40" />
      <div className="relative grid-12 items-center gap-y-8 rounded-[3px] border border-ink/10 bg-paper p-8 shadow-[var(--shadow-card)] lg:p-14">
        <div className="col-span-4 sm:col-span-8 lg:col-span-7">
          <p className="t-micro text-steel-700">{label}</p>
          <p className="t-m mt-3 max-w-[20ch]">Updates are on their way.</p>
          <p className="mt-3 max-w-[44ch] text-steel-700">Meanwhile, follow the project as it takes shape — milestones are tracked live in Project Status.</p>
        </div>
        <div className="col-span-4 sm:col-span-8 lg:col-span-4 lg:col-start-9 lg:justify-self-end">
          <ArrowLink href="/#status">Follow project status</ArrowLink>
        </div>
      </div>
    </div>
  );
}
