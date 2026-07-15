"use client";

import { useEffect, useRef, useState } from "react";
import { STAGE_WIDTH, STAGE_HEIGHT } from "./hero-assets";

/**
 * The Figma design is authored on a fixed 1440x1024 desktop artboard with
 * absolutely-positioned children. Rather than approximate that layout with
 * a fluid grid (and lose pixel accuracy), we render it at native size and
 * scale the whole stage down to fit any viewport >= the `lg` breakpoint.
 * Below `lg` a purpose-built stacked layout takes over (see Hero.tsx).
 */
export default function ScaledStage({ children }: { children: React.ReactNode }) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    function updateScale() {
      const el = wrapperRef.current;
      if (!el) return;
      const available = el.parentElement?.clientWidth ?? STAGE_WIDTH;
      setScale(Math.min(1, available / STAGE_WIDTH));
    }
    updateScale();
    window.addEventListener("resize", updateScale);
    return () => window.removeEventListener("resize", updateScale);
  }, []);

  return (
    <div style={{ height: STAGE_HEIGHT * scale }} className="relative w-full overflow-hidden">
      <div
        ref={wrapperRef}
        style={{
          width: STAGE_WIDTH,
          height: STAGE_HEIGHT,
          transform: `scale(${scale})`,
          transformOrigin: "top left",
        }}
        className="relative"
      >
        {children}
      </div>
    </div>
  );
}
