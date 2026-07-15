// components/DecorativeLayer.tsx
"use client";

import {
  GLOW_LAYER,
  STAR_LAYER,
  PORTRAIT_RINGS,
  type DecorAsset,
} from "./hero-assets";
import SparkleStar from "./SparkleStar";

/**
 * Renders the decorative ellipses, swirl vectors and twinkling stars that
 * surround the hero copy. Purely ornamental.
 * * THOROUGH FIX: Removed Next.js <Image> references to expired Figma MCP URLs.
 * All ambient washes now use beautiful, high-performance pure CSS radial gradients
 * matching the brand color palette (#3b56ba and #1b2754).
 */
function GlowItem({ asset }: { asset: DecorAsset }) {
  return (
    <div
      className="pointer-events-none absolute select-none animate-glowPulse"
      style={{
        left: asset.x,
        top: asset.y,
        width: asset.w,
        height: asset.h,
        animationDelay: `${asset.delay ?? 0}s`,
      }}
      aria-hidden="true"
    >
      <div
        className="h-full w-full rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(59, 86, 186, 0.14) 0%, rgba(27, 39, 84, 0.04) 55%, transparent 80%)",
          filter: "blur(44px)",
        }}
      />
    </div>
  );
}

function StarItem({ asset }: { asset: DecorAsset }) {
  return (
    <div
      className="pointer-events-none absolute select-none animate-float"
      style={{
        left: asset.x,
        top: asset.y,
        width: asset.w,
        height: asset.h,
        animationDelay: `${asset.delay ?? 0}s`,
      }}
      aria-hidden="true"
    >
      <SparkleStar className="h-full w-full" />
    </div>
  );
}

function RingPair() {
  const { centerX, centerY, outer, inner } = PORTRAIT_RINGS;
  return (
    <>
      <div
        className="pointer-events-none absolute select-none rounded-full"
        aria-hidden="true"
        style={{
          left: centerX - outer.diameter / 2,
          top: centerY - outer.diameter / 2,
          width: outer.diameter,
          height: outer.diameter,
          border: `1.5px solid ${outer.color}`,
        }}
      />
      <div
        className="pointer-events-none absolute select-none rounded-full"
        aria-hidden="true"
        style={{
          left: centerX - inner.diameter / 2,
          top: centerY - inner.diameter / 2,
          width: inner.diameter,
          height: inner.diameter,
          border: `1.5px solid ${inner.color}`,
        }}
      />
    </>
  );
}

export default function DecorativeLayer() {
  return (
    <>
      {GLOW_LAYER.map((asset) => (
        <GlowItem key={asset.id} asset={asset} />
      ))}
      <RingPair />
      {STAR_LAYER.map((asset) => (
        <StarItem key={asset.id} asset={asset} />
      ))}
    </>
  );
}
