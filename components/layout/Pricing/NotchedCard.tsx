"use client";

import React, { useState, useEffect, useRef } from "react";

interface NotchedCardProps {
  fill: string;
  stroke?: string;
  strokeWidth?: number;
  className?: string;
  children: React.ReactNode;
  notchWidthPercent?: number; // e.g. 0.62 for 62%
  glow?: boolean;
}

export const NotchedCard: React.FC<NotchedCardProps> = ({
  fill,
  stroke = "none",
  strokeWidth = 0,
  className = "",
  children,
  notchWidthPercent = 0.65,
  glow = false,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 320, height: 600 });
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    if (!containerRef.current) return;

    const updateSize = () => {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.offsetWidth,
          height: containerRef.current.offsetHeight,
        });
      }
    };

    // Initial measure
    updateSize();

    // Use ResizeObserver for responsive resizing
    const observer = new ResizeObserver(() => {
      updateSize();
    });
    observer.observe(containerRef.current);

    // Add load and resize window listeners to guarantee correct size
    window.addEventListener("resize", updateSize);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateSize);
    };
  }, []);

  const W = dimensions.width;
  const H = dimensions.height;
  const D = 28; // Notch depth
  const R = 20; // Corner radius
  const T_w = Math.max(W * notchWidthPercent, 2 * R); // Left tab width

  // Constructing the SVG path based on the measurements
  const pathData = isMounted
    ? `M 0,${R} 
       A ${R},${R} 0 0,1 ${R},0 
       L ${T_w - R},0 
       A ${R},${R} 0 0,1 ${T_w},${R} 
       L ${T_w},${D - R} 
       A ${R},${R} 0 0,0 ${T_w + R},${D} 
       L ${W - R},${D} 
       A ${R},${R} 0 0,1 ${W},${D + R} 
       L ${W},${H - R} 
       A ${R},${R} 0 0,1 ${W - R},${H} 
       L ${R},${H} 
       A ${R},${R} 0 0,1 0,${H - R} 
       Z`
    : ""; // fallback for SSR

  return (
    <div
      ref={containerRef}
      className={`relative ${className}`}
      style={{
        filter: glow ? "drop-shadow(0 0 20px rgba(223, 254, 0, 0.15))" : "none",
      }}
    >
      {isMounted && (
        <svg
          className="absolute inset-0 -z-10 pointer-events-none"
          width="100%"
          height="100%"
          style={{ overflow: "visible" }}
        >
          {glow && (
            <defs>
              <filter id="glow-filter" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="6" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>
          )}
          <path
            d={pathData}
            fill={fill}
            stroke={stroke}
            strokeWidth={strokeWidth}
            strokeLinejoin="round"
            style={glow ? { filter: "url(#glow-filter)" } : {}}
          />
        </svg>
      )}

      {/* Fallback layout for SSR */}
      {!isMounted && (
        <div
          className="absolute inset-0 -z-10 rounded-3xl"
          style={{
            backgroundColor: fill,
            border: stroke !== "none" ? `${strokeWidth}px solid ${stroke}` : "none",
          }}
        />
      )}

      {/* Children containers receive padded content */}
      <div className="relative z-10 w-full h-full flex flex-col">
        {children}
      </div>
    </div>
  );
};
