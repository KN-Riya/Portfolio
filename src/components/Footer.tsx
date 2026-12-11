import { PORTFOLIO_DATA } from '../data/portfolioData';

interface FooterProps {
  onOpenCV: () => void;
}

export function Footer({ onOpenCV }: FooterProps) {
  return (
    <footer className="bg-light-tertiary text-light-on-tertiary py-8 border-t border-light-tertiary-container">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-body text-[13px] leading-[20px] tracking-[0.1px] text-light-on-tertiary-container">
          © 2026 {PORTFOLIO_DATA.name}. All rights reserved.
        </p>
        <div className="flex items-center gap-6">
          <a
            href="#hero"
            className="font-label text-[12px] leading-[16px] font-semibold tracking-[0.25px] text-light-on-tertiary hover:text-light-on-tertiary-container transition-colors duration-150 ease-out whitespace-nowrap shrink-0"
          >
            Back to Top
          </a>
          <button
            type="button"
            onClick={onOpenCV}
            className="font-label text-[12px] leading-[16px] font-semibold tracking-[0.25px] text-light-on-tertiary hover:text-light-on-tertiary-container transition-colors duration-150 ease-out whitespace-nowrap shrink-0 cursor-pointer"
          >
            View CV
          </button>
        </div>
      </div>
    </footer>
  );
}
