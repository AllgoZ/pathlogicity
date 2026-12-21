"use client";

import { useEffect, useRef } from "react";

/** how far a chosen zone rises off the drawing, in the drawing's own pixels */
export const LIFT = 56;
/** the sides of each block: a darker shade of the zone's colour on the drawing */
const SIDE: Record<string, string> = {
  warehousing: "#d99c6a",
  rail: "#c29a36",
  icd: "#5f9fc4",
  commercial: "#005a88",
  yards: "#8d8c78",
  roads: "#4a4a52",
  green: "#00723a",
};
const WAIT = 100; // ms, so the plan starts to tip back first
const RISE = 850; // ms
const FALL = 600; // ms, back down onto the drawing
/** rises a little past its height, then settles */
const back = (t: number) => 1 + 2.4 * (t - 1) ** 3 + 1.4 * (t - 1) ** 2;
const smooth = (t: number) => t * t * (3 - 2 * t);
/** `hex` mixed towards black by `amount` (0 to 1) */
const darker = (hex: string, amount: number) => `rgb(${[1, 3, 5].map((i) => Math.round(parseInt(hex.slice(i, i + 2), 16) * (1 - amount))).join(" ")})`;

/**
 * A chosen zone on the official plan, raised as a solid block: a soft shadow on the drawing, its sides, and the drawing's
 * own pixels as the top face. Each of those is painted once from the traced outline; the rise only moves the finished
 * pictures about, so it stays smooth on the busiest zones. Sits over the drawing and takes no pointer events.
 * `settle` lowers the block back onto the drawing and fades it away.
 */
export function ZoneLift({ id, d, src, width, height, settle = false }: { id: string; d: string; src: string; width: number; height: number; settle?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  /** where the block is heading (1 up, 0 flat) and, once the pictures are painted, how to set it moving */
  const goal = useRef(1);
  const move = useRef<() => void>(() => {});

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const outline = new Path2D(d);
    const side = SIDE[id] ?? "#4a4a52";
    const drawing = new window.Image();
    let parts: { scale: number; shadow: HTMLCanvasElement; sides: HTMLCanvasElement[]; top: HTMLCanvasElement } | null = null;
    let builtFor = 0;
    let frame = 0;
    let start = 0;
    let done = false;
    let level = 0; // how far up the block is now
    let from = 0;
    let gone = false;

    const build = () => {
      builtFor = canvas.clientWidth;
      const scale = (builtFor * Math.min(window.devicePixelRatio || 1, 1.5)) / width;
      if (!scale) return;
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      const picture = (paint: (c: CanvasRenderingContext2D) => void, size = 1) => {
        const el = document.createElement("canvas");
        el.width = Math.round(canvas.width * size);
        el.height = Math.round(canvas.height * size);
        const c = el.getContext("2d");
        if (c) {
          c.scale(scale * size, scale * size);
          paint(c);
        }
        return el;
      };
      const fill = (colour: string) => (c: CanvasRenderingContext2D) => {
        c.fillStyle = colour;
        c.fill(outline, "evenodd");
      };
      parts = {
        scale,
        // blurred, so half size is enough and much quicker to paint (shadow settings are in canvas pixels)
        shadow: picture((c) => {
          c.shadowColor = "rgb(20 22 60 / 0.55)";
          c.shadowBlur = 17 * scale;
          c.shadowOffsetX = 10 * scale;
          c.shadowOffsetY = 14 * scale;
          fill("#14163c")(c);
        }, 0.5),
        sides: [0.46, 0.39, 0.32, 0.25, 0.18, 0.11, 0.05].map((amount) => picture(fill(darker(side, amount)))),
        top: picture((c) => {
          c.save();
          c.clip(outline, "evenodd");
          c.drawImage(drawing, 0, 0, width, height);
          c.restore();
          c.strokeStyle = "#fff";
          c.lineWidth = 4;
          c.lineJoin = "round";
          c.stroke(outline);
        }),
      };
    };

    /** `p` is how far up the block is: 0 flat on the drawing, 1 at its height */
    const paint = (p: number) => {
      if (!parts) return;
      const up = LIFT * p * parts.scale;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.globalAlpha = Math.min(1, Math.max(0, p));
      ctx.drawImage(parts.shadow, 0, 0, canvas.width, canvas.height);
      ctx.globalAlpha = 1;
      const slices = Math.max(1, Math.ceil(up / 1.25));
      for (let i = 0; i < slices; i++) ctx.drawImage(parts.sides[Math.floor((i / slices) * parts.sides.length)], 0, (-up * i) / slices);
      ctx.drawImage(parts.top, 0, -up);
    };

    const tick = (t: number) => {
      start ||= t;
      const rising = goal.current === 1;
      const k = Math.min(1, Math.max(0, (t - start - (rising ? WAIT : 0)) / (rising ? RISE : FALL)));
      level = from + (goal.current - from) * (rising ? back(k) : smooth(k));
      paint(level);
      done = k === 1;
      if (!done) frame = requestAnimationFrame(tick);
    };
    /** from wherever the block is, head for the goal */
    const run = () => {
      cancelAnimationFrame(frame);
      from = level;
      start = 0;
      done = false;
      frame = requestAnimationFrame(tick);
    };

    drawing.src = src;
    // decoded off the main thread, so the first rise does not stutter
    drawing.decode().then(
      () => {
        if (gone) return;
        build();
        if (still) {
          done = true;
          level = 1;
          paint(level);
        } else {
          move.current = run;
          run();
        }
      },
      () => {},
    );

    // a new size (rotation, window resize): paint the pictures again at that size
    const resize = new ResizeObserver(() => {
      if (!parts || Math.abs(canvas.clientWidth - builtFor) < 2) return;
      build();
      if (done) paint(level);
    });
    resize.observe(canvas);

    return () => {
      gone = true;
      move.current = () => {};
      resize.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [id, d, src, width, height]);

  useEffect(() => {
    goal.current = settle ? 0 : 1;
    move.current();
  }, [settle]);

  return <canvas ref={ref} aria-hidden className={`pointer-events-none absolute inset-0 h-full w-full ${settle ? "opacity-0 [transition:opacity_.35s_ease_.3s]" : ""}`} />;
}
