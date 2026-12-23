"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import type { GalleryItem } from "@/lib/content/types";
import { AutoplayToggle } from "@/components/ui/AutoplayToggle";
import { Icon } from "@/components/ui/Icon";
import { ImageViewer } from "@/components/ui/ImageViewer";
import { Reveal, RevealLines } from "@/components/ui/Reveal";
import { gsap } from "@/lib/motion/gsap";
import { useIsoLayoutEffect } from "@/lib/motion/hooks";
import { progressStyle, useAutoplay } from "@/lib/motion/useAutoplay";

/** ms a place stays on the stage before the next one (the drawing takes about the first 3 s of it) */
const DWELL = 7000;
const SIZES = "(min-width: 1600px) 1080px, (min-width: 1024px) 70vw, 92vw";
const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * §05.5 — "Path Logicity, in renders". Client round 10: the sideways strip of cards is gone. One stage shows one place, first
 * as a pencil drawing; a gold line turns it into the render. The line plays by itself, follows a mouse, is dragged by a
 * finger, and takes ← / → from the keyboard (it is a real slider). The list beside the stage picks the place.
 *
 * The split lives in a CSS variable written straight to the DOM, so moving the line never re-renders React, and the line is
 * moved with a transform (no layout shift). Server render and no-JS show the finished picture.
 */
export function RendersGallery({ items }: { items: GalleryItem[] }) {
  const stage = useRef<HTMLDivElement>(null);
  const handle = useRef<HTMLButtonElement>(null);
  const split = useRef(100);
  const tween = useRef<gsap.core.Tween | null>(null);
  const swept = useRef(-1);
  const press = useRef<{ x: number; y: number; drag: boolean } | null>(null);
  const auto = useAutoplay(stage, items.length);
  const { index, inView } = auto;
  const [open, setOpen] = useState(false);
  const [used, setUsed] = useState(false);
  // the previous place stays underneath while the new drawing fades in over it
  const [pair, setPair] = useState({ cur: 0, prev: 0 });
  if (pair.cur !== index) setPair({ cur: index, prev: pair.cur });

  const setSplit = useCallback((p: number) => {
    split.current = p;
    const el = stage.current;
    if (!el) return;
    el.style.setProperty("--split", `${p.toFixed(2)}%`);
    el.style.setProperty("--p", p.toFixed(2)); // the same value, unitless, for the knob (in stage widths)
    el.dataset.render = p > 16 ? "1" : "0"; // the corner tags step aside when their side is too narrow
    el.dataset.drawing = p < 84 ? "1" : "0";
    handle.current?.setAttribute("aria-valuenow", String(Math.round(p)));
    handle.current?.setAttribute("aria-valuetext", `${Math.round(p)}% rendered`);
  }, []);

  const sweep = useCallback(
    (to: number, duration: number, delay = 0) => {
      tween.current?.kill();
      if (still()) return setSplit(to);
      const o = { p: split.current };
      tween.current = gsap.to(o, { p: to, duration, delay, ease: "power2.inOut", onUpdate: () => setSplit(o.p) });
    },
    [setSplit],
  );

  // a new place starts as a drawing (before paint, so the finished render never flashes first)
  useIsoLayoutEffect(() => {
    if (still()) return;
    tween.current?.kill();
    setSplit(0);
  }, [index, setSplit]);

  // …and is drawn into the render the first time it is seen
  useEffect(() => {
    if (!inView || swept.current === index) return;
    swept.current = index;
    sweep(100, 2.4, 0.45);
  }, [index, inView, sweep]);

  useEffect(
    () => () => {
      tween.current?.kill();
      swept.current = -1;
    },
    [],
  );

  const toPointer = (x: number) => {
    const r = stage.current!.getBoundingClientRect();
    tween.current?.kill();
    setSplit(Math.min(100, Math.max(0, ((x - r.left) / r.width) * 100)));
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if ((e.target as Element).closest("[data-stage-button]")) return;
    press.current = { x: e.clientX, y: e.clientY, drag: false };
  };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse") {
      setUsed(true);
      return toPointer(e.clientX);
    }
    const s = press.current;
    if (!s) return;
    // a finger has to move sideways before it takes the line: an upward swipe is a page scroll
    if (!s.drag) {
      const dx = Math.abs(e.clientX - s.x);
      if (dx < 8 || dx < Math.abs(e.clientY - s.y)) return;
      s.drag = true;
      e.currentTarget.setPointerCapture(e.pointerId);
      auto.stop();
      setUsed(true);
    }
    toPointer(e.clientX);
  };
  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    const s = press.current;
    press.current = null;
    if (!s || e.pointerType === "mouse" || s.drag || Math.abs(e.clientY - s.y) > 8) return;
    // a tap sends the line to the tapped point
    const r = stage.current!.getBoundingClientRect();
    auto.stop();
    setUsed(true);
    sweep(((e.clientX - r.left) / r.width) * 100, 0.5);
  };
  const onPointerLeave = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse") sweep(100, 0.9, 0.2);
  };

  const onKey = (e: KeyboardEvent) => {
    const step: Record<string, number> = { ArrowLeft: -8, ArrowDown: -8, ArrowRight: 8, ArrowUp: 8, PageDown: -25, PageUp: 25, Home: -100, End: 100 };
    if (!(e.key in step)) return;
    e.preventDefault();
    auto.stop();
    setUsed(true);
    tween.current?.kill();
    setSplit(Math.min(100, Math.max(0, split.current + step[e.key])));
  };

  const item = items[index];

  return (
    <section id="renders" data-stage="believe" aria-labelledby="renders-title" className="relative overflow-hidden bg-stone py-[clamp(88px,12vh,144px)]">
      <div className="shell grid-12 items-end gap-y-6">
        <div className="col-span-4 sm:col-span-6 lg:col-span-7">
          <p className="t-label flex items-center gap-2.5 text-ink">
            <span aria-hidden className="text-indigo-700">•</span> Renders
          </p>
          <RevealLines id="renders-title" lines={["Path Logicity,", "*in Renders.*"]} className="t-xl mt-5 text-ink" />
        </div>
        <Reveal className="col-span-4 flex flex-col gap-2 sm:col-span-2 lg:col-span-4 lg:col-start-9">
          <p className="t-body-l text-steel-700">From the entry gate to the rail terminal — the park as it is planned.</p>
          <p className="t-micro text-steel-500">Illustrative renders</p>
        </Reveal>
      </div>

      <div className="shell mt-10 grid-12 gap-y-4 lg:mt-14">
        <div className="col-span-4 sm:col-span-8 lg:col-span-9">
          <div
            ref={stage}
            {...auto.hold}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={() => (press.current = null)}
            onPointerLeave={(e) => {
              auto.hold.onPointerLeave();
              onPointerLeave(e);
            }}
            className="relative aspect-[4/3] w-full cursor-ew-resize touch-pan-y select-none overflow-hidden [container-type:inline-size] rounded-[3px] bg-paper shadow-[var(--shadow-card)] sm:aspect-[16/10] lg:aspect-auto lg:h-[clamp(440px,68svh,660px)]"
          >
            {items.map((it, i) => {
              const on = i === index;
              if (!on && i !== pair.prev && i !== (index + 1) % items.length) return null; // the next one is fetched ahead
              const fit = it.fit === "contain" ? "object-contain p-3 lg:p-8" : "object-cover";
              const paper = it.fit === "contain" ? "bg-[#faf7f0]" : "bg-paper";
              return (
                <div key={it.id} className={`absolute inset-0 ${on ? "z-[2] [animation:fade-in_.45s_ease_both]" : i === pair.prev ? "z-[1]" : "z-0 opacity-0"}`}>
                  <div className={`absolute inset-0 ${paper}`}>
                    <Image src={it.sketch} alt="" fill sizes={SIZES} draggable={false} className={fit} />
                  </div>
                  <div className={`absolute inset-0 ${paper}`} style={on ? { clipPath: "inset(0 calc(100% - var(--split, 100%)) 0 0)" } : undefined}>
                    <Image src={it.media.src as string} alt={on ? it.media.alt : ""} fill sizes={SIZES} draggable={false} className={`${fit} ${it.fit === "contain" ? "" : "img-grade"}`} />
                  </div>
                </div>
              );
            })}

            {/* the line: a full-width layer slid by the split, so it moves by transform only */}
            <div aria-hidden className="pointer-events-none absolute inset-0 z-[3]" style={{ transform: "translateX(var(--split, 100%))" }}>
              <span className="absolute inset-y-0 -left-px w-[2px] bg-yellow-400 shadow-[0_0_18px_2px_rgb(255_214_10/0.55)]" />
            </div>
            {/* the knob rides the line but stays inside the picture at both ends */}
            <button
              ref={handle}
              type="button"
              role="slider"
              data-stage-button
              aria-label="Turn the drawing into the render"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={100}
              onKeyDown={onKey}
              className="absolute left-0 top-1/2 z-[4] -ml-6 -mt-6 flex h-12 w-12 cursor-ew-resize items-center justify-center rounded-full bg-yellow-400 text-ink shadow-[0_8px_24px_-6px_rgb(17_18_51/0.5)]"
              style={{ transform: "translateX(clamp(32px, calc(var(--p, 100) * 1cqw), calc(100cqw - 32px)))" }}
            >
              <Icon name="arrow-right" size={15} className="-mr-0.5 rotate-180" />
              <Icon name="arrow-right" size={15} className="-ml-0.5" />
            </button>

            <span aria-hidden className="t-micro absolute left-3 top-3 z-[4] rounded-[2px] bg-ink/85 px-2.5 py-1 text-paper transition-opacity duration-300 [[data-render='0']_&]:opacity-0">
              {item.tag ?? (item.fit === "contain" ? "Plan" : "Render")}
            </span>
            <span aria-hidden className="t-micro absolute right-3 top-3 z-[4] rounded-[2px] bg-paper/90 px-2.5 py-1 text-ink transition-opacity duration-300 [[data-drawing='0']_&]:opacity-0">
              Drawing
            </span>
            <p
              aria-hidden
              className={`t-micro pointer-events-none absolute left-1/2 top-3 z-[4] -translate-x-1/2 whitespace-nowrap rounded-full bg-paper/90 px-3.5 py-1.5 text-ink shadow-md transition-opacity duration-500 ${used ? "opacity-0" : "opacity-100"}`}
            >
              <span className="[@media(pointer:coarse)]:hidden">Move across to draw it</span>
              <span className="hidden [@media(pointer:coarse)]:inline">Drag to draw it</span>
            </p>

            {/* on the picture from tablets up; phones get it underneath, where it does not hide the drawing */}
            <div key={item.id} className="pointer-events-none absolute bottom-3 left-3 z-[4] hidden max-w-[calc(100%-5rem)] rounded-[2px] bg-paper/92 px-4 py-3 sm:block shadow-[var(--shadow-card)] backdrop-blur-md [animation:fade-up_.6s_var(--ease-out-expo)_.2s_both] lg:bottom-5 lg:left-5 lg:max-w-[30rem] lg:px-6 lg:py-4">
              <p className="t-s text-ink lg:text-[1.25rem]">{item.title}</p>
              <p className="mt-1 text-[0.8125rem] leading-snug text-steel-700 lg:text-[0.9375rem]">{item.caption}</p>
            </div>
            <button
              type="button"
              data-stage-button
              onClick={() => {
                auto.stop();
                setOpen(true);
              }}
              aria-label={`View ${item.title} full screen`}
              className="absolute bottom-3 right-3 z-[4] flex h-11 w-11 cursor-pointer items-center justify-center bg-paper/92 text-ink shadow-md transition-colors hover:bg-yellow-400 active:bg-yellow-400 lg:bottom-5 lg:right-5"
            >
              <Icon name="expand" size={18} />
            </button>
          </div>
        </div>

        {/* phones: the caption, stacked in one cell so its height never changes */}
        <div className="col-span-4 grid sm:hidden">
          {items.map((it, i) => (
            <div key={it.id} className={`[grid-area:1/1] ${i === index ? "[animation:fade-up_.5s_var(--ease-out-expo)_both]" : "invisible"}`}>
              <p className="t-s text-ink">{it.title}</p>
              <p className="mt-0.5 text-[0.8125rem] leading-snug text-steel-700">{it.caption}</p>
            </div>
          ))}
        </div>

        {/* the places */}
        <div className="col-span-4 flex flex-col items-end gap-3 sm:col-span-8 sm:flex-row sm:items-start lg:col-span-3 lg:flex-col lg:items-stretch lg:justify-between">
          <ul aria-label="Choose a place" className="grid w-full min-w-0 grid-cols-5 gap-2 sm:flex-1 lg:flex lg:flex-none lg:flex-col lg:gap-1">
            {items.map((it, i) => {
              const on = i === index;
              return (
                <li key={it.id}>
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => auto.take(i)}
                    className={`group block min-h-11 w-full text-left transition-colors lg:flex lg:items-center lg:gap-4 lg:rounded-[2px] lg:p-2.5 ${on ? "lg:bg-paper lg:shadow-[var(--shadow-card)]" : "lg:hover:bg-paper/70"}`}
                  >
                    <span className={`relative block aspect-[4/3] shrink-0 overflow-hidden rounded-[2px] bg-paper lg:aspect-[16/10] lg:w-[88px] ${on ? "" : "opacity-60 group-hover:opacity-100"} transition-opacity`}>
                      <Image src={it.media.src as string} alt="" fill sizes="96px" className={`${it.fit === "contain" ? "object-contain p-1" : "img-grade object-cover"}`} />
                    </span>
                    <span className="block min-w-0 lg:flex-1">
                      <span className={`t-label sr-only leading-snug lg:not-sr-only lg:block ${on ? "text-indigo-700" : "text-ink"}`}>{it.title}</span>
                      <span aria-hidden className={`relative mt-1.5 block h-[3px] overflow-hidden lg:mt-2.5 ${on ? "bg-ink/10" : "bg-ink/10 lg:bg-transparent"}`}>
                        {on ? (
                          <span
                            key={`${index}-${auto.auto}`}
                            onAnimationEnd={auto.next}
                            className="absolute inset-0 origin-left bg-yellow-400"
                            style={auto.auto ? progressStyle("fill-x", DWELL, auto.playing) : undefined}
                          />
                        ) : null}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
          <AutoplayToggle stopped={auto.stopped} onToggle={auto.toggle} label="the renders" className="lg:ml-2.5" />
        </div>
      </div>

      {open ? (
        <ImageViewer
          items={items.map((it) => ({ src: it.media.src as string, alt: it.media.alt, title: it.title, caption: it.caption, fit: it.fit }))}
          index={index}
          onIndex={auto.take}
          onClose={() => setOpen(false)}
        />
      ) : null}
    </section>
  );
}
