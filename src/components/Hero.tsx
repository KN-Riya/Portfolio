import { useState } from 'react';
import { ArrowDown, FileText } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

interface HeroProps {
  onOpenCV: () => void;
}

export function Hero({ onOpenCV }: HeroProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="hero" className="py-12 md:py-20 border-b border-light-outline-variant bg-light-surface">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <p className="font-label text-[14px] leading-[20px] font-semibold tracking-[0.15px] text-light-secondary">
              {PORTFOLIO_DATA.tagline}
            </p>
            <h1 className="font-display text-[32px] leading-[38px] tracking-[-0.25px] md:text-[52px] md:leading-[58px] md:tracking-[-0.5px] font-semibold text-light-on-surface text-balance">
              {PORTFOLIO_DATA.name}
            </h1>
          </div>

          <p className="font-body text-[18px] leading-[28px] text-light-on-surface-variant max-w-prose text-pretty">
            {PORTFOLIO_DATA.heroSummary}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <a
              href="#about"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-light-primary text-light-on-primary font-label text-[14px] leading-[20px] font-semibold tracking-[0.15px] transition-colors duration-150 ease-out hover:bg-light-primary-container whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span>Explore My Portfolio</span>
              <ArrowDown className="w-4 h-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onOpenCV}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-light-surface-container-lowest text-light-primary border border-light-outline-variant font-label text-[14px] leading-[20px] font-semibold tracking-[0.15px] transition-colors duration-150 ease-out hover:bg-light-secondary-container hover:text-light-on-secondary-container hover:border-light-secondary whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <FileText className="w-4 h-4" aria-hidden="true" />
              <span>Download My CV</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div className="w-full max-w-sm bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-4">
            <div className="aspect-square w-full overflow-hidden rounded-lg bg-light-surface-container-low">
              {!imageError ? (
                <img
                  src={PORTFOLIO_DATA.portraitUrl}
                  alt={`Portrait of ${PORTFOLIO_DATA.name}`}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-light-secondary-container/60 to-light-surface-container text-light-primary p-6 text-center">
                  <span className="font-display text-5xl font-semibold tracking-tight">
                    {PORTFOLIO_DATA.initials}
                  </span>
                  <span className="mt-2 font-body text-sm text-light-on-surface-variant">
                    {PORTFOLIO_DATA.name}
                  </span>
                </div>
              )}
            </div>
            <div className="pt-4 flex items-center justify-between gap-2">
              <div>
                <p className="font-title text-[16px] leading-[24px] font-semibold tracking-[0.1px] text-light-on-surface">
                  {PORTFOLIO_DATA.name}
                </p>
                <p className="font-body text-[13px] leading-[20px] tracking-[0.1px] text-light-on-surface-variant">
                  {PORTFOLIO_DATA.degreeShort}
                </p>
              </div>
              <span className="font-mono text-[13px] leading-[18px] font-medium text-light-primary tabular-nums whitespace-nowrap shrink-0">
                {PORTFOLIO_DATA.cgpaBadge}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
