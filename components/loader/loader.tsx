"use client";

/**
 * Ambient loading animation: concentric gold rings rotating in opposite
 * directions around a glowing brand mark. Rebuilt with inline SVG + Tailwind
 * (no MUI, no keyframes helper) using the app's gold color tokens.
 */
export const Loader = () => {
  return (
    <div className="relative flex h-[21rem] w-[32rem] items-center justify-center">
      {/* Outer soft glow */}
      <div
        className="absolute left-1/2 top-1/2 h-[23rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 animate-pulse rounded-full blur-[32px]"
        style={{
          background:
            "radial-gradient(ellipse at 30% 40%, var(--color-gold-400) 0%, transparent 60%), radial-gradient(ellipse at 70% 60%, var(--color-gold-500) 0%, transparent 60%)",
          opacity: 0.55,
        }}
      />

      {/* Rotating ring — outer (clockwise) */}
      <svg
        viewBox="0 0 320 210"
        className="absolute h-full w-full animate-spin [animation-duration:7s] [transform-origin:center]"
      >
        <defs>
          <linearGradient id="ldrRing1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="transparent" />
            <stop offset="40%" stopColor="var(--color-gold-400)" />
            <stop offset="60%" stopColor="var(--color-gold-300)" />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>
        </defs>
        <ellipse
          cx="160"
          cy="105"
          rx="155"
          ry="100"
          fill="none"
          stroke="url(#ldrRing1)"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeDasharray="110 900"
        />
      </svg>

      {/* Rotating ring — inner (counter-clockwise) */}
      <svg
        viewBox="0 0 280 180"
        className="absolute h-[87%] w-[87%] animate-spin [animation-direction:reverse] [animation-duration:11s] [transform-origin:center]"
      >
        <defs>
          <linearGradient id="ldrRing2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="transparent" />
            <stop offset="50%" stopColor="var(--color-gold-500)" />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>
        </defs>
        <ellipse
          cx="140"
          cy="90"
          rx="135"
          ry="85"
          fill="none"
          stroke="url(#ldrRing2)"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeDasharray="70 800"
        />
      </svg>

      {/* Brand mark placeholder */}
      <span className="relative z-[2] font-serif text-[3.6rem] font-bold tracking-[0.15em] text-gold-500 [filter:drop-shadow(0_0_16px_var(--color-gold-400))]">
        LL
      </span>
    </div>
  );
};
