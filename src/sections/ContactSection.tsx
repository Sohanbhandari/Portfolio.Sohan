import React, { useRef, useState } from 'react';
import { portfolioConfig } from '../config/portfolio';
import { SectionHeader } from '../components/SectionHeader';
import {
  ExternalPixelIcon,
  FilePixelIcon,
  FloppyPixelIcon,
  MailPixelIcon,
} from '../components/PixelIcons';

export type ContactTabId = 'email' | 'linkedin' | 'github' | 'resume';

interface ContactSectionProps {
  activeTab: ContactTabId;
  onSelectTab: (tab: ContactTabId) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  activeTab,
  onSelectTab,
}) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const { sections, social, contact, navigation } = portfolioConfig;

  const tabs: Array<{ id: ContactTabId; label: string; icon: React.ReactNode }> = [
    { id: 'linkedin', label: social.linkedin.label, icon: <FloppyPixelIcon size={13} /> },
    { id: 'github', label: social.github.label, icon: <FloppyPixelIcon size={13} /> },
    { id: 'email', label: 'Email', icon: <MailPixelIcon size={13} /> },
    { id: 'resume', label: navigation.resumeLabel, icon: <FilePixelIcon size={13} /> },
  ];

  const handleSelectTab = (id: ContactTabId) => {
    setCopiedEmail(false);
    onSelectTab(id);
  };

  const handleTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    let nextIdx: number | null = null;
    if (event.key === 'ArrowRight') nextIdx = (idx + 1) % tabs.length;
    else if (event.key === 'ArrowLeft')
      nextIdx = (idx - 1 + tabs.length) % tabs.length;
    else if (event.key === 'Home') nextIdx = 0;
    else if (event.key === 'End') nextIdx = tabs.length - 1;

    if (nextIdx === null) return;
    event.preventDefault();
    const targetTab = tabs[nextIdx];
    if (!targetTab) return;
    handleSelectTab(targetTab.id);
    tabRefs.current[nextIdx]?.focus();
  };

  const handleCopyEmail = async () => {
    if (!contact.email) return;
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopiedEmail(true);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative isolate flex scroll-mt-12 flex-col gap-6 border-t border-room-line px-4 py-12 sm:px-6 md:gap-8 md:px-10 md:pt-16 md:pb-24 lg:px-12"
    >
      <SectionHeader
        eyebrow={sections.contact.eyebrow}
        title={sections.contact.title}
        titleId="contact-title"
        description={sections.contact.description}
      />

      <div className="flex flex-col">
        <div
          role="tablist"
          aria-label="Contact channels"
          className="relative z-10 -mb-px flex gap-1 overflow-x-auto"
        >
          {tabs.map((tab, idx) => {
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                type="button"
                role="tab"
                id={`contact-tab-${tab.id}`}
                aria-selected={selected}
                aria-controls="contact-tabpanel"
                tabIndex={selected ? 0 : -1}
                onClick={() => handleSelectTab(tab.id)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className={`flex shrink-0 cursor-pointer items-center gap-1.5 border border-black px-3 font-body text-[11px] font-semibold tracking-[0.04em] uppercase transition-colors ${
                  selected
                    ? 'h-[32px] border-b-accent-ink bg-accent-ink text-paper'
                    : 'mt-1 h-[28px] bg-platinum text-ink hover:bg-paper'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div
          id="contact-tabpanel"
          role="tabpanel"
          tabIndex={0}
          aria-labelledby={`contact-tab-${activeTab}`}
          className="border border-t-4 border-black border-t-accent-ink bg-[#f4efe1] bg-[repeating-linear-gradient(to_bottom,transparent_0_31px,rgba(80,140,200,0.22)_31px_32px)] bg-[position:0_44px] px-4 py-4 text-ink shadow-[3px_3px_0_#000] sm:px-[18px]"
        >
          {activeTab === 'linkedin' && (
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between md:flex-col md:items-start lg:flex-row lg:items-center lg:justify-between">
              <div className="min-w-0">
                <p className="m-0 text-xs text-ink-2">
                  Professional profile &amp; engineering updates
                </p>
                <p className="m-0 mt-1 break-all font-body text-sm font-bold text-ink underline decoration-accent-ink decoration-2 underline-offset-[5px] sm:text-base">
                  {social.linkedin.handle}
                </p>
              </div>
              <a
                href={social.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-8 w-fit shrink-0 items-center gap-1.5 whitespace-nowrap border border-black bg-accent-ink px-3.5 font-body text-xs font-semibold text-paper no-underline shadow-[2px_2px_0_#000] hover:bg-ink"
              >
                <span>Open LinkedIn</span>
                <ExternalPixelIcon size={12} />
              </a>
            </div>
          )}

          {activeTab === 'github' && (
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between md:flex-col md:items-start lg:flex-row lg:items-center lg:justify-between">
              <div className="min-w-0">
                <p className="m-0 text-xs text-ink-2">
                  Repositories &amp; engineering codebases
                </p>
                <p className="m-0 mt-1 break-all font-body text-sm font-bold text-ink underline decoration-accent-ink decoration-2 underline-offset-[5px] sm:text-base">
                  {social.github.handle}
                </p>
              </div>
              <a
                href={social.github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-8 w-fit shrink-0 items-center gap-1.5 whitespace-nowrap border border-black bg-accent-ink px-3.5 font-body text-xs font-semibold text-paper no-underline shadow-[2px_2px_0_#000] hover:bg-ink"
              >
                <span>Open GitHub</span>
                <ExternalPixelIcon size={12} />
              </a>
            </div>
          )}

          {activeTab === 'email' && (
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between md:flex-col md:items-start lg:flex-row lg:items-center lg:justify-between">
              <div className="min-w-0">
                <p className="m-0 text-xs text-ink-2">Direct email contact</p>
                {contact.email ? (
                  <p className="m-0 mt-1 break-all font-body text-sm font-bold text-ink underline decoration-accent-ink decoration-2 underline-offset-[5px] sm:text-base">
                    {contact.email}
                  </p>
                ) : (
                  <p className="m-0 mt-1 text-xs leading-relaxed text-ink">
                    {contact.emailHint}
                  </p>
                )}
              </div>
              {contact.email && (
                <div className="flex shrink-0 gap-2">
                  <a
                    href={`mailto:${contact.email}`}
                    className="inline-flex h-8 items-center gap-1.5 border border-black bg-accent-ink px-3.5 font-body text-xs font-semibold text-paper no-underline shadow-[2px_2px_0_#000] hover:bg-ink"
                  >
                    <span>Write</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="h-8 cursor-pointer border border-black bg-platinum px-3.5 font-body text-xs font-semibold text-ink shadow-[2px_2px_0_#000] hover:bg-ink hover:text-paper"
                  >
                    {copiedEmail ? 'Copied' : 'Copy'}
                  </button>
                </div>
              )}
            </div>
          )}

          {activeTab === 'resume' && (
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between md:flex-col md:items-start lg:flex-row lg:items-center lg:justify-between">
              <div className="min-w-0">
                <p className="m-0 text-xs text-ink-2">One-page PDF resume</p>
                {contact.resumeUrl ? (
                  <p className="m-0 mt-1 font-body text-sm font-bold text-ink underline decoration-accent-ink decoration-2 underline-offset-[5px] sm:text-base">
                    Sohan_Bhandari_Resume.pdf
                  </p>
                ) : (
                  <p className="m-0 mt-1 text-xs leading-relaxed text-ink">
                    {contact.resumeHint}
                  </p>
                )}
              </div>
              {contact.resumeUrl && (
                <a
                  href={contact.resumeUrl}
                  download="Sohan_Bhandari_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-8 w-fit shrink-0 items-center gap-1.5 whitespace-nowrap border border-black bg-accent-ink px-3.5 font-body text-xs font-semibold text-paper no-underline shadow-[2px_2px_0_#000] hover:bg-ink"
                >
                  <FilePixelIcon size={12} />
                  <span>Download PDF</span>
                </a>
              )}
            </div>
          )}
        </div>
      </div>

      <p className="m-0 text-xs text-on-room-2">
        {sections.contact.availabilityNote}
      </p>
    </section>
  );
};
