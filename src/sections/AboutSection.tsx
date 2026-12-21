import React from 'react';
import { portfolioConfig } from '../config/portfolio';
import { MacWindow } from '../components/MacWindow';
import { PixelDitherCanvas } from '../components/PixelDitherCanvas';
import { SectionHeader } from '../components/SectionHeader';
import { ExternalPixelIcon, FilePixelIcon } from '../components/PixelIcons';

interface AboutSectionProps {
  onOpenResumeNotice: () => void;
}

const RetroPortraitPlaceholder: React.FC = () => (
  <div className="relative size-full overflow-hidden bg-[#1b1a18] crt-scanlines">
    <svg
      role="img"
      aria-label="Monochrome pixel portrait placeholder for Sohan Bhandari"
      viewBox="0 0 48 48"
      className="block size-full pixel-crisp"
    >
      <rect width="48" height="48" fill="#181715" />
      <rect x="4" y="4" width="40" height="40" fill="#232220" />
      <rect x="8" y="34" width="32" height="14" fill="#3a3937" />
      <rect x="11" y="36" width="26" height="12" fill="#4f4e4a" />
      <rect x="19" y="29" width="10" height="7" fill="#9c9890" />
      <rect x="14" y="9" width="20" height="7" fill="#111111" />
      <rect x="13" y="13" width="3" height="10" fill="#111111" />
      <rect x="32" y="13" width="3" height="10" fill="#111111" />
      <rect x="16" y="15" width="16" height="16" fill="#d8d3c8" />
      <rect x="17" y="27" width="14" height="4" fill="#bab4a8" />
      <rect x="18" y="20" width="4" height="3" fill="#111111" />
      <rect x="26" y="20" width="4" height="3" fill="#111111" />
      <rect x="22" y="21" width="4" height="1" fill="#4a4744" />
      <rect x="21" y="26" width="6" height="1" fill="#2a2724" />
      <rect x="17" y="29" width="14" height="2" fill="#5a5650" />
    </svg>
  </div>
);

export const AboutSection: React.FC<AboutSectionProps> = ({
  onOpenResumeNotice,
}) => {
  const { identity, sections, social, contact, navigation } = portfolioConfig;

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative isolate flex scroll-mt-12 flex-col gap-7 border-t border-room-line px-4 py-12 sm:px-6 md:gap-8 md:px-10 md:py-16 lg:px-12"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-35 [mask-image:linear-gradient(to_bottom,transparent,black_12%,black_85%,transparent)]"
      >
        <PixelDitherCanvas variant="about" density={0.95} />
      </div>

      <SectionHeader
        eyebrow={sections.about.eyebrow}
        title={sections.about.title}
        titleId="about-title"
      />

      <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-7 md:flex-col lg:flex-row lg:items-start">
        <MacWindow
          title={sections.about.windowTitle}
          className="w-[202px] shrink-0 self-start shadow-none outline outline-1 outline-room-line"
          bodyClassName="h-[200px] w-[200px] bg-room p-0"
        >
          {identity.portraitImage ? (
            <img
              src={identity.portraitImage}
              alt={identity.portraitAlt}
              loading="lazy"
              className="size-full object-cover object-top grayscale contrast-125"
            />
          ) : (
            <RetroPortraitPlaceholder />
          )}
        </MacWindow>

        <div className="flex min-w-0 flex-1 flex-col gap-3.5">
          {identity.aboutParagraphs.map((paragraph) => (
            <p
              key={paragraph}
              className="m-0 max-w-[65ch] text-sm leading-[25px] text-on-room sm:text-[15px] sm:leading-[26px]"
            >
              {paragraph}
            </p>
          ))}

          <div className="mt-1 flex flex-wrap items-center gap-4 pt-1">
            {contact.resumeUrl ? (
              <a
                href={contact.resumeUrl}
                download="Sohan_Bhandari_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-8 items-center gap-2 border border-black bg-paper px-3.5 font-body text-xs font-semibold text-ink no-underline shadow-[2px_2px_0_#000] hover:bg-platinum"
              >
                <FilePixelIcon size={14} />
                <span>{navigation.resumeLabel} (PDF)</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={onOpenResumeNotice}
                className="inline-flex h-8 cursor-pointer items-center gap-2 border border-black bg-paper px-3.5 font-body text-xs font-semibold text-ink shadow-[2px_2px_0_#000] hover:bg-platinum"
              >
                <FilePixelIcon size={14} />
                <span>{navigation.resumeLabel} (PDF)</span>
              </button>
            )}

            <a
              href={social.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-body text-xs font-semibold text-accent-bright underline underline-offset-4 hover:text-paper"
            >
              <span>{social.linkedin.label}</span>
              <ExternalPixelIcon size={11} />
            </a>

            <a
              href={social.github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-body text-xs font-semibold text-accent-bright underline underline-offset-4 hover:text-paper"
            >
              <span>{social.github.label}</span>
              <ExternalPixelIcon size={11} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
