"use client";
import { useRef, useCallback } from "react";

/**
 * GlareHover — adds a mouse-tracking specular glare overlay on hover.
 *
 * Props:
 *  children        ReactNode   — content inside the card
 *  className       string      — wrapper CSS classes
 *  glareColor      string      — glare radial gradient colour (default: rgba(255,255,255,0.25))
 *  glareSize       number      — glare circle radius as % of largest dimension (default: 50)
 *  glareOpacity    number      — peak opacity of the glare at centre (default: 0.25)
 *  transitionSpeed string      — CSS transition for smooth updates (default: "0s")
 *  borderRadius    string      — border radius forwarded to wrapper (default: "1rem")
 *  style           object      — extra inline styles
 */
const GlareHover = ({
  children,
  className = "",
  glareColor = "255,255,255",
  glareSize = 50,
  glareOpacity = 0.22,
  transitionSpeed = "0s",
  borderRadius = "1rem",
  style = {},
}) => {
  const wrapperRef = useRef(null);
  const glareRef = useRef(null);

  const handleMouseMove = useCallback((e) => {
    const el = wrapperRef.current;
    const glare = glareRef.current;
    if (!el || !glare) return;

    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const xPct = (x / rect.width) * 100;
    const yPct = (y / rect.height) * 100;

    glare.style.background = `radial-gradient(circle at ${xPct}% ${yPct}%, rgba(${glareColor}, ${glareOpacity}) 0%, transparent ${glareSize}%)`;
    glare.style.opacity = "1";
  }, [glareColor, glareOpacity, glareSize]);

  const handleMouseLeave = useCallback(() => {
    const glare = glareRef.current;
    if (!glare) return;
    glare.style.opacity = "0";
  }, []);

  return (
    <div
      ref={wrapperRef}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ position: "relative", overflow: "hidden", borderRadius, ...style }}
    >
      {children}
      {/* Glare overlay — sits on top of children but is pointer-events-none */}
      <div
        ref={glareRef}
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          borderRadius,
          pointerEvents: "none",
          opacity: 0,
          transition: `opacity ${transitionSpeed} ease`,
          zIndex: 10,
          willChange: "background, opacity",
        }}
      />
    </div>
  );
};

export default GlareHover;
