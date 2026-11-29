/**
 * Layered light for the hero: radial blue field, diagonal light streaks from
 * the upper left, and two glow rings centred on the athlete. Pure CSS/SVG.
 */
export function HeroBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_30%,rgb(var(--blue-500))_0%,rgb(var(--blue-600))_38%,rgb(var(--blue-800))_78%,rgb(var(--blue-900))_100%)]" />

      {/* Light streaks */}
      <div className="absolute -left-1/4 -top-1/4 h-[150%] w-[90%] -rotate-[28deg] opacity-70">
        {[18, 30, 38, 52, 61].map((left, i) => (
          <span
            key={left}
            className="absolute top-0 h-full bg-gradient-to-b from-white/0 via-white/25 to-white/0 blur-md"
            style={{ left: `${left}%`, width: `${i % 2 ? 2 : 5}rem`, opacity: 0.25 + (i % 3) * 0.12 }}
          />
        ))}
      </div>

      {/* Glow rings around the athlete */}
      <svg
        className="absolute left-1/2 top-[62%] h-[64rem] w-[64rem] -translate-x-1/2 -translate-y-1/2"
        viewBox="0 0 1000 1000"
      >
        <defs>
          <radialGradient id="hero-glow">
            <stop offset="0%" stopColor="rgb(var(--blue-300))" stopOpacity="0.45" />
            <stop offset="60%" stopColor="rgb(var(--blue-500))" stopOpacity="0.1" />
            <stop offset="100%" stopColor="rgb(var(--blue-500))" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="500" cy="500" r="330" fill="url(#hero-glow)" />
        <circle cx="500" cy="500" r="300" fill="none" stroke="white" strokeOpacity="0.16" />
        <circle cx="500" cy="500" r="420" fill="none" stroke="white" strokeOpacity="0.08" />
        <circle cx="500" cy="80" r="4" fill="white" fillOpacity="0.7" />
        <circle cx="200" cy="500" r="3" fill="white" fillOpacity="0.5" />
      </svg>

      {/* Bottom vignette so the cards sit on calmer ground */}
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-blue-900/60 to-transparent" />
    </div>
  );
}
