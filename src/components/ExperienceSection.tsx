import { CheckCircle2 } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="py-16 bg-light-surface-container-low border-b border-light-outline-variant"
    >
      <div className="max-w-6xl mx-auto px-6 flex flex-col gap-8">
        <div className="flex flex-col gap-1">
          <h2 className="font-headline text-[28px] leading-[34px] tracking-[-0.2px] md:text-[36px] md:leading-[42px] md:tracking-[-0.25px] font-semibold text-light-on-surface">
            Professional Experience
          </h2>
          <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant">
            Roles across commercial operations, financial administration, and software project coordination.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {PORTFOLIO_DATA.experience.map((job) => (
            <article
              key={job.id}
              className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-8 flex flex-col gap-4 transition-transform duration-150 ease-out hover:-translate-y-0.5"
            >
              <header className="flex flex-col gap-1">
                <span className="font-mono text-[13px] leading-[18px] font-medium text-light-secondary">
                  {job.period}
                </span>
                <h3 className="font-headline text-[26px] leading-[32px] font-semibold text-light-on-surface mt-1">
                  {job.role}
                </h3>
                <p className="font-title text-[16px] leading-[24px] font-semibold tracking-[0.1px] text-light-primary">
                  {job.organization}
                </p>
              </header>

              <ul className="flex flex-col gap-2 font-body text-[15px] leading-[24px] text-light-on-surface-variant">
                {job.highlights.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2">
                    <CheckCircle2
                      className="w-4 h-4 text-light-secondary shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
