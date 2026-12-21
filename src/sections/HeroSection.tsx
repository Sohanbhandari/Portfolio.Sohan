import React from 'react';
import { portfolioConfig } from '../config/portfolio';
import { PixelDitherCanvas } from '../components/PixelDitherCanvas';
import { ArrowDownPixelIcon, ArrowRightPixelIcon } from '../components/PixelIcons';

interface HeroSectionProps {
  onExploreDesk: () => void;
  mobileDeskSlot: React.ReactNode;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreDesk,
  mobileDeskSlot,
}) => {
  const { identity, ctaLabels } = portfolioConfig;
  const nameParts = identity.name.split(' ');
  const firstName = nameParts[0] ?? identity.name;
  const restName = nameParts.slice(1).join(' ');

  return (
    <section
      id="top"
      aria-labelledby="hero-name"
      className="relative isolate flex min-w-0 max-w-full flex-col overflow-hidden border-b border-room-line md:min-h-[calc(100svh-40px)]"
    >
      {/* Mobile-only top desk preview; on desktop the persistent 3D desk sits in the right split column */}
      <div className="relative h-[280px] w-full min-w-0 shrink-0 overflow-hidden border-b border-room-line bg-room-2 sm:h-[340px] md:hidden">
        {mobileDeskSlot}
      </div>

      {/* Left split-screen hero panel */}
      <div className="relative flex min-w-0 flex-1 flex-col justify-between overflow-hidden bg-room px-5 py-7 sm:px-8 md:px-10 md:py-10 lg:px-12 lg:py-12">
        <PixelDitherCanvas variant="hero" density={1.0} />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-room/75 via-room/35 to-transparent"
        />

        <div className="relative z-10 my-auto flex flex-col gap-5 py-2 md:py-4">
          <div className="inline-flex items-center gap-2 text-xs text-on-room-2">
            <span
              aria-hidden="true"
              className="inline-block size-2 shrink-0 bg-accent-bright"
            />
            <span>{identity.statusBadge}</span>
          </div>

          <h1
            id="hero-name"
            className="m-0 font-display text-[44px] leading-[0.96] font-bold tracking-[-0.02em] text-on-room sm:text-[56px] lg:text-[64px] xl:text-[72px] xl:leading-[72px]"
          >
            <span className="block">{firstName}</span>
            {restName && <span className="block">{restName}</span>}
          </h1>

          <p className="m-0 max-w-[430px] text-sm leading-[24px] text-on-room-2 sm:text-[15px] sm:leading-[26px]">
            {identity.intro}
          </p>

          <div className="pt-1">
            <button
              type="button"
              onClick={onExploreDesk}
              className="inline-flex cursor-pointer items-center gap-2 border border-black bg-accent-ink px-4 py-2.5 font-body text-sm font-semibold text-paper shadow-[3px_3px_0_#000] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-accent active:translate-x-0 active:translate-y-0"
            >
              <span>{ctaLabels.heroPrimary}</span>
              <ArrowRightPixelIcon size={15} />
            </button>
          </div>
        </div>

        <a
          href="#work"
          className="relative z-10 mt-6 inline-flex w-fit items-center gap-2 text-xs text-on-room-2 no-underline transition-colors hover:text-accent-bright md:mt-0"
        >
          <ArrowDownPixelIcon size={14} className="text-accent-bright" />
          <span>{ctaLabels.scrollCue}</span>
        </a>
      </div>
    </section>
  );
};
