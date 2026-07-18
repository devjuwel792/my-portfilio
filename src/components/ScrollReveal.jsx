"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * ScrollReveal — wraps any children and animates them into view on scroll.
 *
 * Props:
 *  children      ReactNode   — content to reveal
 *  className     string      — wrapper CSS class
 *  direction     "up" | "down" | "left" | "right"  — enter direction (default: "up")
 *  distance      number      — translate distance in px (default: 48)
 *  duration      number      — animation duration in seconds (default: 0.6)
 *  delay         number      — delay before animation starts in seconds (default: 0)
 *  ease          string      — GSAP ease (default: "power3.out")
 *  threshold     number      — scroll trigger start (0–1, default: 0.15)
 *  once          boolean     — only animate once (default: true)
 */
const ScrollReveal = ({
  children,
  className = "",
  direction = "up",
  distance = 48,
  duration = 0.6,
  delay = 0,
  ease = "power3.out",
  threshold = 0.15,
  once = true,
}) => {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const axis =
      direction === "left" || direction === "right" ? "x" : "y";
    const offset =
      direction === "up" || direction === "left" ? distance : -distance;

    gsap.set(el, { [axis]: offset, opacity: 0, visibility: "visible" });

    const tl = gsap.timeline({ paused: true, delay });
    tl.to(el, {
      [axis]: 0,
      opacity: 1,
      duration,
      ease,
    });

    const startPct = Math.round((1 - threshold) * 100);
    const st = ScrollTrigger.create({
      trigger: el,
      start: `top ${startPct}%`,
      once,
      onEnter: () => tl.play(),
      onEnterBack: once ? undefined : () => tl.restart(),
    });

    return () => {
      st.kill();
      tl.kill();
    };
  }, [direction, distance, duration, delay, ease, threshold, once]);

  return (
    <div
      ref={ref}
      className={className}
      style={{ visibility: "hidden" }}
    >
      {children}
    </div>
  );
};

export default ScrollReveal;
