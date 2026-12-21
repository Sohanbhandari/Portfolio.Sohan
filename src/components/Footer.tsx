import React from 'react';
import { portfolioConfig } from '../config/portfolio';

export const Footer: React.FC = () => {
  const { identity, social, contact, footer, ctaLabels } = portfolioConfig;

  return (
    <footer className="relative z-10 flex flex-col gap-3 border-t border-room-line bg-room px-4 pt-6 pb-8 text-xs leading-[18px] text-on-room-2 sm:px-6 md:h-14 md:flex-row md:items-center md:justify-between md:gap-6 md:px-10 md:py-0 lg:px-14">
      <span>
        <span className="font-body text-[13px] font-semibold text-on-room">
          {identity.name}
        </span>{' '}
        · {identity.role} · © {footer.copyrightYear}
      </span>

      <span className="hidden lg:inline">{footer.tagline}</span>

      <nav aria-label="Footer links" className="flex flex-wrap gap-4 md:gap-5">
        {contact.email && (
          <a
            href={`mailto:${contact.email}`}
            className="text-accent-bright no-underline underline-offset-4 hover:underline"
          >
            Email
          </a>
        )}
        <a
          href={social.linkedin.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent-bright no-underline underline-offset-4 hover:underline"
        >
          {social.linkedin.label}
        </a>
        <a
          href={social.github.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent-bright no-underline underline-offset-4 hover:underline"
        >
          {social.github.label}
        </a>
        {contact.resumeUrl && (
          <a
            href={contact.resumeUrl}
            download="Sohan_Bhandari_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent-bright no-underline underline-offset-4 hover:underline"
          >
            Resume
          </a>
        )}
        <a
          href="#top"
          className="text-on-room no-underline underline-offset-4 hover:underline"
        >
          {ctaLabels.backToTop} ↑
        </a>
      </nav>
    </footer>
  );
};
