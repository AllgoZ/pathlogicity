"use client";

import Image from "next/image";
import { useRef, useState, type CSSProperties, type PointerEvent } from "react";
import type { Amenity } from "@/lib/content/types";
import { AutoplayToggle } from "@/components/ui/AutoplayToggle";
import { Icon } from "@/components/ui/Icon";
import { Reveal, RevealLines } from "@/components/ui/Reveal";
import { progressStyle, useAutoplay } from "@/lib/motion/useAutoplay";

/** ms each amenity stays open before the hub moves on */
const DWELL = 4500;
/** desktop: where each name sits on the ring (degrees; 0 = right, clockwise): five on the right, four on the left */
const DESKTOP_ANGLES = [-60, -30, 0, 30, 60, 126, 162, 198, 234];

const unit = (deg: number) => ({ x: Number(Math.cos((deg * Math.PI) / 180).toFixed(4)), y: Number(Math.sin((deg * Math.PI) / 180).toFixed(4)) });

/**
 * §06.2 — Amenities. "Everything your business needs. And more." (copy: concept note).
 *
 * Client round 10 ("same for amenities: text first, open the image"): a hub. One round window in the middle, the nine names
 * around it; pointing at (or tapping) a name draws a line to it and opens its picture from that side. It goes round by itself
 * until the visitor takes over. Phones get the same hub with icon buttons on the ring and the name below; a swipe on the
 * window steps through. Geometry: the `.hub-*` block in globals.css.
 */
export function Amenities({ items }: { items: Amenity[] }) {
  const hub = useRef<HTMLDivElement>(null);
  const swipe = useRef<number | null>(null);
  const auto = useAutoplay(hub, items.length);
  const { index } = auto;
  // the previous picture stays underneath while the new one opens over it
  const [pair, setPair] = useState({ cur: 0, prev: 0 });
  if (pair.cur !== index) setPair({ cur: index, prev: pair.cur });

  const angles = items.map((_, i) => {
    const phone = -90 + (i * 360) / items.length;
    const wide = DESKTOP_ANGLES[i] ?? phone;
    return { phone, wide, m: unit(phone), d: unit(wide) };
  });
  const at = angles[index];

  const onUp = (e: PointerEvent) => {
    const from = swipe.current;
    swipe.current = null;
    if (from === null) return;
    const dx = e.clientX - from;
    if (Math.abs(dx) > 40) auto.take((index + (dx < 0 ? 1 : items.length - 1)) % items.length);
  };

  return (
    <section id="amenities" data-stage="understand" aria-labelledby="amenities-title" className="relative overflow-hidden bg-paper py-[clamp(88px,12vh,144px)]">
      <div className="shell grid-12 items-end gap-y-6">
        <div className="col-span-4 sm:col-span-8 lg:col-span-8">
          <p className="t-label flex items-center gap-2.5 text-ink">
            <span aria-hidden className="text-indigo-700">•</span> Amenities
          </p>
          <RevealLines id="amenities-title" lines={["Everything Your", "Business Needs.", "*And More.*"]} className="t-xl mt-5 text-ink" />
        </div>
        <Reveal className="col-span-4 sm:col-span-8 lg:col-span-3 lg:col-start-10">
          <p className="t-body-l text-steel-700">Nine amenities, built into the logistics ecosystem.</p>
          <p className="t-micro mt-2 text-steel-500">Pick one to open it.</p>
        </Reveal>
      </div>

      <div className="shell mt-10 lg:mt-12">
        <div ref={hub} {...auto.hold} className="hub">
          <span aria-hidden className="hub-orbit" />

          {/* the line from the window to the chosen name */}
          <span aria-hidden className="hub-spoke" style={{ "--ma": `${at.phone}deg`, "--da": `${at.wide}deg` } as CSSProperties}>
            <span key={index} className="block h-full w-full origin-left bg-yellow-400 [animation:fill-x_.45s_var(--ease-out-expo)_both]" />
          </span>

          {/* the progress ring */}
          <svg aria-hidden viewBox="0 0 100 100" className="hub-ring">
            <circle cx="50" cy="50" r="49" fill="none" stroke="rgb(17 18 51 / 0.08)" strokeWidth="0.9" />
            <circle
              key={`${index}-${auto.auto}`}
              cx="50"
              cy="50"
              r="49"
              fill="none"
              stroke="var(--color-yellow-400)"
              strokeWidth="1.3"
              pathLength={1}
              strokeDasharray="1 1"
              onAnimationEnd={auto.next}
              style={auto.auto ? progressStyle("draw", DWELL, auto.playing) : undefined}
            />
          </svg>

          <div
            className="hub-window"
            style={{ "--mox": `${50 + at.m.x * 50}%`, "--moy": `${50 + at.m.y * 50}%`, "--dox": `${50 + at.d.x * 50}%`, "--doy": `${50 + at.d.y * 50}%` } as CSSProperties}
            onPointerDown={(e) => e.pointerType !== "mouse" && (swipe.current = e.clientX)}
            onPointerUp={onUp}
            onPointerCancel={() => (swipe.current = null)}
          >
            {items.map((a, i) => {
              const on = i === index;
              if (!on && i !== pair.prev && i !== (index + 1) % items.length) return null; // the next one is fetched ahead
              return (
                <div key={a.id} className={`absolute inset-0 bg-indigo-50 ${on ? "hub-iris z-[2]" : i === pair.prev ? "z-[1]" : "z-0 opacity-0"}`}>
                  {a.image?.src ? (
                    <Image
                      src={a.image.src}
                      alt={on ? a.image.alt : ""}
                      fill
                      sizes="(min-width: 1024px) 440px, 230px"
                      draggable={false}
                      className={`img-grade object-cover ${on ? "[animation:hub-settle_1.4s_var(--ease-out-expo)_both]" : ""}`}
                    />
                  ) : (
                    <span className="absolute inset-0 flex items-center justify-center text-indigo-700">
                      <Icon name={a.icon} size={72} strokeWidth={1.2} draw />
                    </span>
                  )}
                </div>
              );
            })}
            {items[index].image?.src ? (
              <span className="t-micro absolute bottom-3 left-1/2 z-[3] -translate-x-1/2 rounded-full bg-paper/90 px-2.5 py-0.5 text-steel-700">Illustrative</span>
            ) : null}
          </div>

          <ul>
            {items.map((a, i) => {
              const on = i === index;
              const side = angles[i].d.x >= 0 ? "right" : "left";
              return (
                <li
                  key={a.id}
                  data-side={side}
                  className="hub-at"
                  style={{ "--mx": angles[i].m.x, "--my": angles[i].m.y, "--dx": angles[i].d.x, "--dy": angles[i].d.y } as CSSProperties}
                >
                  <button
                    type="button"
                    aria-pressed={on}
                    aria-describedby={`amenity-${a.id}`}
                    onPointerEnter={(e) => e.pointerType === "mouse" && auto.show(i)}
                    onFocus={(e) => e.target.matches(":focus-visible") && auto.show(i)}
                    onClick={() => auto.take(i)}
                    className={`group flex items-center gap-3 rounded-full text-left ${side === "left" ? "lg:flex-row-reverse lg:text-right" : ""}`}
                  >
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border shadow-sm transition-[background-color,border-color,color,transform] duration-300 ${
                        on ? "scale-110 border-yellow-400 bg-yellow-400 text-ink" : "border-ink/15 bg-paper text-indigo-700 group-hover:border-indigo-700"
                      }`}
                    >
                      <Icon name={a.icon} size={20} />
                    </span>
                    <span
                      className={`t-s sr-only max-w-[13rem] xl:max-w-[18rem] transition-[color,transform] duration-300 lg:not-sr-only lg:text-[1.1875rem] ${on ? "text-indigo-700" : "text-ink/70 group-hover:text-ink"}`}
                    >
                      {a.title}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* every description is here, stacked in one cell, so the height never changes */}
        <div className="hub-caption mx-auto mt-6 grid max-w-[34rem] text-center">
          {items.map((a, i) => (
            <div key={a.id} id={`amenity-${a.id}`} className={`[grid-area:1/1] ${i === index ? "[animation:fade-up_.55s_var(--ease-out-expo)_both]" : "invisible"}`}>
              <h3 className="t-m text-ink">{a.title}</h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-steel-700 lg:text-[1rem]">{a.text}</p>
              {a.image?.credit ? <p className="t-micro mt-2 text-steel-500">{a.image.credit}</p> : null}
            </div>
          ))}
        </div>

        <div className="mt-5 flex justify-center">
          <AutoplayToggle stopped={auto.stopped} onToggle={auto.toggle} label="the amenities" />
        </div>
      </div>
    </section>
  );
}
