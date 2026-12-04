import { ArrowRight } from 'lucide-react';

export default function SocialCard({
  title,
  description,
  ctaLabel,
  url,
  icon: Icon,
  cardClasses,
  accentBarClasses,
  iconBoxClasses,
  watermarkClasses,
}) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${title} — ${ctaLabel}`}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border p-3.5 sm:p-5 lg:p-6 shadow-[0_4px_18px_-4px_rgba(16,15,15,0.07),0_1px_3px_rgba(16,15,15,0.04)] transition-all duration-200 ease-out cursor-pointer hover:-translate-y-1 hover:shadow-[0_18px_36px_-10px_rgba(16,15,15,0.14),0_4px_12px_-2px_rgba(255,31,75,0.08)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF1F4B] w-full min-[481px]:w-[calc(50%-0.5rem)] min-[481px]:max-w-[380px] min-[1025px]:w-full min-[1025px]:max-w-none ${cardClasses}`}
    >
      {/* Top subtle card signature accent */}
      <div
        aria-hidden="true"
        className={`absolute inset-x-0 top-0 h-[3px] transition-opacity duration-200 opacity-85 group-hover:opacity-100 ${accentBarClasses}`}
      />

      {/* Subtle faded corner watermark */}
      <Icon
        aria-hidden="true"
        strokeWidth={1.35}
        className={`pointer-events-none absolute -bottom-3 -right-3 h-20 w-20 sm:h-24 sm:w-24 opacity-55 transition-transform duration-200 ease-out group-hover:scale-105 ${watermarkClasses}`}
      />

      <div className="relative z-10 pt-0.5">
        {/* Top row: icon container + bold title */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <div
            className={`flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 ease-out group-hover:scale-105 ${iconBoxClasses}`}
          >
            <Icon className="h-4.5 w-4.5 sm:h-5 sm:w-5" strokeWidth={2} />
          </div>
          <h2 className="text-base sm:text-lg font-bold tracking-tight text-[#111113]">
            {title}
          </h2>
        </div>

        {/* Short readable description */}
        <p className="mt-2 sm:mt-2.5 text-xs leading-snug sm:text-sm sm:leading-relaxed text-[#52525B]">
          {description}
        </p>
      </div>

      {/* CTA Pill */}
      <div className="relative z-10 mt-2.5 sm:mt-4 lg:mt-5">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EBECEF] px-4 py-1.5 sm:px-4.5 sm:py-2 text-xs sm:text-sm font-semibold text-[#1E3A5F] transition-colors duration-200 group-hover:bg-[#E2E4E9] group-hover:text-[#0F2942]">
          {ctaLabel}
          <ArrowRight
            aria-hidden="true"
            className="h-3.5 w-3.5 sm:h-4 sm:w-4 transition-transform duration-200 ease-out group-hover:translate-x-1"
          />
        </span>
      </div>
    </a>
  );
}
