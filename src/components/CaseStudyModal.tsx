import React, { useEffect, useRef } from 'react';
import { portfolioConfig, type ProjectRecord } from '../config/portfolio';
import { MacWindow } from './MacWindow';
import { ExternalPixelIcon } from './PixelIcons';

interface CaseStudyModalProps {
  project: ProjectRecord | null;
  onClose: () => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({
  project,
  onClose,
}) => {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!project) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }
      if (event.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      prevFocus?.focus?.();
    };
  }, [project, onClose]);

  if (!project) return null;

  const { ctaLabels } = portfolioConfig;

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <MacWindow
          title={`${project.floppyLabel.toLowerCase()}.case — ${project.index}`}
          onClose={onClose}
          closeLabel={ctaLabels.closeModal}
          bodyClassName="bg-paper p-5 sm:p-6 text-ink"
        >
          <div className="flex flex-col gap-5">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-black/20 pb-4">
              <div>
                <span className="inline-block border border-black bg-accent-ink px-2 py-0.5 font-display text-[11px] font-bold text-paper">
                  {project.stageLabel}
                </span>
                <h2
                  id="case-study-modal-title"
                  className="m-0 mt-2 font-display text-2xl font-bold text-ink sm:text-3xl"
                >
                  {project.title}
                </h2>
                <p className="m-0 mt-1 text-xs font-semibold text-accent-ink uppercase">
                  {project.subtitle} · {project.roleLine}
                </p>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                className="cursor-pointer border border-black bg-platinum px-3 py-1 font-display text-xs font-bold text-ink hover:bg-ink hover:text-paper"
              >
                {ctaLabels.closeModal}
              </button>
            </div>

            {project.image ? (
              <div className="overflow-hidden border border-black bg-room">
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  className="max-h-[300px] w-full object-cover"
                />
              </div>
            ) : (
              <div className="border border-black bg-room p-4 text-on-room crt-scanlines">
                <span className="block font-display text-xs font-bold text-accent-bright">
                  {project.schematic.windowTitle}
                </span>
                <p className="m-0 mt-1 text-xs text-on-room-2">
                  {project.schematic.moduleLine}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.schematic.nodes.map((node) => (
                    <span
                      key={node}
                      className="border border-room-line bg-room-2 px-2.5 py-1 text-xs text-on-room"
                    >
                      {node}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="flex flex-col gap-4 text-sm leading-relaxed text-ink-2">
              <div>
                <h3 className="m-0 font-display text-sm font-bold text-ink uppercase">
                  Overview
                </h3>
                <p className="m-0 mt-1">{project.caseStudy.overview}</p>
              </div>

              <div>
                <h3 className="m-0 font-display text-sm font-bold text-ink uppercase">
                  Problem &amp; Context
                </h3>
                <p className="m-0 mt-1">{project.caseStudy.problem}</p>
              </div>

              <div>
                <h3 className="m-0 font-display text-sm font-bold text-ink uppercase">
                  Architecture &amp; Build
                </h3>
                <ul className="m-0 mt-1.5 flex list-disc flex-col gap-1 pl-5">
                  {project.caseStudy.architecture.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="m-0 font-display text-sm font-bold text-ink uppercase">
                  Verification &amp; Status
                </h3>
                <ul className="m-0 mt-1.5 flex list-disc flex-col gap-1 pl-5">
                  {project.caseStudy.verifiedHighlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p className="m-0 mt-2 border border-black bg-paper-2 px-3 py-2 text-xs text-ink">
                  {project.caseStudy.statusNote}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-black/20 pt-4">
              <div className="flex flex-wrap gap-1.5">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="border border-black bg-paper-2 px-2 py-0.5 text-[11px] font-medium text-ink"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-2">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border border-black bg-platinum px-3 py-1.5 font-display text-xs font-bold text-ink no-underline hover:bg-ink hover:text-paper"
                  >
                    <span>{ctaLabels.viewRepo}</span>
                    <ExternalPixelIcon size={12} />
                  </a>
                )}
                {project.liveDemoUrl && (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border border-black bg-accent-ink px-3 py-1.5 font-display text-xs font-bold text-paper no-underline hover:bg-accent"
                  >
                    <span>{ctaLabels.liveDemo}</span>
                    <ExternalPixelIcon size={12} />
                  </a>
                )}
              </div>
            </div>
          </div>
        </MacWindow>
      </div>
    </div>
  );
};
