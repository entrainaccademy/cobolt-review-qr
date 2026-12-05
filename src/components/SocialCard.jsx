import { ArrowRight } from 'lucide-react';

const OUTER_CHAMFER =
  'polygon(14px 0, 100% 0, 100% calc(100% - 14px), calc(100% - 14px) 100%, 0 100%, 0 14px)';
const INNER_CHAMFER =
  'polygon(13.5px 0, 100% 0, 100% calc(100% - 13.5px), calc(100% - 13.5px) 100%, 0 100%, 0 13.5px)';

export default function SocialCard({
  tag,
  title,
  description,
  ctaLabel,
  url,
  icon: Icon,
  cardClasses,
  iconBoxClasses,
  dotClasses,
  arrowCapClasses,
}) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${title} — ${ctaLabel}`}
      className="group relative block p-[1px] transition-all duration-200 ease-out cursor-pointer hover:-translate-y-1 drop-shadow-[0_8px_18px_rgba(15,23,42,0.08)] hover:drop-shadow-[0_18px_28px_rgba(15,23,42,0.14)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF1F4B] w-full min-[481px]:w-[calc(50%-0.5rem)] sm:w-[calc(50%-0.625rem)] min-[481px]:max-w-[380px] min-[1025px]:w-full min-[1025px]:max-w-none"
    >
      {/* 1px chamfered metallic border shell */}
      <div
        style={{ clipPath: OUTER_CHAMFER }}
        className={`h-full w-full p-[1px] transition-colors duration-200 ${cardClasses}`}
      >
        {/* Inner brushed-white chamfered plate */}
        <div
          style={{ clipPath: INNER_CHAMFER }}
          className="flex h-full w-full flex-col justify-between bg-gradient-to-b from-white to-[#F8FAFC] p-3 sm:p-4.5"
        >
          <div>
            {/* Header row: metallic icon housing + title + LED status tag */}
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <div
                  className={`flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-lg border transition-transform duration-200 ease-out group-hover:scale-105 ${iconBoxClasses}`}
                >
                  <Icon className="h-4 w-4 sm:h-4.5 sm:w-4.5" strokeWidth={2} />
                </div>
                <h2 className="text-[15px] sm:text-[17px] font-bold tracking-tight text-[#1E293B] truncate">
                  {title}
                </h2>
              </div>

              <span className="hidden sm:inline-flex shrink-0 items-center gap-1.5 rounded-md bg-[#F1F5F9] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#475569]">
                <span className={`h-1.5 w-1.5 rounded-full ${dotClasses}`} />
                {tag}
              </span>
            </div>

            {/* Concise description */}
            <p className="mt-1.5 sm:mt-2 text-[11px] leading-snug sm:text-[13px] sm:leading-snug text-[#52525B]">
              {description}
            </p>
          </div>

          {/* Light brushed-steel split-trigger CTA button */}
          <div className="mt-2 sm:mt-3">
            <span className="inline-flex items-stretch overflow-hidden rounded-lg border border-[#DCE2EC] shadow-2xs transition-colors duration-200 group-hover:border-[#FF1F4B]/60">
              <span className="flex items-center bg-[#F4F6FA] px-3 py-1 sm:px-3.5 sm:py-1.5 text-xs sm:text-[13px] font-semibold text-[#334155] transition-colors duration-200 group-hover:bg-[#FFF5F7] group-hover:text-[#1E293B]">
                {ctaLabel}
              </span>
              <span
                className={`flex items-center justify-center px-2.5 py-1 sm:py-1.5 transition-colors duration-200 ${arrowCapClasses}`}
              >
                <ArrowRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5 transition-transform duration-200 ease-out group-hover:translate-x-0.5"
                />
              </span>
            </span>
          </div>
        </div>
      </div>
    </a>
  );
}
