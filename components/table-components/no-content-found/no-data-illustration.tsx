interface INoDataIllustrationProps {
  title?: string;
}

/**
 * Self-contained "No Data Found" illustration. Colors derive from
 * `currentColor` (drive it with a `text-*` utility) at varying opacities, so it
 * adapts to light/dark automatically.
 */
export function NoDataIllustration({
  title = "No Data Found",
}: INoDataIllustrationProps) {
  return (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 500 350"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={title}
      className="block h-full w-full text-gold-600"
      style={{ display: "block" }}
    >
      {/* Soft backdrop halo */}
      <ellipse cx="250" cy="200" rx="150" ry="150" fill="currentColor" opacity="0.06" />
      <ellipse cx="250" cy="200" rx="112" ry="112" fill="currentColor" opacity="0.1" />

      {/* Decorative scatter dots */}
      <circle cx="92" cy="110" r="5" fill="currentColor" opacity="0.5" />
      <circle cx="410" cy="86" r="6" fill="currentColor" opacity="0.3" />
      <circle cx="424" cy="240" r="4" fill="currentColor" opacity="0.5" />
      <circle cx="78" cy="262" r="4" fill="currentColor" opacity="0.3" />

      {/* Empty document card */}
      <rect x="176" y="102" width="148" height="188" rx="14" fill="currentColor" opacity="0.05" stroke="currentColor" strokeWidth="3" />
      <rect x="200" y="136" width="100" height="10" rx="5" fill="currentColor" opacity="0.4" />
      <rect x="200" y="160" width="76" height="8" rx="4" fill="currentColor" opacity="0.2" />
      <rect x="200" y="180" width="90" height="8" rx="4" fill="currentColor" opacity="0.2" />
      <rect x="200" y="200" width="60" height="8" rx="4" fill="currentColor" opacity="0.2" />

      {/* Magnifying glass */}
      <circle cx="286" cy="242" r="52" fill="currentColor" opacity="0.06" stroke="currentColor" strokeWidth="8" />
      <circle cx="286" cy="242" r="40" fill="currentColor" opacity="0.1" />
      <line x1="324" y1="280" x2="358" y2="314" stroke="currentColor" strokeWidth="14" strokeLinecap="round" />
      {/* Empty-state face inside lens */}
      <circle cx="270" cy="234" r="4" fill="currentColor" />
      <circle cx="302" cy="234" r="4" fill="currentColor" />
      <path d="M272 260 q14 -12 28 0" stroke="currentColor" strokeWidth="4" strokeLinecap="round" fill="none" />
    </svg>
  );
}
