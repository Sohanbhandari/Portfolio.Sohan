import React from 'react';
import { portfolioConfig, type ProjectRecord } from '../config/portfolio';
import { MacWindow } from '../components/MacWindow';
import { SectionHeader } from '../components/SectionHeader';
import {
  ArrowRightPixelIcon,
  ExternalPixelIcon,
  FloppyPixelIcon,
} from '../components/PixelIcons';

interface WorkSectionProps {
  activeProjectId: string | null;
  onHoverProject: (projectId: string | null) => void;
  onSelectProject: (project: ProjectRecord) => void;
}

const ProjectPreviewFrame: React.FC<{ project: ProjectRecord }> = ({
  project,
}) => {
  if (project.image) {
    return (
      <div className="relative aspect-[16/9] overflow-hidden border border-black bg-room">
        <img
          src={project.image}
          alt={project.imageAlt}
          loading="lazy"
          className="size-full object-cover"
        />
      </div>
    );
  }

  return (
    <MacWindow
      title={project.schematic.windowTitle}
      className="shadow-none"
      bodyClassName="bg-room p-4 text-on-room crt-scanlines"
    >
      <div className="flex min-h-[175px] flex-col justify-between gap-4 sm:min-h-[195px]">
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-col gap-1">
            <span className="font-display text-[11px] font-bold tracking-wider text-accent-bright uppercase">
              Disk {project.index} · {project.floppyLabel}
            </span>
            <p className="m-0 text-xs leading-relaxed text-on-room">
              {project.schematic.moduleLine}
            </p>
          </div>
          <span
            aria-hidden="true"
            className="inline-flex shrink-0 items-center gap-1 border border-room-line bg-room-2 px-2 py-0.5 text-[10px] text-on-room-2"
          >
            <FloppyPixelIcon size={11} className="text-accent-bright" />
            <span>3.5&quot;</span>
          </span>
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          {project.schematic.nodes.map((node, idx) => (
            <div
              key={node}
              className="border border-room-line bg-room-2/90 px-2.5 py-2 text-[11px]"
            >
              <span className="block font-display text-[10px] text-accent-bright">
                0{idx + 1}
              </span>
              <span className="block truncate font-medium text-on-room">
                {node}
              </span>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-room-line pt-2 text-[10px] text-on-room-2">
          <span>Status: {project.stageLabel}</span>
          <span>Architecture schematic · Screenshot slot ready</span>
        </div>
      </div>
    </MacWindow>
  );
};

const ProjectTechList: React.FC<{
  title: string;
  techStack: string[];
  compact?: boolean;
}> = ({ title, techStack, compact = false }) => (
  <ul
    aria-label={`${title} technologies`}
    className="m-0 flex list-none flex-wrap gap-1.5 p-0"
  >
    {techStack.map((tech) => (
      <li
        key={tech}
        className={`border border-black bg-paper-2 font-medium text-ink ${
          compact ? 'px-1.5 py-0.5 text-[10px]' : 'px-2 py-0.5 text-[11px]'
        }`}
      >
        {tech}
      </li>
    ))}
  </ul>
);

const ProjectActionLinks: React.FC<{
  project: ProjectRecord;
  onSelectProject: (project: ProjectRecord) => void;
  compact?: boolean;
}> = ({ project, onSelectProject, compact = false }) => {
  const { ctaLabels } = portfolioConfig;

  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex flex-wrap items-center gap-3 text-xs">
        {!compact && <span className="text-ink-2">{project.roleLine}</span>}
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-bold text-ink underline decoration-accent-ink underline-offset-4 hover:text-accent-ink"
          >
            <span>{ctaLabels.viewRepo}</span>
            <ExternalPixelIcon size={compact ? 11 : 12} />
          </a>
        )}
        {project.liveDemoUrl && (
          <a
            href={project.liveDemoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-bold text-accent-ink underline underline-offset-4 hover:text-ink"
          >
            <span>{ctaLabels.liveDemo}</span>
            <ExternalPixelIcon size={compact ? 11 : 12} />
          </a>
        )}
      </div>

      <button
        type="button"
        onClick={() => onSelectProject(project)}
        className={`inline-flex cursor-pointer items-center gap-1.5 border border-black font-body text-xs font-semibold transition-colors ${
          compact
            ? 'bg-platinum px-2.5 py-1 text-ink shadow-[2px_2px_0_#000] hover:bg-ink hover:text-paper'
            : 'bg-paper-2 px-3 py-1.5 text-accent-ink hover:bg-accent-ink hover:text-paper'
        }`}
      >
        <span>{ctaLabels.caseStudy}</span>
        <ArrowRightPixelIcon size={compact ? 11 : 12} />
      </button>
    </div>
  );
};

export const WorkSection: React.FC<WorkSectionProps> = ({
  activeProjectId,
  onHoverProject,
  onSelectProject,
}) => {
  const { sections, projects } = portfolioConfig;
  const featuredProjects = projects.filter((p) => p.featured);
  const additionalProjects = projects.filter((p) => !p.featured);

  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="flex scroll-mt-12 flex-col gap-8 px-4 py-12 sm:px-6 md:gap-9 md:px-10 md:py-16 lg:px-12"
    >
      <SectionHeader
        eyebrow={sections.work.eyebrow}
        title={sections.work.title}
        titleId="work-title"
        description={sections.work.description}
      />

      <div className="flex flex-col gap-7">
        {featuredProjects.map((project) => {
          const isHighlighted = activeProjectId === project.id;
          return (
            <article
              key={project.id}
              data-project-id={project.id}
              onMouseEnter={() => onHoverProject(project.id)}
              onMouseLeave={() => onHoverProject(null)}
              onFocus={() => onHoverProject(project.id)}
              onBlur={() => onHoverProject(null)}
              className="group relative before:absolute before:inset-0 before:bg-accent-ink before:content-['']"
            >
              <div
                className={`relative border border-black bg-paper text-ink outline outline-1 transition-transform duration-200 ease-soft ${
                  isHighlighted
                    ? '-translate-x-1.5 -translate-y-1.5 outline-transparent'
                    : 'outline-room-line group-hover:-translate-x-1.5 group-hover:-translate-y-1.5 group-hover:outline-transparent'
                }`}
              >
                <div className="border-b border-black bg-platinum p-2.5">
                  <ProjectPreviewFrame project={project} />
                </div>

                <div className="h-[3px] w-full bg-accent-ink" />

                <div className="flex flex-col gap-3 p-4 sm:p-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="m-0 font-display text-[22px] leading-tight font-bold text-ink sm:text-[26px]">
                      {project.title}
                    </h3>
                    <span className="text-xs font-medium text-ink-2">
                      {project.stageLabel}
                    </span>
                  </div>

                  <p className="m-0 font-body text-xs font-semibold tracking-wider text-accent-ink uppercase">
                    {project.subtitle}
                  </p>

                  <p className="m-0 text-sm leading-[22px] text-ink-2">
                    {project.description}
                  </p>

                  <ProjectTechList
                    title={project.title}
                    techStack={project.techStack}
                  />

                  <div className="mt-1 border-t border-black/15 pt-3">
                    <ProjectActionLinks
                      project={project}
                      onSelectProject={onSelectProject}
                    />
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div
        id="more-work"
        className="mt-2 flex scroll-mt-14 flex-col gap-5 border-t border-room-line pt-8"
      >
        <div className="flex flex-col gap-1.5">
          <h3 className="m-0 font-display text-xl font-bold text-on-room">
            {sections.moreWork.title}
          </h3>
          <p className="m-0 max-w-[540px] text-xs leading-relaxed text-on-room-2 sm:text-sm">
            {sections.moreWork.description}
          </p>
        </div>

        <div className="flex flex-col gap-4">
          {additionalProjects.map((project) => {
            const isInProgress = project.status === 'in-progress';
            const isFinalist = project.status === 'finalist-project';
            return (
              <article
                key={project.id}
                data-project-id={project.id}
                onMouseEnter={() => onHoverProject(project.id)}
                onMouseLeave={() => onHoverProject(null)}
                onFocus={() => onHoverProject(project.id)}
                onBlur={() => onHoverProject(null)}
                className="group relative before:absolute before:inset-0 before:bg-accent-ink before:content-['']"
              >
                <div className="relative flex flex-col border border-black bg-paper text-ink outline outline-1 outline-room-line transition-transform duration-200 ease-soft group-hover:-translate-x-1.5 group-hover:-translate-y-1.5 group-hover:outline-transparent sm:grid sm:grid-cols-[152px_minmax(0,1fr)] md:flex md:flex-col lg:grid">
                  <div className="relative border-b border-black bg-platinum p-2 sm:border-r sm:border-b-0 md:border-r-0 md:border-b lg:border-r lg:border-b-0">
                    <div className="relative flex h-full min-h-[104px] flex-col justify-between overflow-hidden border border-black bg-room p-2.5 text-on-room crt-scanlines">
                      {project.image ? (
                        <img
                          src={project.image}
                          alt={project.imageAlt}
                          loading="lazy"
                          className="absolute inset-0 size-full object-cover grayscale contrast-125 transition-all duration-200 group-hover:grayscale-0 group-hover:contrast-100"
                        />
                      ) : (
                        <>
                          <span className="font-display text-[10px] font-bold text-accent-bright uppercase">
                            {project.floppyLabel}
                          </span>
                          <div className="flex flex-col gap-1 py-1">
                            {project.schematic.nodes.slice(0, 2).map((node) => (
                              <span
                                key={node}
                                className="truncate border border-room-line bg-room-2 px-1.5 py-0.5 text-[9px] text-on-room-2"
                              >
                                {node}
                              </span>
                            ))}
                          </div>
                          <span className="text-[9px] text-on-room-2">
                            DISK {project.index}
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="flex min-w-0 flex-col justify-center gap-2.5 border-t-[6px] border-accent-ink p-4 sm:border-t-0 sm:border-l-[6px] md:border-t-[6px] md:border-l-0 lg:border-t-0 lg:border-l-[6px]">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="m-0 font-display text-lg leading-snug font-bold text-ink">
                        {project.title}
                      </h4>
                      <span className="shrink-0 font-display text-xs font-bold text-ink-2">
                        {project.index}
                      </span>
                    </div>

                    <div>
                      <span
                        className={`inline-block border border-black px-2 py-0.5 font-body text-[10px] font-semibold uppercase ${
                          isInProgress
                            ? 'bg-lamp text-ink'
                            : isFinalist
                              ? 'bg-accent-ink text-paper'
                              : 'bg-platinum text-ink'
                        }`}
                      >
                        {project.stageLabel}
                      </span>
                    </div>

                    <p className="m-0 text-xs leading-[20px] text-ink-2 sm:text-[13px]">
                      {project.description}
                    </p>

                    <ProjectTechList
                      title={project.title}
                      techStack={project.techStack}
                      compact
                    />

                    <div className="border-t border-black/15 pt-2.5">
                      <ProjectActionLinks
                        project={project}
                        onSelectProject={onSelectProject}
                        compact
                      />
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
