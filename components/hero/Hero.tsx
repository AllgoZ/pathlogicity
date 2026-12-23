"use client";

import Image from "next/image";
import { Fragment, useEffect, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from "react";
import type { Homepage } from "@/lib/content";
import { gsap, MQ } from "@/lib/motion/gsap";
import { useIsoLayoutEffect, useMotion } from "@/lib/motion/hooks";
import { progressStyle, useAutoplay } from "@/lib/motion/useAutoplay";
import { AutoplayToggle } from "@/components/ui/AutoplayToggle";
import { ArrowLink, ButtonLink } from "@/components/ui/Button";

const ROW_STEP = 170; // ms between the two headline rows
const INTRO = 1000; // ms before the first row glides in (the aperture has opened by then)
const DWELL_FIRST = 7500; // the first picture also carries the opening
const DWELL = 6500;
const FADE = 1500; // the next picture fades in over the last one
const DOLLY = { duration: DWELL + 2400, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "both" } as const;

type HeadWord = { w: string; accent: boolean };

const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** One headline row. It is wiped in from the left as it glides to its place. Accent words (`*word*` in the content) are gold. */
function HeroRow({ words, i }: { words: HeadWord[]; i: number }) {
  return (
    <span aria-hidden className="hero-line block [text-wrap:balance]" style={{ animationDelay: `${INTRO + i * ROW_STEP}ms` }}>
      {words.map((x, k) => (
        <Fragment key={k}>
          <span className={x.accent ? "text-yellow-400" : ""}>{x.w}</span>
          {k < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </span>
  );
}

/**
 * §01 — Hero (round 12): calm and uncluttered. One full-bleed picture, a headline, one line of copy and two actions.
 *
 *  - OPENING: the picture opens from a thin horizontal band to full height while it settles from a slight zoom (an aperture);
 *    then the text glides in from the left, row by row. All CSS, so nothing flashes before hydration and layout shift stays 0.
 *  - PICTURES: the hub, road, rail and air/ports. They change by a slow crossfade while each one keeps pushing in (a dolly),
 *    so the picture is never still and never cut. They play on the self-playing model (useAutoplay): a mouse over the
 *    indicator pauses, a choice stops, a pause button is always there, and nothing moves under reduced motion.
 *  - SCROLL: the picture parallaxes down and the text lifts away. No pin.
 *  - PHONES: swipe the picture, or tap a segment.
 * The id, data-stage and [data-hero-end] sentinel are read by the nav, spine and rail.
 */
export function Hero({ data }: { data: Homepage["hero"] }) {
  const section = useRef<HTMLElement>(null);
  const media = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const layers = useRef(new Map<string, HTMLDivElement>());
  const swipe = useRef<{ x: number; y: number } | null>(null);

  const scenes = data.scenes;
  const n = scenes.length;
  const auto = useAutoplay(section, n);
  // what is on screen, what was there before, and how many changes there have been
  const [view, setView] = useState({ cur: 0, prev: 0, n: 0 });
  if (auto.index !== view.cur) setView({ cur: auto.index, prev: view.cur, n: view.n + 1 });
  const scene = scenes[view.cur];
  const prev = scenes[view.prev];

  // only the picture on screen and the next one are fetched ahead; the first visit waits for the opening to finish
  const [primed, setPrimed] = useState<string[]>([scenes[0].image]);
  useEffect(() => {
    const want = [scenes[view.cur].image, scenes[(view.cur + 1) % n].image];
    const t = window.setTimeout(() => setPrimed((p) => [...new Set([...p, ...want])]), view.n ? 0 : 2600);
    return () => window.clearTimeout(t);
  }, [view, scenes, n]);

  // a new picture fades in over the last one and starts its slow push-in
  useIsoLayoutEffect(() => {
    if (!view.n || still()) return;
    const layer = layers.current.get(scene.image);
    const inner = layer?.firstElementChild;
    if (!layer || !inner) return;
    layer.getAnimations().forEach((a) => a.cancel());
    inner.getAnimations().forEach((a) => a.cancel());
    layer.animate([{ opacity: 0 }, { opacity: 1 }], { duration: FADE, easing: "cubic-bezier(0.4, 0, 0.2, 1)", fill: "backwards" });
    inner.animate([{ transform: "scale(1.09)" }, { transform: "scale(1)" }], DOLLY);
  }, [view.n]);

  // a film, if one is ever supplied, plays only while the hub picture is showing
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    const saver = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (view.cur || saver || still()) v.pause();
    else v.play().catch(() => {});
  }, [view.cur]);

  // scroll exit: the picture parallaxes down and swells a little; the text lifts away
  useMotion(section, (mm) => {
    mm.add(MQ.motion, () => {
      gsap.to(media.current, {
        yPercent: 10,
        scale: 1.05,
        ease: "none",
        scrollTrigger: { trigger: section.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(content.current, {
        y: -64,
        opacity: 0,
        ease: "none",
        scrollTrigger: { trigger: section.current, start: "top top", end: "60% top", scrub: true },
      });
    });
  });

  const onDown = (e: ReactPointerEvent) => {
    if (e.pointerType !== "touch" || (e.target as Element).closest("a, button")) return;
    swipe.current = { x: e.clientX, y: e.clientY };
  };
  const onUp = (e: ReactPointerEvent) => {
    const s = swipe.current;
    swipe.current = null;
    if (!s) return;
    const dx = e.clientX - s.x;
    if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(e.clientY - s.y) * 1.2) return;
    auto.take((view.cur + (dx < 0 ? 1 : n - 1)) % n);
  };

  // the content's short headline lines are set as two rows (nothing is reworded); `*word*` marks an accent word
  const lines = data.headline.map((l) => ({ text: l.replace(/\*/g, ""), accent: l.includes("*") }));
  const mid = Math.ceil(lines.length / 2);
  const rows: HeadWord[][] = [lines.slice(0, mid), lines.slice(mid)].map((r) => r.flatMap((l) => l.text.split(" ").map((w) => ({ w, accent: l.accent }))));

  return (
    <>
      <section
        id="top"
        ref={section}
        data-stage="discover"
        aria-labelledby="hero-title"
        onPointerDown={onDown}
        onPointerUp={onUp}
        onPointerCancel={() => (swipe.current = null)}
        className="relative h-svh min-h-[600px] touch-pan-y overflow-clip bg-paper"
      >
        {/* Media. The box reaches 12% above the hero so the scroll parallax never uncovers an edge. */}
        <div ref={media} className="absolute inset-x-0 bottom-0 -top-[12%] will-change-transform">
          <div className="hero-open absolute inset-0 isolate overflow-hidden bg-ink">
            {scenes.map((s, i) => {
              const src = s.image;
              const isCur = i === view.cur;
              const isPrev = !isCur && i === view.prev;
              if (!isCur && !isPrev && !primed.includes(src)) return null;
              const hub = i === 0;
              const frame = { "--focus": s.focus[0], "--focus-phone": s.focus[1] } as CSSProperties;
              const crop = "object-cover object-[var(--focus-phone)] lg:object-[var(--focus)]";
              return (
                <div
                  key={src}
                  ref={(el) => {
                    if (el) layers.current.set(src, el);
                    else layers.current.delete(src);
                  }}
                  aria-hidden={!isCur}
                  className={`absolute inset-0 overflow-hidden ${isCur ? "z-[2]" : isPrev ? "z-[1]" : "invisible"}`}
                >
                  <div className={`absolute inset-0 ${hub ? "hero-settle" : ""}`}>
                    {hub && data.video.src ? (
                      <video ref={video} className={`h-full w-full ${crop}`} style={frame} muted loop playsInline preload="metadata" poster={data.video.poster ?? undefined} aria-label={data.video.alt}>
                        <source src={data.video.src} type="video/mp4" />
                      </video>
                    ) : hub ? (
                      <Image src={src} alt={s.alt} fill preload fetchPriority="high" sizes="100vw" className={crop} style={frame} />
                    ) : (
                      <Image src={src} alt={s.alt} fill sizes="100vw" className={`img-grade ${crop}`} style={frame} />
                    )}
                  </div>
                </div>
              );
            })}
            {/* one soft deep-ink gradient at the foot: the text sits on the picture, not on a card */}
            <div aria-hidden className="hero-scrim pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-[80%] lg:h-[72%]" />
          </div>
        </div>

        {/* a light veil behind the nav (sticky, so it stays there while the hero scrolls away) */}
        <div aria-hidden className="pointer-events-none sticky top-0 z-[5] h-0">
          <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-paper/65 to-transparent" />
        </div>

        {/* Content: bottom-left, on the picture */}
        <div ref={content} className="on-dark shell relative z-20 flex h-full flex-col justify-end pb-6 pt-[calc(88px+3vh)] lg:pb-10">
          <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <div className="max-w-[52rem]">
              <p className="hero-glide t-label flex items-center gap-3 text-paper/90 [text-shadow:0_1px_14px_rgb(17_18_51/0.5)]" style={{ animationDelay: `${INTRO - 150}ms` }}>
                <span aria-hidden className="hero-rule block h-px w-8 origin-left bg-yellow-400" style={{ animationDelay: `${INTRO - 150}ms` }} />
                {data.location.primary}, {data.location.secondary}
              </p>
              <h1 id="hero-title" aria-label={lines.map((l) => l.text).join(" ")} className="hero-title mt-3 text-paper [text-shadow:0_2px_30px_rgb(17_18_51/0.45)] lg:mt-4">
                {rows.map((row, ri) => (
                  <Fragment key={ri}>
                    <HeroRow words={row} i={ri} />{" "}
                  </Fragment>
                ))}
              </h1>
              <p className="hero-glide t-body-l mt-4 max-w-[44ch] text-paper/90 lg:mt-5 [@media(max-width:1023px)_and_(max-height:759px)]:hidden" style={{ animationDelay: `${INTRO + 2 * ROW_STEP}ms` }}>
                {data.copy}
              </p>
              <div className="hero-glide mt-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-7 lg:mt-7" style={{ animationDelay: `${INTRO + 3 * ROW_STEP}ms` }}>
                <ButtonLink href="#explore">
                  Explore the project
                </ButtonLink>
                <ArrowLink href="#enquire" tone="light" className="min-h-11 whitespace-nowrap max-sm:justify-center">
                  Explore Leasing Opportunity
                </ArrowLink>
              </div>
            </div>

            {/* which picture, and the pause control: one quiet row of segments */}
            <div {...auto.hold} className="hero-glide w-full shrink-0 lg:w-[19rem]" style={{ animationDelay: `${INTRO + 4 * ROW_STEP}ms` }}>
              <p key={view.n} className="hero-swap t-micro mb-1 text-paper/85 [text-shadow:0_1px_10px_rgb(17_18_51/0.5)]">
                {scene.label} <span aria-hidden>·</span> <span className="text-paper/70">{scene.tag}</span>
              </p>
              <div role="group" aria-label="Pictures of Path Logicity" className="flex items-center gap-1">
                {scenes.map((s, i) => {
                  const on = i === view.cur;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      aria-label={`Show ${s.label}`}
                      aria-current={on ? "true" : undefined}
                      onClick={() => auto.take(i)}
                      className="group relative h-11 flex-1"
                    >
                      <span aria-hidden className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 bg-paper/30 transition-colors group-hover:bg-paper/55" />
                      {on ? (
                        <span
                          key={`${s.id}-${auto.auto}`}
                          aria-hidden
                          onAnimationEnd={auto.next}
                          style={auto.auto ? progressStyle("fill-x", i ? DWELL : DWELL_FIRST, auto.playing) : undefined}
                          className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 origin-left bg-yellow-400"
                        />
                      ) : null}
                    </button>
                  );
                })}
                <AutoplayToggle stopped={auto.stopped} onToggle={auto.toggle} label="the pictures" className="ml-1 border-paper/30! bg-transparent text-paper!" />
              </div>
            </div>
          </div>
        </div>
      </section>
      <div data-hero-end aria-hidden />
    </>
  );
}
