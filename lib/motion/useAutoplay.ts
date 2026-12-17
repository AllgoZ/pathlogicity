"use client";

import { useCallback, useEffect, useState, type FocusEvent, type PointerEvent, type RefObject } from "react";
import { useReducedMotion } from "./hooks";

/**
 * Client round 8 asked that motion which only showed on hover should also play by itself; round 10's sections keep that rule.
 *
 * One item at a time, while the block is on screen:
 *  - a mouse over it, or keyboard focus inside it, PAUSES the run (spread `hold` on the block);
 *  - an explicit choice (`take`: click, tap, drag, arrow key) STOPS it, until the play button starts it again;
 *  - nothing runs under reduced motion.
 *
 * There is no timer here. The component draws its own progress bar (or ring) with a CSS animation and calls `next` when that
 * animation ends, so what the visitor sees and when it advances can never drift apart.
 */
export function useAutoplay(ref: RefObject<HTMLElement | null>, count: number) {
  const [index, setIndex] = useState(0);
  const [inView, setInView] = useState(false);
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const [stopped, setStopped] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);

  const next = useCallback(() => setIndex((i) => (i + 1) % count), [count]);
  /** show an item without ending the run (a pointer passing over it) */
  const show = useCallback((i: number) => setIndex(i), []);
  /** the visitor chose this one: the run stops */
  const take = useCallback((i: number) => {
    setStopped(true);
    setIndex(i);
  }, []);
  const stop = useCallback(() => setStopped(true), []);
  const toggle = useCallback(() => setStopped((s) => !s), []);

  const hold = {
    onPointerEnter: (e: PointerEvent) => e.pointerType === "mouse" && setHover(true),
    onPointerLeave: () => setHover(false),
    onFocus: (e: FocusEvent) => (e.target as Element).matches(":focus-visible") && setFocus(true),
    onBlur: (e: FocusEvent) => !e.currentTarget.contains(e.relatedTarget as Node | null) && setFocus(false),
  };

  /** true = a progress animation should exist; `playing` = it should be running */
  const auto = !reduced && !stopped && count > 1;
  const playing = auto && inView && !hover && !focus;

  return { index, inView, reduced, auto, playing, stopped, next, show, take, stop, toggle, hold };
}

/** Style for the element that draws the progress (`fill-x` for a bar, `draw` for a ring with pathLength=1). */
export const progressStyle = (name: "fill-x" | "draw", ms: number, playing: boolean) => ({
  animation: `${name} ${ms}ms linear both`,
  animationPlayState: playing ? ("running" as const) : ("paused" as const),
});
