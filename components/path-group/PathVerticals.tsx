"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import type { Vertical } from "@/lib/content/types";
import { AutoplayToggle } from "@/components/ui/AutoplayToggle";
import { Flow } from "@/components/ui/Flow";
import { Icon } from "@/components/ui/Icon";
import { RevealLines } from "@/components/ui/Reveal";
import { useMediaQuery } from "@/lib/motion/hooks";
import { progressStyle, useAutoplay } from "@/lib/motion/useAutoplay";

/**
 * PATH Legacy — the group's verticals (client round 5: "showcase the different verticals of PATH Group").
 * Content: pathltd.com → Verticals. Path Logicity itself is marked, so the page still reads as "this is where you are".
 *
 * Client round 10 ("not just cards: show the text, and open the image on hover"):
 *  - desktop: upright slats that show names only; one opens into its picture. Hover, click or arrow keys open one, and they
 *    open in turn by themselves until the visitor takes over. The slats only slide (transform), so nothing shifts;
 *  - phones: rows of names; a tap opens a row. Nothing opens by itself there (it would push the page about), instead each
 *    row gives a small peek of its picture in turn (ui/Flow).
 * The geometry is the `.v-*` block in globals.css.
 */
const DWELL = 4800;

/** The verticals as a section of its own (homepage: after the renders). Client round 7: its heading reads "PATH Group". */
export function PathLegacy({ items }: { items: Vertical[] }) {
  return (
    <section data-stage="believe" aria-labelledby="verticals-title" className="relative bg-stone section-pad">
      <div className="shell">
        <PathVerticals items={items} />
      </div>
    </section>
  );
}

export function PathVerticals({ items }: { items: Vertical[] }) {
  const deck = useRef<HTMLDivElement>(null);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const intent = useRef<ReturnType<typeof setTimeout>>(undefined);
  const wide = useMediaQuery("(min-width: 1024px)");
  const auto = useAutoplay(deck, wide ? items.length : 1);
  const [closed, setClosed] = useState(false); // phones: the open row can be closed again
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  useEffect(() => () => clearTimeout(intent.current), []);

  const onKey = (e: KeyboardEvent, i: number) => {
    const n = items.length;
    const to = e.key === "ArrowRight" || e.key === "ArrowDown" ? (i + 1) % n : e.key === "ArrowLeft" || e.key === "ArrowUp" ? (i - 1 + n) % n : e.key === "Home" ? 0 : e.key === "End" ? n - 1 : -1;
    if (to < 0) return;
    e.preventDefault();
    setClosed(false);
    auto.take(to);
    buttons.current[to]?.focus();
  };

  return (
    <div id="verticals" aria-labelledby="verticals-title">
      <div className="grid-12 items-end gap-y-6">
        <div className="col-span-4 sm:col-span-8 lg:col-span-7">
          <p className="t-label text-indigo-700">PATH Group</p>
          <RevealLines id="verticals-title" lines={["One group,", "*many verticals*"]} className="t-xl mt-4 text-ink" />
        </div>
        <p className="t-body-l col-span-4 max-w-[44ch] text-steel-700 sm:col-span-8 lg:col-span-4 lg:col-start-9">
          From highways and toll corridors to wayside amenities, drones, sport and logistics parks, three decades of building have grown into a group of businesses.
        </p>
      </div>

      <Flow step={1500} passes={2} className="mt-10 lg:mt-14">
        <div ref={deck} {...auto.hold} className="v-deck" style={{ "--n": items.length } as CSSProperties}>
          <ul>
            {items.map((v, i) => {
              const open = i === auto.index && !(closed && !wide);
              const here = v.id === "logicity";
              return (
                <li
                  key={v.id}
                  data-flow
                  data-open={open}
                  onPointerEnter={(e) => {
                    if (e.pointerType !== "mouse" || !wide) return;
                    clearTimeout(intent.current);
                    intent.current = setTimeout(() => auto.show(i), 90); // a pointer only passing through does not open it
                  }}
                  onPointerLeave={() => clearTimeout(intent.current)}
                  className="v-slat group"
                  style={{ "--i": i, "--after": i > auto.index ? 1 : 0 } as CSSProperties}
                >
                  <h3>
                    <button
                      ref={(el) => {
                        buttons.current[i] = el;
                      }}
                      type="button"
                      id={`vertical-${v.id}`}
                      aria-expanded={open}
                      aria-controls={`vertical-panel-${v.id}`}
                      onClick={() => {
                        setClosed(!wide && open);
                        auto.take(i);
                      }}
                      onKeyDown={(e) => onKey(e, i)}
                      className="v-face flex w-full items-center gap-4 py-4 text-left lg:flex-col lg:justify-between lg:py-6"
                    >
                      {/* the name: a row on phones, upright on desktop */}
                      <span className="v-name min-w-0 flex-1 lg:order-2 lg:flex lg:flex-none lg:rotate-180 lg:gap-1.5 lg:[writing-mode:vertical-rl]">
                        <span className="t-micro block text-indigo-700">
                          {v.brand}
                          {here ? <span className="ml-2 bg-yellow-400 px-1.5 py-0.5 text-ink lg:ml-0 lg:mt-2 lg:px-0.5 lg:py-1.5">You are here</span> : null}
                        </span>
                        <span className="t-m mt-0.5 block text-ink lg:mt-0">{v.title}</span>
                      </span>
                      {/* phones: a peek of the picture, one row at a time */}
                      <span aria-hidden className="relative block h-12 w-16 shrink-0 overflow-hidden rounded-[2px] transition-[clip-path,opacity] duration-700 ease-[var(--ease-out-expo)] [clip-path:inset(0_0_0_100%)] group-data-[lit=true]:[clip-path:inset(0_0_0_0)] group-data-[open=true]:opacity-0 lg:hidden">
                        <Image src={v.image.src as string} alt="" fill sizes="64px" className="img-grade object-cover" />
                      </span>
                      <span aria-hidden className="v-plus flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ink/20 text-indigo-700 transition-colors duration-300 group-hover:border-yellow-400 group-hover:bg-yellow-400 group-hover:text-ink lg:order-1">
                        <Icon name="plus" size={15} className="transition-transform duration-500 group-data-[open=true]:rotate-45" />
                      </span>
                    </button>
                  </h3>

                  <div id={`vertical-panel-${v.id}`} role="region" aria-labelledby={`vertical-${v.id}`} className="v-panel" inert={mounted && !open}>
                    <div className="v-panel-in">
                      <div className="relative aspect-[16/10] overflow-hidden rounded-[2px] lg:absolute lg:inset-0 lg:aspect-auto lg:rounded-none">
                        <Image
                          src={v.image.src as string}
                          alt={v.image.alt}
                          fill
                          sizes="(min-width: 1024px) 46vw, 92vw"
                          className={`img-grade object-cover transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] ${open ? "scale-100" : "scale-[1.14]"}`}
                        />
                        <span aria-hidden className="absolute inset-0 hidden bg-gradient-to-t from-ink/95 via-ink/55 to-transparent lg:block" />
                      </div>
                      <div className="pb-6 pt-4 lg:absolute lg:inset-x-0 lg:bottom-0 lg:p-8">
                        <p aria-hidden className="t-micro hidden text-yellow-400 lg:block">
                          {v.brand}
                          {here ? " · You are here" : ""}
                        </p>
                        <p aria-hidden className="t-l mt-2 hidden text-paper lg:block">
                          {v.title}
                        </p>
                        <p className="max-w-[52ch] text-[0.9375rem] leading-relaxed text-steel-700 lg:mt-3 lg:text-paper/90">{v.text}</p>
                        {v.href ? (
                          <a
                            href={v.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Visit pathltd.com: ${v.title} (opens in a new tab)`}
                            className="t-label group/link mt-3 inline-flex min-h-11 items-center gap-2 text-indigo-700 lg:text-yellow-400"
                          >
                            Visit pathltd.com
                            <Icon name="arrow-right" size={15} className="transition-transform duration-300 group-hover/link:translate-x-1.5" />
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </div>

                  {open && wide && auto.auto ? (
                    <span
                      key={auto.index}
                      aria-hidden
                      onAnimationEnd={auto.next}
                      className="absolute left-0 top-0 z-[3] h-1 w-full origin-left bg-yellow-400"
                      style={progressStyle("fill-x", DWELL, auto.playing)}
                    />
                  ) : null}
                </li>
              );
            })}
          </ul>
        </div>
      </Flow>

      <div className="mt-5 hidden items-center justify-between gap-6 lg:flex">
        <p className="t-micro text-steel-500">Hover a name to open it, or use the arrow keys</p>
        <AutoplayToggle stopped={auto.stopped} onToggle={auto.toggle} label="the verticals" />
      </div>
    </div>
  );
}
