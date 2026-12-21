import React, { useEffect, useRef, useState } from 'react';
import { portfolioConfig } from '../config/portfolio';
import {
  ArrowRightPixelIcon,
  ClosePixelIcon,
  ExternalPixelIcon,
  SoundOffPixelIcon,
  SoundOnPixelIcon,
} from './PixelIcons';

interface HeaderProps {
  activeSection: string;
  soundEnabled: boolean;
  onToggleSound: () => void;
  exploreMode: boolean;
  onToggleExploreMode: () => void;
  onExitExplore?: () => void;
  onOpenResumeNotice: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeSection,
  soundEnabled,
  onToggleSound,
  exploreMode,
  onToggleExploreMode,
  onExitExplore,
  onOpenResumeNotice,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuBtnRef = useRef<HTMLButtonElement | null>(null);
  const { identity, navigation, contact } = portfolioConfig;

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
    if (exploreMode) onExitExplore?.();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-black bg-platinum text-ink">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-1 focus:left-2 focus:z-50 focus:border focus:border-black focus:bg-paper focus:px-3 focus:py-1 focus:font-display focus:text-xs focus:font-bold focus:text-ink"
      >
        Skip to content
      </a>

      <div className="flex h-12 items-center justify-between px-3 md:h-10 md:px-4">
        <div className="flex h-full min-w-0 items-center gap-3 lg:gap-5">
          <a
            href="#top"
            onClick={handleNavClick}
            className="flex shrink-0 items-center gap-2 text-ink no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
          >
            <span
              aria-hidden="true"
              className="flex size-6 items-center justify-center border border-black bg-paper font-display text-[10px] font-bold"
            >
              {identity.monogram}
            </span>
            <span className="font-display text-sm font-bold tracking-tight whitespace-nowrap">
              {identity.name}
            </span>
          </a>

          <nav aria-label="Primary" className="hidden h-full md:block">
            <ul className="m-0 flex h-full list-none p-0">
              {navigation.items.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id} className="flex">
                    <a
                      href={item.href}
                      onClick={handleNavClick}
                      className={`flex items-center px-3 font-body text-[13px] font-semibold no-underline transition-colors ${
                        isActive
                          ? 'text-ink underline decoration-accent-ink decoration-2 underline-offset-4 hover:bg-ink hover:text-paper'
                          : 'text-ink hover:bg-ink hover:text-paper'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        <div className="hidden shrink-0 items-center gap-2.5 md:flex lg:gap-3">
          {contact.resumeUrl ? (
            <a
              href={contact.resumeUrl}
              download="Sohan_Bhandari_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-body text-[13px] font-semibold text-ink underline decoration-accent-ink decoration-2 underline-offset-4 hover:decoration-ink"
            >
              {navigation.resumeLabel}
              <ExternalPixelIcon size={12} />
            </a>
          ) : (
            <button
              type="button"
              onClick={onOpenResumeNotice}
              className="cursor-pointer border-0 bg-transparent p-0 font-body text-[13px] font-semibold text-ink underline decoration-accent-ink decoration-2 underline-offset-4 hover:decoration-ink"
              title="Resume link configurable in portfolio.ts"
            >
              {navigation.resumeLabel}
            </button>
          )}

          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Turn sound off' : 'Turn sound on'}
            aria-pressed={soundEnabled}
            className="flex h-7 w-8 cursor-pointer items-center justify-center border border-black bg-paper text-ink transition-colors hover:bg-ink hover:text-paper"
          >
            {soundEnabled ? (
              <SoundOnPixelIcon size={17} />
            ) : (
              <SoundOffPixelIcon size={17} />
            )}
          </button>

          <button
            type="button"
            onClick={onToggleExploreMode}
            aria-pressed={exploreMode}
            className={`inline-flex h-7 cursor-pointer items-center gap-1.5 border border-black px-2.5 font-body text-xs font-semibold transition-colors ${
              exploreMode
                ? 'bg-ink text-paper'
                : 'bg-accent-ink text-paper hover:bg-accent'
            }`}
          >
            <span>
              {exploreMode
                ? navigation.exitDeskLabel
                : navigation.exploreDeskLabel}
            </span>
            <ArrowRightPixelIcon size={13} />
          </button>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Turn sound off' : 'Turn sound on'}
            aria-pressed={soundEnabled}
            className="flex h-9 w-9 cursor-pointer items-center justify-center border border-black bg-paper text-ink"
          >
            {soundEnabled ? (
              <SoundOnPixelIcon size={16} />
            ) : (
              <SoundOffPixelIcon size={16} />
            )}
          </button>

          <button
            ref={menuBtnRef}
            type="button"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="flex h-9 min-w-[72px] cursor-pointer items-center justify-center gap-1.5 border border-black bg-paper px-3 font-display text-xs font-bold text-ink aria-expanded:bg-ink aria-expanded:text-paper"
          >
            {mobileMenuOpen ? (
              <>
                <ClosePixelIcon size={12} />
                <span>Close</span>
              </>
            ) : (
              <span>Menu</span>
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="border-t border-black bg-paper px-4 py-3 md:hidden"
        >
          <ul className="m-0 flex list-none flex-col gap-1 p-0">
            {navigation.items.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  onClick={handleNavClick}
                  className={`block border border-transparent px-2.5 py-2 font-display text-sm font-bold no-underline ${
                    activeSection === item.id
                      ? 'border-black bg-accent-ink text-paper'
                      : 'text-ink hover:border-black hover:bg-platinum'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-black/20 pt-3">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onToggleExploreMode();
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 border border-black bg-accent-ink px-3 py-1.5 font-display text-xs font-bold text-paper"
            >
              <span>
                {exploreMode
                  ? navigation.exitDeskLabel
                  : navigation.exploreDeskLabel}
              </span>
              <ArrowRightPixelIcon size={12} />
            </button>

            {contact.resumeUrl ? (
              <a
                href={contact.resumeUrl}
                download="Sohan_Bhandari_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleNavClick}
                className="inline-flex items-center gap-1 border border-black bg-platinum px-3 py-1.5 font-body text-xs font-semibold text-ink no-underline"
              >
                {navigation.resumeLabel}
              </a>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenResumeNotice();
                }}
                className="cursor-pointer border border-black bg-platinum px-3 py-1.5 font-display text-xs font-bold text-ink"
              >
                {navigation.resumeLabel}
              </button>
            )}
          </div>
        </nav>
      )}
    </header>
  );
};
