/**
 * Ilustração técnica do hero (desenho de linhas, em estilo de prancheta).
 *
 * É uma ILUSTRAÇÃO institucional, não uma fotografia de trabalho realizado.
 * Ela só aparece enquanto não houver `public/photos/hero.jpg`; quando a foto
 * real for adicionada, passa a ser exibida no lugar.
 */

const NAVY = "#164b85";
const CYAN = "#20b8c3";

function Crystal({
  x,
  y,
  scale = 1,
  opacity = 0.7,
  color = CYAN,
}: {
  x: number;
  y: number;
  scale?: number;
  opacity?: number;
  color?: string;
}) {
  return (
    <g
      transform={`translate(${x} ${y}) scale(${scale})`}
      stroke={color}
      strokeWidth="1.6"
      strokeLinecap="round"
      opacity={opacity}
    >
      <path d="M0 -9V9M-7.8 -4.5L7.8 4.5M-7.8 4.5L7.8 -4.5" />
    </g>
  );
}

const flowPaths = [
  "M122 228C106 300 64 352 50 470",
  "M176 228C169 312 140 392 128 522",
  "M236 228C233 322 223 402 220 562",
  "M290 228C293 322 305 402 309 562",
  "M344 228C351 312 381 392 392 522",
  "M398 228C414 300 456 352 470 470",
];

export function HeroIllustration() {
  return (
    <svg
      viewBox="0 0 520 650"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
      className="absolute inset-0 h-full w-full"
    >
      <defs>
        <linearGradient id="hero-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fbfcfd" />
          <stop offset="1" stopColor="#e3ebf2" />
        </linearGradient>
        <linearGradient
          id="hero-flow"
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="228"
          x2="0"
          y2="570"
        >
          <stop offset="0" stopColor={CYAN} stopOpacity="1" />
          <stop offset="1" stopColor={CYAN} stopOpacity="0" />
        </linearGradient>
        <pattern
          id="hero-grid"
          width="40"
          height="40"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M40 0H0V40"
            fill="none"
            stroke={NAVY}
            strokeOpacity="0.07"
          />
        </pattern>
        <radialGradient id="hero-fade" cx="0.5" cy="0.4" r="0.7">
          <stop offset="0.35" stopColor="#fff" stopOpacity="1" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <mask id="hero-mask">
          <rect width="520" height="650" fill="url(#hero-fade)" />
        </mask>
      </defs>

      <rect width="520" height="650" fill="url(#hero-bg)" />
      <rect
        width="520"
        height="650"
        fill="url(#hero-grid)"
        mask="url(#hero-mask)"
      />

      {/* Anéis concêntricos: eco do símbolo circular da marca */}
      <g fill="none" stroke={NAVY}>
        <circle cx="260" cy="300" r="78" strokeOpacity="0.12" />
        <circle cx="260" cy="300" r="132" strokeOpacity="0.09" />
        <circle cx="260" cy="300" r="186" strokeOpacity="0.07" />
        <circle cx="260" cy="300" r="240" strokeOpacity="0.05" />
      </g>

      {/* Cotas (linhas de dimensão) */}
      <g
        fill="none"
        stroke={NAVY}
        strokeOpacity="0.45"
        strokeWidth="1.25"
        strokeLinecap="round"
      >
        <path d="M70 80H450M70 72V88M450 72V88" />
        <path d="M70 94V106M450 94V106" strokeDasharray="2 3" />
        <path d="M486 110V236M478 110H494M478 236H494" />
        <path d="M456 110H478M456 236H478" strokeDasharray="2 3" />
      </g>

      {/* Fluxo de ar frio */}
      <g
        fill="none"
        stroke="url(#hero-flow)"
        strokeWidth="2.4"
        strokeLinecap="round"
      >
        {flowPaths.map((d) => (
          <path key={d} d={d} className="airflow" />
        ))}
      </g>

      {/* Cristais de gelo */}
      <Crystal x={96} y={392} scale={1} opacity={0.75} />
      <Crystal x={188} y={478} scale={0.8} opacity={0.6} color={NAVY} />
      <Crystal x={266} y={430} scale={1.25} opacity={0.8} />
      <Crystal x={346} y={506} scale={0.9} opacity={0.65} />
      <Crystal x={424} y={418} scale={1} opacity={0.7} color={NAVY} />
      <Crystal x={150} y={566} scale={0.7} opacity={0.55} />
      <Crystal x={392} y={598} scale={0.8} opacity={0.5} />

      {/* Unidade interna (desenho esquemático) */}
      <g className="drift">
        <rect
          x="72"
          y="112"
          width="376"
          height="124"
          rx="28"
          fill="#ffffff"
          stroke={NAVY}
          strokeWidth="2.5"
        />
        <rect x="86" y="126" width="348" height="52" rx="18" fill="#f1f5f8" />
        <g stroke={NAVY} strokeOpacity="0.2" strokeWidth="3" strokeLinecap="round">
          <path d="M116 142H316M116 154H316M116 166H316" />
        </g>
        <rect x="360" y="140" width="52" height="24" rx="7" fill="#061a33" />
        <circle cx="376" cy="152" r="3.6" fill={CYAN} />
        <rect x="386" y="149" width="18" height="6" rx="3" fill={CYAN} opacity="0.55" />
        <path d="M86 190H434" stroke={NAVY} strokeOpacity="0.16" />
        <rect x="98" y="204" width="324" height="20" rx="10" fill="#0a2a50" />
        <rect x="108" y="210" width="304" height="7" rx="3.5" fill="#7fd8de" opacity="0.75" />
      </g>
    </svg>
  );
}
