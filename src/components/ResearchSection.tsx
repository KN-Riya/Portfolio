import { useState } from 'react';
import { Check, Copy, FlaskConical } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export function ResearchSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyCitation = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_DATA.research.citation);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="research" className="py-16 bg-light-surface border-b border-light-outline-variant">
      <div className="max-w-6xl mx-auto px-6 flex flex-col gap-8">
        <div className="flex flex-col gap-1">
          <h2 className="font-headline text-[28px] leading-[34px] tracking-[-0.2px] md:text-[36px] md:leading-[42px] md:tracking-[-0.25px] font-semibold text-light-on-surface">
            Research &amp; Publications
          </h2>
          <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant">
            Academic contribution in machine learning and IoT security.
          </p>
        </div>

        <article className="bg-light-tertiary text-light-on-tertiary rounded-lg p-8 md:p-10 flex flex-col gap-6">
          <header className="flex flex-col gap-2">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="inline-flex items-center gap-2 font-label text-[13px] leading-[18px] font-semibold text-light-on-tertiary-container">
                <FlaskConical className="w-4 h-4 text-light-on-tertiary" aria-hidden="true" />
                <span>{PORTFOLIO_DATA.research.category}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{PORTFOLIO_DATA.research.year}</span>
              </div>

              <button
                type="button"
                onClick={handleCopyCitation}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-light-tertiary-container text-light-on-tertiary font-label text-[12px] leading-[16px] font-semibold tracking-[0.25px] transition-colors duration-150 ease-out hover:bg-light-on-tertiary-container/25 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-on-tertiary"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Citation Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy Citation</span>
                  </>
                )}
              </button>
            </div>

            <h3 className="font-headline text-[28px] leading-[34px] tracking-[-0.2px] md:text-[36px] md:leading-[42px] md:tracking-[-0.25px] font-semibold text-light-on-tertiary text-balance mt-1">
              {PORTFOLIO_DATA.research.title}
            </h3>
          </header>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-light-tertiary-container">
            <div className="flex flex-col gap-1">
              <span className="font-label text-[12px] leading-[16px] font-semibold tracking-[0.25px] text-light-on-tertiary-container">
                Published In
              </span>
              <p className="font-title text-[18px] leading-[26px] font-semibold text-light-on-tertiary">
                {PORTFOLIO_DATA.research.venue}
              </p>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-label text-[12px] leading-[16px] font-semibold tracking-[0.25px] text-light-on-tertiary-container">
                Publication Year
              </span>
              <p className="font-mono text-[18px] leading-[26px] font-semibold text-light-on-tertiary tabular-nums">
                {PORTFOLIO_DATA.research.year}
              </p>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
