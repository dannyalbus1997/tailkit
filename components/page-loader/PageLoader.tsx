"use client";

/**
 * Full-screen page loader overlay: a glowing brand mark inside counter-rotating
 * gold rings, with a shimmering "Loading" caption. Tailwind + inline SVG port
 * of the original MUI/emotion version.
 */
const PageLoader = () => {
  return (
    <div className="pointer-events-none fixed inset-0 z-[1000] flex flex-col items-center justify-center overflow-hidden">
      {/* Background glow blobs */}
      <div
        className="absolute left-1/2 top-1/2 h-[26rem] w-[32rem] -translate-x-1/2 -translate-y-1/2 animate-pulse rounded-full"
        style={{
          background:
            "radial-gradient(circle at 25% 35%, var(--color-gold-700) 0%, var(--color-gold-900) 50%, transparent 70%)",
          opacity: 0.45,
        }}
      />
      <div
        className="absolute left-1/2 top-1/2 h-[24rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 animate-pulse rounded-full [animation-delay:1.5s]"
        style={{
          background:
            "radial-gradient(circle at 75% 65%, var(--color-gold-800) 0%, var(--color-gold-700) 50%, transparent 70%)",
          opacity: 0.45,
        }}
      />

      <div className="relative flex h-[20rem] w-[26rem] items-center justify-center">
        {/* Brand mark placeholder */}
        <span className="relative z-[2] font-serif text-[4rem] font-bold tracking-[0.15em] text-gold-700 [filter:drop-shadow(0_0_18px_var(--color-gold-800))]">
          LL
        </span>

        {/* Rotating ring 1 — gold */}
        <svg
          viewBox="0 0 280 220"
          className="pointer-events-none absolute h-[108%] w-[108%] animate-spin [animation-duration:8s]"
        >
          <defs>
            <linearGradient id="pageRingGrad1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="transparent" />
              <stop offset="50%" stopColor="var(--color-gold-700)" />
              <stop offset="100%" stopColor="transparent" />
            </linearGradient>
          </defs>
          <ellipse
            cx="140"
            cy="110"
            rx="136"
            ry="107"
            fill="none"
            stroke="url(#pageRingGrad1)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="120 700"
          />
        </svg>

        {/* Rotating ring 2 — reverse */}
        <svg
          viewBox="0 0 300 240"
          className="pointer-events-none absolute h-[118%] w-[118%] animate-spin [animation-direction:reverse] [animation-duration:12s]"
        >
          <defs>
            <linearGradient id="pageRingGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="transparent" />
              <stop offset="50%" stopColor="var(--color-gold-800)" />
              <stop offset="100%" stopColor="transparent" />
            </linearGradient>
          </defs>
          <ellipse
            cx="150"
            cy="120"
            rx="146"
            ry="116"
            fill="none"
            stroke="url(#pageRingGrad2)"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeDasharray="90 800"
          />
        </svg>
      </div>

      {/* Loading caption */}
      <div className="mt-[2rem]">
        <span className="animate-pulse text-[1.1rem] uppercase tracking-[0.6rem] text-gold-700">
          Loading
        </span>
      </div>
    </div>
  );
};

export default PageLoader;
