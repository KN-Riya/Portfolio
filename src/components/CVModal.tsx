import { useEffect } from 'react';
import { Download, Printer, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

interface CVModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CVModal({ isOpen, onClose }: CVModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleDownloadTxt = () => {
    const lines = [
      PORTFOLIO_DATA.name.toUpperCase(),
      PORTFOLIO_DATA.tagline,
      `Email: ${PORTFOLIO_DATA.contact.email} | Phone: ${PORTFOLIO_DATA.contact.phone}`,
      '',
      'PROFILE',
      PORTFOLIO_DATA.about.lead,
      PORTFOLIO_DATA.about.body,
      '',
      'EDUCATION',
      ...PORTFOLIO_DATA.education.map(
        (edu) => `• ${edu.degree} — ${edu.institution} (${edu.period}) | ${edu.grade}`,
      ),
      '',
      'PROFESSIONAL EXPERIENCE',
      ...PORTFOLIO_DATA.experience.flatMap((job) => [
        `${job.role} — ${job.organization} (${job.period})`,
        ...job.highlights.map((h) => `  - ${h}`),
      ]),
      '',
      'RESEARCH & PUBLICATIONS',
      `• ${PORTFOLIO_DATA.research.title} — ${PORTFOLIO_DATA.research.venue} (${PORTFOLIO_DATA.research.year})`,
      '',
      'SKILLS',
      PORTFOLIO_DATA.skills.map((s) => s.label).join(', '),
      '',
      'PERSONAL INTERESTS',
      PORTFOLIO_DATA.interests.map((i) => i.label).join(', '),
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Khayrun_Nahar_Riya_CV.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="w-full max-w-3xl bg-light-surface-container-lowest border border-light-outline-variant rounded-xl shadow-xl overflow-hidden my-auto">
        <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 bg-light-surface-container-low border-b border-light-outline-variant">
          <div>
            <h2
              id="cv-modal-title"
              className="font-headline text-[20px] leading-[28px] font-semibold text-light-primary"
            >
              Curriculum Vitae — {PORTFOLIO_DATA.name}
            </h2>
            <p className="font-body text-[13px] leading-[18px] text-light-on-surface-variant">
              Print as PDF or download a plain-text copy.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-light-primary text-light-on-primary font-label text-[13px] font-semibold hover:bg-light-primary-container transition-colors duration-150 ease-out whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer className="w-4 h-4" aria-hidden="true" />
              <span>Print / Save PDF</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadTxt}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-primary font-label text-[13px] font-semibold hover:bg-light-secondary-container transition-colors duration-150 ease-out whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Download TXT</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close CV preview"
              className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container transition-colors duration-150 ease-out cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          id="cv-printable-sheet"
          className="p-6 sm:p-8 max-h-[75vh] overflow-y-auto flex flex-col gap-6 text-light-on-surface"
        >
          <header className="border-b border-light-outline-variant pb-4 flex flex-col gap-1">
            <h3 className="font-display text-[30px] leading-[36px] font-semibold text-light-primary">
              {PORTFOLIO_DATA.name}
            </h3>
            <p className="font-body text-[14px] leading-[20px] text-light-secondary font-medium">
              {PORTFOLIO_DATA.tagline}
            </p>
            <p className="font-mono text-[13px] leading-[18px] text-light-on-surface-variant pt-1">
              {PORTFOLIO_DATA.contact.email} · {PORTFOLIO_DATA.contact.phone}
            </p>
          </header>

          <section className="flex flex-col gap-2">
            <h4 className="font-label text-[12px] font-semibold tracking-[0.25px] text-light-primary">
              Summary
            </h4>
            <p className="font-body text-[14px] leading-[22px] text-light-on-surface-variant">
              {PORTFOLIO_DATA.about.lead} {PORTFOLIO_DATA.about.body}
            </p>
          </section>

          <section className="flex flex-col gap-3">
            <h4 className="font-label text-[12px] font-semibold tracking-[0.25px] text-light-primary">
              Professional Experience
            </h4>
            <div className="flex flex-col gap-4">
              {PORTFOLIO_DATA.experience.map((job) => (
                <div key={job.id} className="flex flex-col gap-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-title text-[15px] font-semibold text-light-on-surface">
                      {job.role} — <span className="text-light-primary">{job.organization}</span>
                    </p>
                    <span className="font-mono text-[12px] text-light-secondary tabular-nums">
                      {job.period}
                    </span>
                  </div>
                  <ul className="list-disc pl-5 font-body text-[14px] leading-[22px] text-light-on-surface-variant">
                    {job.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="flex flex-col gap-3">
            <h4 className="font-label text-[12px] font-semibold tracking-[0.25px] text-light-primary">
              Education
            </h4>
            <div className="flex flex-col gap-2">
              {PORTFOLIO_DATA.education.map((edu) => (
                <div key={edu.id} className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <p className="font-title text-[14px] font-semibold text-light-on-surface">
                      {edu.degree}
                    </p>
                    <p className="font-body text-[13px] text-light-on-surface-variant">
                      {edu.institution} · {edu.grade}
                    </p>
                  </div>
                  <span className="font-mono text-[12px] text-light-secondary tabular-nums">
                    {edu.period}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section className="flex flex-col gap-1">
            <h4 className="font-label text-[12px] font-semibold tracking-[0.25px] text-light-primary">
              Research &amp; Publications
            </h4>
            <p className="font-body text-[14px] leading-[22px] text-light-on-surface">
              {PORTFOLIO_DATA.research.title} —{' '}
              <span className="text-light-on-surface-variant">
                {PORTFOLIO_DATA.research.venue} ({PORTFOLIO_DATA.research.year})
              </span>
            </p>
          </section>

          <section className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-light-outline-variant">
            <div>
              <h4 className="font-label text-[12px] font-semibold tracking-[0.25px] text-light-primary mb-1">
                Core Skills
              </h4>
              <p className="font-body text-[13px] leading-[20px] text-light-on-surface-variant">
                {PORTFOLIO_DATA.skills.map((s) => s.label).join(' · ')}
              </p>
            </div>
            <div>
              <h4 className="font-label text-[12px] font-semibold tracking-[0.25px] text-light-primary mb-1">
                Personal Interests
              </h4>
              <p className="font-body text-[13px] leading-[20px] text-light-on-surface-variant">
                {PORTFOLIO_DATA.interests.map((i) => i.label).join(' · ')}
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
