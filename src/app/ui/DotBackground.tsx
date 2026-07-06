"use client";
import React, { useEffect, useRef } from "react";

// ─── Configuration ────────────────────────────────────────────────────────────
const DOT_SIZE   = 4;    // px — visible dot diameter
const GAP        = 28;   // px — spacing between dot centres
const DIM_COLOR  = "rgba(255,255,255,0.13)";  // off-state dot colour
const LIT_COLOR  = "#a78bfa";                  // on-state dot colour (violet)
const LIT_GLOW   = "0 0 8px 3px rgba(167,139,250,0.80)"; // glow when lit
const TRANSITION = "0.4s ease"; // css transition speed
const TICK_MS    = 160;          // how often we pick new dots to flip

// How many dots to turn on / off per tick (min…max)
const ON_MIN = 4;  const ON_MAX  = 10;
const OFF_MIN = 3; const OFF_MAX = 8;
// ─────────────────────────────────────────────────────────────────────────────

export default function DotBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  // We keep a flat array of <span> elements so we can update them by index
  const dotsRef   = useRef<HTMLSpanElement[]>([]);
  const litSetRef = useRef<Set<number>>(new Set());
  const colsRef   = useRef(0);
  const rowsRef   = useRef(0);

  // Build (or rebuild) the dot grid whenever the window resizes
  const buildGrid = () => {
    const container = containerRef.current;
    if (!container) return;

    const W = window.innerWidth;
    const H = window.innerHeight;

    const cols = Math.ceil(W / GAP) + 1;
    const rows = Math.ceil(H / GAP) + 1;
    colsRef.current = cols;
    rowsRef.current = rows;
    const total = cols * rows;

    container.innerHTML = "";
    dotsRef.current = [];
    litSetRef.current.clear();

    container.style.cssText = `
      position: fixed;
      inset: 0;
      width: 100vw;
      height: 100vh;
      pointer-events: none;
      z-index: 0;
      display: grid;
      grid-template-columns: repeat(${cols}, ${GAP}px);
      grid-template-rows:    repeat(${rows}, ${GAP}px);
      overflow: hidden;
    `;

    for (let i = 0; i < total; i++) {
      const cell = document.createElement("span");
      cell.style.cssText = `
        display: flex;
        align-items: center;
        justify-content: center;
      `;

      const dot = document.createElement("span");
      dot.style.cssText = `
        width:  ${DOT_SIZE}px;
        height: ${DOT_SIZE}px;
        border-radius: 50%;
        background: ${DIM_COLOR};
        box-shadow: none;
        transition: background ${TRANSITION}, box-shadow ${TRANSITION};
      `;

      cell.appendChild(dot);
      container.appendChild(cell);
      dotsRef.current.push(dot);
    }
  };

  const lightDot = (i: number) => {
    const dot = dotsRef.current[i];
    if (!dot) return;
    dot.style.background  = LIT_COLOR;
    dot.style.boxShadow   = LIT_GLOW;
    litSetRef.current.add(i);
  };

  const dimDot = (i: number) => {
    const dot = dotsRef.current[i];
    if (!dot) return;
    dot.style.background  = DIM_COLOR;
    dot.style.boxShadow   = "none";
    litSetRef.current.delete(i);
  };

  useEffect(() => {
    buildGrid();

    // Seed a handful of dots on startup so the page isn't blank for the first tick
    const total = dotsRef.current.length;
    if (total > 0) {
      for (let i = 0; i < 25; i++) {
        lightDot(Math.floor(Math.random() * total));
      }
    }

    // Blinking interval
    const interval = setInterval(() => {
      const total = dotsRef.current.length;
      if (total === 0) return;

      // Turn OFF some currently-lit dots
      const litArr = Array.from(litSetRef.current);
      const offCount = Math.floor(Math.random() * (OFF_MAX - OFF_MIN + 1)) + OFF_MIN;
      for (let i = 0; i < offCount && litArr.length > 0; i++) {
        const pick = Math.floor(Math.random() * litArr.length);
        dimDot(litArr[pick]);
        litArr.splice(pick, 1);
      }

      // Turn ON new random dots
      const onCount = Math.floor(Math.random() * (ON_MAX - ON_MIN + 1)) + ON_MIN;
      for (let i = 0; i < onCount; i++) {
        lightDot(Math.floor(Math.random() * total));
      }
    }, TICK_MS);

    // Rebuild grid on resize
    const onResize = () => buildGrid();
    window.addEventListener("resize", onResize);

    return () => {
      clearInterval(interval);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return <div ref={containerRef} aria-hidden="true" />;
}
