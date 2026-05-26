"use client";

import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);
  const mouseRef = useRef({ x: -100, y: -100 });
  const cursorPosRef = useRef({ x: -100, y: -100 });
  const dotPosRef = useRef({ x: -100, y: -100 });

  const [isMounted, setIsMounted] = useState(false);
  const [isTouch, setIsTouch] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [hoverType, setHoverType] = useState<"default" | "text">("default");
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    if (window.matchMedia("(pointer: coarse)").matches) {
      setIsTouch(true);
      return;
    }

    // Default cursor hiding
    document.body.style.cursor = "none";

    const cursor = cursorRef.current;
    const dot = dotRef.current;
    if (!cursor || !dot) return;

    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
      
      // Ensure cursor is marked visible on first movement
      if (!isVisible) {
        setIsVisible(true);
      }
    };

    const onMouseDown = () => setIsClicked(true);
    const onMouseUp = () => setIsClicked(false);

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      const interactiveEl = target.closest(
        'a, button, [role="button"], input, select, textarea, [data-cursor-hover], .magnetic-area'
      );

      if (interactiveEl) {
        setIsHovered(true);
        const tagName = interactiveEl.tagName;
        if (tagName === "INPUT" || tagName === "TEXTAREA" || tagName === "SELECT") {
          setHoverType("text");
          // Restore browser native text/select cursor for optimal usability
          document.body.style.cursor = "auto";
        } else {
          setHoverType("default");
          document.body.style.cursor = "none";
        }
      } else {
        // Standard non-interactive elements, hide default cursor and show custom cursor
        document.body.style.cursor = "none";
      }
    };

    const onMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      const interactiveEl = target.closest(
        'a, button, [role="button"], input, select, textarea, [data-cursor-hover], .magnetic-area'
      );
      if (!interactiveEl) {
        setIsHovered(false);
        setHoverType("default");
        document.body.style.cursor = "none";
      }
    };

    // Edge case: Hide custom cursor when mouse leaves browser window boundaries
    const onMouseLeave = () => {
      setIsVisible(false);
      document.body.style.cursor = "auto";
    };

    const onMouseEnter = () => {
      setIsVisible(true);
      document.body.style.cursor = "none";
    };

    const tick = () => {
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      // Handle cases where the mouse position hasn't initialized yet
      if (mx === -100 && my === -100) {
        rafRef.current = requestAnimationFrame(tick);
        return;
      }

      // Dot: fast follow (lerp 0.25)
      dotPosRef.current.x += (mx - dotPosRef.current.x) * 0.25;
      dotPosRef.current.y += (my - dotPosRef.current.y) * 0.25;
      dot.style.transform = `translate3d(${dotPosRef.current.x - 4}px, ${dotPosRef.current.y - 4}px, 0)`;

      // Circle: slow follow (lerp 0.12)
      cursorPosRef.current.x += (mx - cursorPosRef.current.x) * 0.12;
      cursorPosRef.current.y += (my - cursorPosRef.current.y) * 0.12;
      cursor.style.transform = `translate3d(${cursorPosRef.current.x - 16}px, ${cursorPosRef.current.y - 16}px, 0)`;

      rafRef.current = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown, { passive: true });
    window.addEventListener("mouseup", onMouseUp, { passive: true });
    window.addEventListener("mouseover", onMouseOver, { passive: true });
    window.addEventListener("mouseout", onMouseOut, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);
    
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      window.removeEventListener("mouseover", onMouseOver);
      window.removeEventListener("mouseout", onMouseOut);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
      cancelAnimationFrame(rafRef.current);
      document.body.style.cursor = "auto";
    };
  }, [isVisible]);

  if (!isMounted || isTouch) {
    return null;
  }

  // Entirely hide both custom cursor elements when entering text input/forms 
  // or when the cursor leaves the window boundaries.
  const shouldHide = !isVisible || hoverType === "text";

  return (
    <>
      {/* 
        Outer Ring:
        - 32x32 border, dynamic transitions
        - border-electric (vibrant electric blue)
        - Triple-layer outlines: 1px inner dark outline, 1px outer white outline, 8px drop-glow.
          This ensures extreme, 100% visibility on light cream screens as well as pitch-black sections.
      */}
      <div
        ref={cursorRef}
        className={`fixed top-0 left-0 w-8 h-8 rounded-full pointer-events-none z-[9999] will-change-transform transition-all duration-300 ease-out
          ${isClicked ? "scale-75 border-white bg-white/20 shadow-[0_0_12px_rgba(255,255,255,0.6)]" : ""}
          ${isHovered && !isClicked ? "scale-[1.8] border-dashed border-electric/90 bg-electric/5 animate-[spin_8s_linear_infinite]" : "border-electric/70"}
          ${shouldHide ? "opacity-0 scale-0 pointer-events-none" : "opacity-100"}
          border-[1.5px]
        `}
        style={{
          boxShadow: isHovered && !isClicked
            ? "0 0 16px rgba(74, 108, 247, 0.4), inset 0 0 8px rgba(74, 108, 247, 0.2)"
            : "0 0 6px rgba(74, 108, 247, 0.25), 0 0 0 1px rgba(255, 255, 255, 0.85), 0 0 0 2px rgba(14, 12, 10, 0.15)"
        }}
      />

      {/* 
        Inner Dot:
        - A dual-colored glowing orb: cyan-to-electric-blue gradient core
        - Triple-layer visibility outlines: cyan core -> white outline -> dark shadow border
          Ensures absolute high contrast on pure white/cream screens and forms.
      */}
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 w-2 h-2 rounded-full pointer-events-none z-[10000] will-change-transform transition-all duration-200 ease-out
          ${isClicked ? "scale-150" : ""}
          ${isHovered && !isClicked ? "scale-[0.4] opacity-80" : ""}
          ${shouldHide ? "opacity-0 scale-0 pointer-events-none" : "opacity-100"}
          bg-gradient-to-tr from-[#00F0FF] to-[#4A6CF7]
        `}
        style={{
          boxShadow: "0 0 8px rgba(0, 240, 255, 0.9), 0 0 0 1px rgba(255, 255, 255, 0.95), 0 0 0 2px rgba(14, 12, 10, 0.2)"
        }}
      />
    </>
  );
}
