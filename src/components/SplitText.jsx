"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * SplitText — animates each word/character into view on scroll.
 *
 * Props:
 *  text        string   — The text to animate
 *  className   string   — CSS class for the wrapper
 *  splitBy     "words" | "chars"  — granularity (default: "words")
 *  delay       number   — stagger delay between segments in seconds (default: 0.05)
 *  duration    number   — animation duration per segment (default: 0.5)
 *  from        object   — gsap "from" state (default: { opacity:0, y:40, filter:"blur(6px)" })
 *  ease        string   — GSAP ease string (default: "power3.out")
 *  threshold   number   — IntersectionObserver threshold (default: 0.2)
 *  tag         string   — wrapper HTML tag (default: "span")
 */
const SplitText = ({
  text = "",
  className = "",
  splitBy = "words",
  delay = 0.05,
  duration = 0.5,
  from = { opacity: 0, y: 40, filter: "blur(6px)" },
  ease = "power3.out",
  threshold = 0.2,
  tag: Tag = "span",
}) => {
  const wrapperRef = useRef(null);

  const segments =
    splitBy === "chars"
      ? text.split("").map((c, i) => ({ char: c, key: i, isSpace: c === " " }))
      : text.split(" ").map((w, i) => ({ char: w, key: i, isSpace: false }));

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    const spans = el.querySelectorAll(".split-segment");
    if (!spans.length) return;

    // Start hidden
    gsap.set(spans, { ...from });

    const tl = gsap.timeline({ paused: true });
    tl.to(spans, {
      opacity: 1,
      y: 0,
      x: 0,
      filter: "blur(0px)",
      scale: 1,
      duration,
      ease,
      stagger: delay,
    });

    const st = ScrollTrigger.create({
      trigger: el,
      start: `top ${(1 - threshold) * 100}%`,
      once: true,
      onEnter: () => tl.play(),
    });

    return () => {
      st.kill();
      tl.kill();
    };
  }, [text, splitBy, delay, duration, ease, threshold, from]);

  return (
    <Tag ref={wrapperRef} className={className} aria-label={text}>
      {segments.map(({ char, key, isSpace }) =>
        isSpace ? (
          <span key={key} style={{ display: "inline-block", width: "0.3em" }} aria-hidden="true" />
        ) : (
          <span
            key={key}
            className="split-segment"
            style={{ display: "inline-block", willChange: "transform, opacity, filter" }}
            aria-hidden="true"
          >
            {char}
            {splitBy === "words" && "\u00A0"}
          </span>
        )
      )}
    </Tag>
  );
};

export default SplitText;
