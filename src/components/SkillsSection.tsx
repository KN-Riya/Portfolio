import {
  Brain,
  Briefcase,
  ClipboardCheck,
  Database,
  FileText,
  Landmark,
  Languages,
  MessagesSquare,
} from 'lucide-react';
import { PORTFOLIO_DATA, type SkillItem } from '../data/portfolioData';

function SkillIcon({ icon }: { icon: SkillItem['icon'] }) {
  const cls = 'w-6 h-6 text-light-primary shrink-0';
  switch (icon) {
    case 'briefcase':
      return <Briefcase className={cls} aria-hidden="true" />;
    case 'brain':
      return <Brain className={cls} aria-hidden="true" />;
    case 'database':
      return <Database className={cls} aria-hidden="true" />;
    case 'clipboard':
      return <ClipboardCheck className={cls} aria-hidden="true" />;
    case 'article':
      return <FileText className={cls} aria-hidden="true" />;
    case 'bank':
      return <Landmark className={cls} aria-hidden="true" />;
    case 'forum':
      return <MessagesSquare className={cls} aria-hidden="true" />;
    case 'languages':
      return <Languages className={cls} aria-hidden="true" />;
  }
}

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="py-16 bg-light-surface-container-low border-b border-light-outline-variant"
    >
      <div className="max-w-6xl mx-auto px-6 flex flex-col gap-8">
        <div className="flex flex-col gap-1">
          <h2 className="font-headline text-[28px] leading-[34px] tracking-[-0.2px] md:text-[36px] md:leading-[42px] md:tracking-[-0.25px] font-semibold text-light-on-surface">
            Skills
          </h2>
          <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant">
            Core competencies across operations, technology, research, and communication.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
          {PORTFOLIO_DATA.skills.map((skill) => (
            <div
              key={skill.id}
              className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex items-center gap-4 transition-colors duration-150 ease-out hover:border-light-secondary"
            >
              <SkillIcon icon={skill.icon} />
              <span className="font-title text-[16px] leading-[24px] font-semibold tracking-[0.1px] text-light-on-surface">
                {skill.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
