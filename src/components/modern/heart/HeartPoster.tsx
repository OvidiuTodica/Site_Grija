/** Static heart shown before the 3D loads, under reduced motion, and without WebGL. */
export function HeartPoster({ hidden = false }: { hidden?: boolean }) {
  return (
    <svg
      data-test="heart-poster"
      viewBox="0 0 400 400"
      role="img"
      aria-label="Inimă cu linie de puls"
      className="absolute inset-0 size-full transition-opacity duration-700"
      style={{ opacity: hidden ? 0 : 1 }}
    >
      <defs>
        <radialGradient id="hp-fill" cx="38%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="45%" stopColor="#e3eff1" />
          <stop offset="100%" stopColor="#9fc6cc" />
        </radialGradient>
        <radialGradient id="hp-shadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#1f3038" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#1f3038" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="200" cy="355" rx="120" ry="18" fill="url(#hp-shadow)" />
      <path
        d="M200 330 C120 270 60 220 60 150 C60 100 98 66 142 66 C170 66 190 82 200 102 C210 82 230 66 258 66 C302 66 340 100 340 150 C340 220 280 270 200 330 Z"
        fill="url(#hp-fill)"
      />
      <path
        d="M92 178 H158 l12 -30 l16 64 l16 -88 l14 54 H308"
        fill="none"
        stroke="#0d7480"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
