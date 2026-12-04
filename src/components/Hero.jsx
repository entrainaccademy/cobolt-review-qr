import { COMPANY_NAME } from '../data/socialLinks';

export default function Hero() {
  return (
    <header className="flex flex-col items-center text-center pt-5 pb-4 sm:pt-2 sm:pb-6 lg:pt-2 lg:pb-8">
      <div className="inline-flex items-center justify-center rounded-2xl bg-white/90 px-4 py-2 shadow-[0_2px_12px_-3px_rgba(16,15,15,0.08)] ring-1 ring-black/[0.05]">
        <img
          src="/logo.png"
          alt={`${COMPANY_NAME} logo`}
          className="h-10 sm:h-13 lg:h-15 w-auto object-contain select-none"
        />
      </div>
      <h1 className="mt-3 sm:mt-4 text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#111113]">
        Explore Us Online
      </h1>
      <p className="mt-1 sm:mt-2 text-sm sm:text-base font-medium text-[#52525B]">
        Stay connected with {COMPANY_NAME}.
      </p>
      <div
        aria-hidden="true"
        className="mt-2.5 sm:mt-3 h-[3px] w-12 rounded-full bg-gradient-to-r from-[#FF1F4B] to-[#141416]"
      />
    </header>
  );
}
