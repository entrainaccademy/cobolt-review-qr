import Hero from './components/Hero';
import SocialCard from './components/SocialCard';
import { socialLinks } from './data/socialLinks';

function buildGearPath(cx, cy, teeth, outerR, innerR, offsetDeg = 0) {
  const step = (Math.PI * 2) / teeth;
  const offset = (offsetDeg * Math.PI) / 180;
  const pts = [];

  for (let i = 0; i < teeth; i++) {
    const a0 = offset + i * step;
    const a1 = a0 + step * 0.22;
    const a2 = a0 + step * 0.34;
    const a3 = a0 + step * 0.66;
    const a4 = a0 + step * 0.78;
    pts.push(
      [cx + innerR * Math.cos(a0), cy + innerR * Math.sin(a0)],
      [cx + innerR * Math.cos(a1), cy + innerR * Math.sin(a1)],
      [cx + outerR * Math.cos(a2), cy + outerR * Math.sin(a2)],
      [cx + outerR * Math.cos(a3), cy + outerR * Math.sin(a3)],
      [cx + innerR * Math.cos(a4), cy + innerR * Math.sin(a4)]
    );
  }

  return (
    pts
      .map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`)
      .join(' ') + ' Z'
  );
}

const GEAR_A = buildGearPath(125, 146, 14, 58, 47, 0);
const GEAR_B = buildGearPath(1315, 146, 14, 58, 47, 12);

export default function App() {
  return (
    <div className="relative min-h-dvh w-full overflow-x-hidden bg-[#F1F3F6] flex flex-col justify-between">
      {/* Top 4px Cobolt light crimson-to-steel accent bar */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-30 h-[4px] bg-gradient-to-r from-[#FF1F4B]/80 via-[#F48FA5] to-[#CBD5E1]"
      />

      {/* Brushed stainless-steel studio backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            'radial-gradient(75% 50% at 50% 8%, #FFFFFF 0%, rgba(255,255,255,0.88) 46%, transparent 100%), linear-gradient(180deg, #FFFFFF 0%, #F2F4F8 55%, #E6EAF0 100%)',
        }}
      />

      {/* Fine precision CAD blueprint grid */}
      <svg
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 h-full w-full"
      >
        <defs>
          <pattern
            id="cobolt-cad-grid"
            width="44"
            height="44"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 44 0 L 0 0 0 44"
              fill="none"
              stroke="#64748B"
              strokeOpacity="0.08"
              strokeWidth="1"
            />
          </pattern>
          <radialGradient id="cad-fade" cx="50%" cy="35%" r="72%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.3" />
            <stop offset="65%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.2" />
          </radialGradient>
          <mask id="cad-mask">
            <rect width="100%" height="100%" fill="url(#cad-fade)" />
          </mask>
        </defs>
        <rect
          width="100%"
          height="100%"
          fill="url(#cobolt-cad-grid)"
          mask="url(#cad-mask)"
        />
      </svg>

      {/* Main single-viewport container */}
      <main className="relative z-10 mx-auto flex flex-1 w-full max-w-6xl flex-col justify-center px-4 pt-2 pb-2 sm:px-6 sm:pt-4 sm:pb-4 lg:px-8">
        <Hero />

        <section
          aria-label="Official Links"
          className="mx-auto flex w-full max-w-[400px] flex-col items-center gap-2.5 sm:gap-5 min-[481px]:max-w-[800px] min-[481px]:flex-row min-[481px]:flex-wrap min-[481px]:items-stretch min-[481px]:justify-center min-[1025px]:grid min-[1025px]:max-w-6xl min-[1025px]:grid-cols-3 min-[1025px]:gap-7"
        >
          {socialLinks.map((item) => (
            <SocialCard key={item.id} {...item} />
          ))}
        </section>
      </main>

      {/* Industrial Fabrication & Commercial Machinery Lineup Footer */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative z-0 w-full shrink-0 overflow-hidden"
      >
        <svg
          viewBox="0 0 1440 200"
          preserveAspectRatio="xMidYMax slice"
          className="block h-22 w-full sm:h-34 lg:h-40"
        >
          {/* Left precision gear */}
          <g>
            <path
              d={GEAR_A}
              fill="#DCE2EC"
              stroke="#64748B"
              strokeOpacity="0.45"
              strokeWidth="1.5"
            />
            <circle cx="125" cy="146" r="24" fill="#F1F3F6" stroke="#64748B" strokeOpacity="0.45" strokeWidth="1.5" />
            <circle cx="125" cy="146" r="9" fill="#FF1F4B" fillOpacity="0.55" />
          </g>

          {/* Left-center: Commercial Stainless Exhaust Hood & Twin Deck Oven */}
          <g stroke="#475569" strokeOpacity="0.48" strokeWidth="1.5">
            {/* Exhaust duct & trapezoidal hood */}
            <rect x="278" y="80" width="38" height="24" fill="#E2E8F0" />
            <polygon points="245,124 268,104 326,104 349,124" fill="#CBD5E1" />
            {/* Twin deck commercial oven body */}
            <rect x="242" y="132" width="110" height="58" rx="4" fill="#DCE2EC" />
            <rect x="252" y="141" width="66" height="16" rx="2" fill="#FFFFFF" />
            <rect x="252" y="164" width="66" height="16" rx="2" fill="#FFFFFF" />
            <circle cx="334" cy="147" r="4" fill="#FF1F4B" fillOpacity="0.7" stroke="none" />
            <circle cx="334" cy="170" r="4" fill="#141416" fillOpacity="0.45" stroke="none" />
          </g>

          {/* Center-left: Industrial Spiral Dough Mixer */}
          <g stroke="#475569" strokeOpacity="0.48" strokeWidth="1.5">
            <rect x="435" y="166" width="84" height="24" rx="3" fill="#CBD5E1" />
            <rect x="442" y="114" width="32" height="52" rx="4" fill="#DCE2EC" />
            <path d="M442,114 H514 V134 H474 Z" fill="#CBD5E1" />
            {/* Stainless mixing bowl */}
            <path d="M478,142 H516 L511,166 H483 Z" fill="#FFFFFF" />
            <circle cx="458" cy="126" r="4" fill="#FF1F4B" fillOpacity="0.65" stroke="none" />
          </g>

          {/* Center: Stainless Fabrication Table & Overhead Gantry */}
          <g stroke="#475569" strokeOpacity="0.45" strokeWidth="1.5">
            <rect x="590" y="142" width="160" height="10" rx="2" fill="#CBD5E1" />
            <rect x="602" y="172" width="136" height="6" rx="1" fill="#DCE2EC" />
            <line x1="604" y1="152" x2="604" y2="190" strokeWidth="3" />
            <line x1="736" y1="152" x2="736" y2="190" strokeWidth="3" />
            {/* Display warmer case on prep table */}
            <rect x="625" y="112" width="90" height="30" rx="3" fill="#FFFFFF" />
            <line x1="635" y1="127" x2="705" y2="127" strokeWidth="1.2" />
          </g>

          {/* Center-right: Commercial Double Fryer & Control Press */}
          <g stroke="#475569" strokeOpacity="0.48" strokeWidth="1.5">
            <rect x="820" y="136" width="96" height="54" rx="4" fill="#DCE2EC" />
            <rect x="832" y="146" width="32" height="24" rx="2" fill="#FFFFFF" />
            <rect x="872" y="146" width="32" height="24" rx="2" fill="#FFFFFF" />
            <rect x="836" y="124" width="24" height="12" rx="2" fill="#CBD5E1" />
            <rect x="876" y="124" width="24" height="12" rx="2" fill="#CBD5E1" />
            <circle cx="848" cy="180" r="3.5" fill="#FF1F4B" fillOpacity="0.7" stroke="none" />
            <circle cx="888" cy="180" r="3.5" fill="#FF1F4B" fillOpacity="0.7" stroke="none" />
          </g>

          {/* Right-center: Industrial CNC / Steel Processing Unit */}
          <g stroke="#475569" strokeOpacity="0.48" strokeWidth="1.5">
            <rect x="985" y="118" width="142" height="72" rx="5" fill="#DCE2EC" />
            <rect x="998" y="132" width="70" height="40" rx="3" fill="#FFFFFF" />
            <line x1="1012" y1="152" x2="1054" y2="152" stroke="#FF1F4B" strokeOpacity="0.45" strokeWidth="2" />
            <rect x="1082" y="134" width="32" height="20" rx="2" fill="#CBD5E1" />
            <circle cx="1090" cy="166" r="4" fill="#FF1F4B" fillOpacity="0.7" stroke="none" />
            <circle cx="1104" cy="166" r="4" fill="#64748B" fillOpacity="0.45" stroke="none" />
          </g>

          {/* Right precision gear */}
          <g>
            <path
              d={GEAR_B}
              fill="#DCE2EC"
              stroke="#64748B"
              strokeOpacity="0.45"
              strokeWidth="1.5"
            />
            <circle cx="1315" cy="146" r="24" fill="#F1F3F6" stroke="#64748B" strokeOpacity="0.45" strokeWidth="1.5" />
            <polygon
              points="1315,134 1325,140 1325,152 1315,158 1305,152 1305,140"
              fill="#FF1F4B"
              fillOpacity="0.55"
            />
          </g>

          {/* Ground datum light brushed-steel rail */}
          <rect x="0" y="192" width="1440" height="8" fill="#CBD5E1" fillOpacity="0.85" />
          <rect x="0" y="190" width="1440" height="2" fill="#FF1F4B" fillOpacity="0.45" />
        </svg>
      </div>
    </div>
  );
}
