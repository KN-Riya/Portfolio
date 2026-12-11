import { PORTFOLIO_DATA } from '../data/portfolioData';

export function AboutSection() {
  return (
    <section
      id="about"
      className="py-16 bg-light-surface-container-low border-b border-light-outline-variant"
    >
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-4">
          <h2 className="font-headline text-[28px] leading-[34px] tracking-[-0.2px] md:text-[36px] md:leading-[42px] md:tracking-[-0.25px] font-semibold text-light-on-surface">
            About Me
          </h2>
          <p className="font-body text-[13px] leading-[20px] tracking-[0.1px] text-light-on-surface-variant mt-1">
            {PORTFOLIO_DATA.about.subtitle}
          </p>
        </div>

        <div className="lg:col-span-8 flex flex-col gap-6">
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-8 flex flex-col gap-4">
            <p className="font-body text-[18px] leading-[28px] text-light-on-surface text-pretty">
              {PORTFOLIO_DATA.about.lead}
            </p>
            <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant text-pretty">
              {PORTFOLIO_DATA.about.body}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-light-outline-variant">
              {PORTFOLIO_DATA.about.highlights.map((item) => (
                <div key={item.value} className="flex flex-col gap-1">
                  <span className="font-mono text-[13px] leading-[18px] font-medium text-light-primary tabular-nums">
                    {item.value}
                  </span>
                  <span className="font-body text-[13px] leading-[20px] tracking-[0.1px] text-light-on-surface-variant">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
