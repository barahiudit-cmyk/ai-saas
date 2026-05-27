"use client";

import { useEffect, useRef } from "react";

export const LiquidCursor=() =>{

  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {

    const moveCursor = (e: MouseEvent) => {
      if (!cursorRef.current) return;

      cursorRef.current.style.left = `${e.clientX}px`;
      cursorRef.current.style.top = `${e.clientY}px`;
    };

    window.addEventListener("mousemove", moveCursor);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
    };

  }, []);

  return (
    <div className="liquid-cursor" ref={cursorRef}></div>
  );
}