import { COMPANY_NAME } from '../data/socialLinks';

export default function Hero() {
  return (
    <header className="flex flex-col items-center text-center pt-5 pb-4 sm:pt-2 sm:pb-6 lg:pt-2 lg:pb-7">
      <img
        src="/logo.png"
        alt={`${COMPANY_NAME} logo`}
        className="h-11 sm:h-14 lg:h-16 w-auto object-contain select-none"
      />
      <span className="mt-2.5 sm:mt-3.5 inline-flex items-center gap-2 rounded-md px-3 py-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.16em] text-gray-600 ">
        
        Industrial &amp; Commercial Machineries
      </span>
      <h1 className="mt-2.5 sm:mt-3 text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#111113]">
        Explore Us Online
      </h1>
      <p className="mt-1 sm:mt-1.5 text-sm sm:text-base font-medium text-[#475569]">
        Stay connected with {COMPANY_NAME}.
      </p>
    </header>
  );
}
