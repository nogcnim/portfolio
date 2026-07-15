/**
 * A 4-point "sparkle" star drawn as inline SVG, matching the look of the
 * Figma "star/filled/wide" and "star/filled/smoothinnercorner" components.
 * Rendered as real vector markup instead of an <img> pointing at Figma's
 * temporary asset CDN, so it can never show up as a broken image.
 */
export default function SparkleStar({
  className = "",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      aria-hidden="true"
      style={{
        filter: "drop-shadow(0 0 10px rgba(255,255,255,0.9))",
      }}
    >
      <defs>
        <linearGradient id="sparkle-fill">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#ffffff" />
        </linearGradient>
      </defs>
      <path
        d="M50 0 C54 34 66 46 100 50 C66 54 54 66 50 100 C46 66 34 54 0 50 C34 46 46 34 50 0 Z"
        fill="url(#sparkle-fill)"
      />
    </svg>
  );
}
