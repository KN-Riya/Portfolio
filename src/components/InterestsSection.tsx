import { Flower2, Leaf, Puzzle } from 'lucide-react';
import { PORTFOLIO_DATA, type InterestItem } from '../data/portfolioData';

function InterestIcon({ icon }: { icon: InterestItem['icon'] }) {
  const cls = 'w-5 h-5';
  switch (icon) {
    case 'chess':
      return <Puzzle className={cls} aria-hidden="true" />;
    case 'flower':
      return <Flower2 className={cls} aria-hidden="true" />;
    case 'eco':
      return <Leaf className={cls} aria-hidden="true" />;
  }
}

export function InterestsSection() {
  return (
    <section id="interests" className="py-16 bg-light-surface border-b border-light-outline-variant">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-4 flex flex-col gap-1">
          <h2 className="font-headline text-[28px] leading-[34px] tracking-[-0.2px] md:text-[36px] md:leading-[42px] md:tracking-[-0.25px] font-semibold text-light-on-surface">
            Personal Interests
          </h2>
          <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant">
            Pursuits that encourage strategic thinking, patience, and environmental care.
          </p>
        </div>

        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4 items-stretch">
          {PORTFOLIO_DATA.interests.map((interest) => (
            <div
              key={interest.id}
              className="h-full bg-light-surface-container-low border border-light-outline-variant rounded-lg p-6 flex flex-col gap-2"
            >
              <div className="w-10 h-10 rounded-md bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center">
                <InterestIcon icon={interest.icon} />
              </div>
              <h3 className="font-title text-[16px] leading-[24px] font-semibold tracking-[0.1px] text-light-on-surface">
                {interest.label}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
