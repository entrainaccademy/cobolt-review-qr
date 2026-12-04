import Hero from './components/Hero';
import SocialCard from './components/SocialCard';
import { socialLinks } from './data/socialLinks';

export default function App() {
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#EAECEF] flex flex-col justify-start sm:justify-center">
      {/* Top 4px brand crimson-to-charcoal accent bar */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-20 h-[4px] bg-gradient-to-r from-[#FF1F4B] via-[#E01842] to-[#141416]"
      />

      {/* Luminous studio backdrop with brushed steel contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            'radial-gradient(85% 55% at 50% 8%, #FFFFFF 0%, rgba(255,255,255,0.85) 45%, rgba(234,236,239,0.2) 100%), radial-gradient(50% 45% at 88% 12%, rgba(255,31,75,0.08) 0%, transparent 70%), radial-gradient(55% 50% at 12% 92%, rgba(16,15,15,0.05) 0%, transparent 70%), linear-gradient(180deg, #F8F9FB 0%, #ECEEF2 52%, #E3E6EC 100%)',
        }}
      />

      {/* Subtle large architectural framing grid */}
      <svg
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 h-full w-full"
      >
        <defs>
          <pattern
            id="cobolt-frame-grid"
            width="64"
            height="64"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 64 0 L 0 0 0 64"
              fill="none"
              stroke="#100F0F"
              strokeOpacity="0.04"
              strokeWidth="1"
            />
          </pattern>
          <radialGradient id="cobolt-grid-vignette" cx="50%" cy="35%" r="72%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.2" />
            <stop offset="60%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>
          <mask id="cobolt-grid-mask">
            <rect width="100%" height="100%" fill="url(#cobolt-grid-vignette)" />
          </mask>
        </defs>
        <rect
          width="100%"
          height="100%"
          fill="url(#cobolt-frame-grid)"
          mask="url(#cobolt-grid-mask)"
        />
      </svg>

      {/* Main single-viewport centered container */}
      <main className="relative z-10 mx-auto w-full max-w-6xl px-4 pt-3 pb-4 sm:px-6 sm:pt-2 sm:pb-12 lg:px-8 lg:pb-16">
        <Hero />

        <section
          aria-label="Official Links"
          className="mx-auto flex w-full max-w-[400px] flex-col items-center gap-4 min-[481px]:max-w-[800px] min-[481px]:flex-row min-[481px]:flex-wrap min-[481px]:items-stretch min-[481px]:justify-center min-[1025px]:grid min-[1025px]:max-w-6xl min-[1025px]:grid-cols-3 min-[1025px]:gap-6"
        >
          {socialLinks.map((item) => (
            <SocialCard key={item.id} {...item} />
          ))}
        </section>
      </main>
    </div>
  );
}
