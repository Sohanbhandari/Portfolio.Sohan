import React, { useState } from 'react';
import { portfolioConfig, type PlaygroundEntry } from '../config/portfolio';
import { MacWindow } from '../components/MacWindow';
import { SectionHeader } from '../components/SectionHeader';
import { ArrowRightPixelIcon } from '../components/PixelIcons';

interface PlaygroundSectionProps {
  onSelectSlot?: (entry: PlaygroundEntry) => void;
}

const CartridgeArt: React.FC<{ entry: PlaygroundEntry }> = ({ entry }) => (
  <div
    className="relative flex h-[62px] w-full flex-col justify-between overflow-hidden border border-black p-2 text-paper crt-scanlines"
    style={{ backgroundColor: entry.cartridgeTone }}
  >
    <div className="flex items-center justify-between text-[9px] font-bold tracking-wider uppercase">
      <span>{entry.slot}</span>
      <span
        className="border border-black px-1 py-px text-[8px] text-ink"
        style={{ backgroundColor: entry.accentTone }}
      >
        SLOT
      </span>
    </div>
    <div className="flex items-end justify-between gap-2">
      <span className="font-display text-[11px] font-bold tracking-wide text-paper uppercase">
        LAB MODULE
      </span>
      <div aria-hidden="true" className="flex gap-0.5">
        <span className="h-2.5 w-1 bg-paper/40" />
        <span className="h-2.5 w-1 bg-paper/70" />
        <span className="h-2.5 w-1" style={{ backgroundColor: entry.accentTone }} />
      </div>
    </div>
  </div>
);

export const PlaygroundSection: React.FC<PlaygroundSectionProps> = ({
  onSelectSlot,
}) => {
  const { sections, playground } = portfolioConfig;
  const [activeSlot, setActiveSlot] = useState<PlaygroundEntry | null>(null);

  const handleInspect = (entry: PlaygroundEntry) => {
    setActiveSlot((prev) => (prev?.id === entry.id ? null : entry));
    onSelectSlot?.(entry);
  };

  return (
    <section
      id="playground"
      aria-labelledby="play-title"
      className="flex scroll-mt-12 flex-col gap-7 border-t border-room-line px-4 py-12 sm:px-6 md:gap-8 md:px-10 md:py-16 lg:px-12"
    >
      <SectionHeader
        eyebrow={sections.playground.eyebrow}
        title={sections.playground.title}
        titleId="play-title"
        description={sections.playground.description}
      />

      <ul
        aria-label="Configurable playground experiment slots"
        className="m-0 flex list-none flex-col gap-3.5 p-0"
      >
        {playground.map((entry) => {
          const isOpen = activeSlot?.id === entry.id;
          return (
            <li
              key={entry.id}
              className="border border-black bg-paper text-ink outline outline-1 outline-room-line"
            >
              <div className="flex flex-col sm:grid sm:grid-cols-[152px_minmax(0,1fr)_auto] sm:items-center md:flex md:flex-col md:items-stretch lg:grid lg:items-center">
                <div className="self-stretch border-b border-black bg-platinum p-2 sm:border-r sm:border-b-0 md:border-r-0 md:border-b lg:border-r lg:border-b-0">
                  <CartridgeArt entry={entry} />
                </div>

                <div className="flex min-w-0 flex-col justify-center gap-1 self-stretch border-t-[6px] border-accent-ink px-4 py-3 sm:border-t-0 sm:border-l-[6px] md:border-t-[6px] md:border-l-0 lg:border-t-0 lg:border-l-[6px]">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="m-0 font-display text-[17px] leading-6 font-bold text-ink">
                      {entry.title}
                    </h3>
                    <span className="border border-black bg-paper-2 px-1.5 py-px font-body text-[9px] font-semibold text-ink-2 uppercase">
                      {entry.statusLabel}
                    </span>
                  </div>
                  <p className="m-0 text-[13px] leading-[19px] text-ink-2">
                    {entry.description}
                  </p>
                </div>

                <div className="px-4 pb-3 sm:py-0 sm:pr-4 sm:pl-2 md:pb-3 md:pl-4 lg:py-0 lg:pr-4 lg:pl-2">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => handleInspect(entry)}
                    className={`inline-flex h-7 cursor-pointer items-center gap-1.5 border border-black px-3 font-body text-xs font-semibold whitespace-nowrap shadow-[2px_2px_0_#000] transition-colors ${
                      isOpen
                        ? 'bg-accent-ink text-paper'
                        : 'bg-platinum text-ink hover:bg-ink hover:text-paper'
                    }`}
                  >
                    <ArrowRightPixelIcon size={11} />
                    <span>{sections.playground.inspectLabel}</span>
                  </button>
                </div>
              </div>

              {isOpen && (
                <div className="border-t border-black bg-paper-2 p-3">
                  <MacWindow
                    title={`${entry.id}.cfg`}
                    onClose={() => setActiveSlot(null)}
                    closeLabel="Close slot preview"
                    className="shadow-none"
                    bodyClassName="bg-room p-3.5 text-on-room"
                  >
                    <div className="flex flex-col gap-2 text-xs">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-display font-bold text-accent-bright">
                          {entry.slot} · {entry.title}
                        </span>
                        <span className="border border-room-line bg-room-2 px-2 py-0.5 text-[10px] text-on-room-2">
                          {entry.statusLabel}
                        </span>
                      </div>
                      <p className="m-0 text-on-room">
                        Planned focus: {entry.plannedFocus}
                      </p>
                      <p className="m-0 text-[11px] text-on-room-2">
                        Config path: <code>{entry.configurableHint}</code>
                      </p>
                    </div>
                  </MacWindow>
                </div>
              )}
            </li>
          );
        })}
      </ul>

      <p className="m-0 text-xs leading-relaxed text-on-room-2">
        {sections.playground.footerNote}
      </p>
    </section>
  );
};
