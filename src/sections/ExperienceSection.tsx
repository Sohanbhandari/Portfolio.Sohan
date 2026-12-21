import React from 'react';
import { portfolioConfig, type ProjectRecord } from '../config/portfolio';
import { SectionHeader } from '../components/SectionHeader';
import { ArrowRightPixelIcon } from '../components/PixelIcons';

interface ExperienceSectionProps {
  onSelectProject: (project: ProjectRecord) => void;
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({
  onSelectProject,
}) => {
  const { sections, experience, projects, ctaLabels } = portfolioConfig;

  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="flex scroll-mt-12 flex-col gap-7 border-t border-room-line px-4 py-12 sm:px-6 md:gap-8 md:px-10 md:py-16 lg:px-12"
    >
      <SectionHeader
        eyebrow={sections.experience.eyebrow}
        title={sections.experience.title}
        titleId="experience-title"
        description={sections.experience.description}
      />

      <ol
        aria-label="Experience and achievements"
        className="m-0 list-none border border-black bg-paper p-0 text-ink outline outline-1 outline-room-line shadow-[3px_3px_0_#000]"
      >
        {experience.map((entry) => {
          const linkedProject = entry.linkedProjectId
            ? projects.find((p) => p.id === entry.linkedProjectId)
            : undefined;
          const badgeText = entry.organization
            .split(/\s+/)
            .slice(0, 2)
            .map((w) => w[0]?.toUpperCase() ?? '')
            .join('');

          return (
            <li
              key={entry.id}
              className="flex flex-col gap-1.5 border-b border-platinum-2 px-4 py-3.5 last:border-b-0 sm:grid sm:grid-cols-[148px_minmax(0,1fr)] sm:gap-4 sm:px-5 sm:py-4"
            >
              <span className="text-xs leading-[20px] font-medium text-ink-2 tabular-nums sm:text-[13px]">
                {entry.period}
              </span>

              <div className="flex min-w-0 flex-col gap-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="flex items-center gap-2.5 font-display text-[15px] leading-snug font-bold text-ink">
                    <span
                      aria-hidden="true"
                      className={`flex size-7 shrink-0 items-center justify-center border border-black font-display text-[10px] font-bold ${
                        entry.kind === 'achievement'
                          ? 'bg-accent-ink text-paper'
                          : 'bg-platinum text-ink'
                      }`}
                    >
                      {badgeText}
                    </span>
                    <span>{entry.organization}</span>
                  </span>

                  {linkedProject && (
                    <button
                      type="button"
                      onClick={() => onSelectProject(linkedProject)}
                      className="inline-flex shrink-0 cursor-pointer items-center gap-1 border-0 bg-transparent p-0 font-display text-xs font-bold whitespace-nowrap text-accent-ink underline underline-offset-[3px] hover:text-ink"
                    >
                      <span>{ctaLabels.caseStudy}</span>
                      <ArrowRightPixelIcon size={11} />
                    </button>
                  )}
                </div>

                <span className="text-[13px] leading-5 font-medium text-ink-2">
                  {entry.role} · {entry.locationOrContext}
                </span>

                <p className="m-0 text-[13px] leading-[20px] text-ink-2">
                  {entry.summary}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
};
