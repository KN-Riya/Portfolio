import { Award, BookOpen, GraduationCap } from 'lucide-react';
import { PORTFOLIO_DATA, type EducationItem } from '../data/portfolioData';

function EducationIcon({ icon }: { icon: EducationItem['icon'] }) {
  switch (icon) {
    case 'school':
      return <GraduationCap className="w-5 h-5 text-light-primary shrink-0" aria-hidden="true" />;
    case 'book':
      return <BookOpen className="w-5 h-5 text-light-primary shrink-0" aria-hidden="true" />;
    case 'award':
      return <Award className="w-5 h-5 text-light-primary shrink-0" aria-hidden="true" />;
  }
}

export function EducationSection() {
  return (
    <section id="education" className="py-16 bg-light-surface border-b border-light-outline-variant">
      <div className="max-w-6xl mx-auto px-6 flex flex-col gap-8">
        <div className="flex flex-col gap-1">
          <h2 className="font-headline text-[28px] leading-[34px] tracking-[-0.2px] md:text-[36px] md:leading-[42px] md:tracking-[-0.25px] font-semibold text-light-on-surface">
            Education
          </h2>
          <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant">
            Academic foundation in Computer Science, Mathematics, and Science.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {PORTFOLIO_DATA.education.map((edu) => (
            <article
              key={edu.id}
              className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-6 flex flex-col justify-between gap-4 transition-transform duration-150 ease-out hover:-translate-y-0.5"
            >
              <header className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[13px] leading-[18px] font-medium text-light-secondary tabular-nums">
                    {edu.period}
                  </span>
                  <EducationIcon icon={edu.icon} />
                </div>
                <h3 className="font-title text-[18px] leading-[26px] font-semibold text-light-on-surface">
                  {edu.degree}
                </h3>
                <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant">
                  {edu.institution}
                </p>
              </header>
              <div className="pt-4 border-t border-light-outline-variant">
                <p className="font-mono text-[13px] leading-[18px] font-medium text-light-primary tabular-nums">
                  {edu.grade}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
