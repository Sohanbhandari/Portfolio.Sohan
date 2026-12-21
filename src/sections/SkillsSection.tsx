import React, { useMemo } from 'react';
import { portfolioConfig, type SkillItem } from '../config/portfolio';
import { MacWindow } from '../components/MacWindow';
import { SectionHeader } from '../components/SectionHeader';

interface SkillsSectionProps {
  selectedSkill: SkillItem;
  onSelectSkill: (skill: SkillItem) => void;
}

export const SkillsSection: React.FC<SkillsSectionProps> = ({
  selectedSkill,
  onSelectSkill,
}) => {
  const { sections, skills } = portfolioConfig;
  const allItems = useMemo(
    () => skills.flatMap((group) => group.items),
    [skills]
  );

  const handleCycleNext = () => {
    const idx = allItems.findIndex((s) => s.name === selectedSkill.name);
    const next = allItems[(idx + 1) % allItems.length];
    if (next) onSelectSkill(next);
  };

  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="flex scroll-mt-12 flex-col gap-7 border-t border-room-line px-4 py-12 sm:px-6 md:gap-8 md:px-10 md:py-16 lg:px-12"
    >
      <SectionHeader
        eyebrow={sections.skills.eyebrow}
        title={sections.skills.title}
        titleId="skills-title"
        description={sections.skills.description}
      />

      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-7">
        <div className="flex min-w-0 flex-1 flex-col gap-4">
          {skills.map((group) => (
            <div key={group.id} className="flex flex-col gap-2">
              <h3 className="m-0 font-body text-[12px] font-medium text-on-room-2">
                {group.label}
              </h3>
              <ul
                aria-label={group.label}
                className="m-0 flex list-none flex-wrap gap-2 p-0"
              >
                {group.items.map((item) => {
                  const active = selectedSkill.name === item.name;
                  return (
                    <li key={item.name} className="flex">
                      <button
                        type="button"
                        aria-pressed={active}
                        onClick={() => onSelectSkill(item)}
                        className={`flex h-7 cursor-pointer items-center gap-1.5 border border-black px-2.5 font-body text-xs font-semibold transition-colors ${
                          active
                            ? 'bg-accent-ink text-paper shadow-[2px_2px_0_#000]'
                            : 'bg-platinum text-ink hover:bg-paper'
                        }`}
                      >
                        <img
                          src={active ? item.crtIcon : item.icon}
                          alt=""
                          aria-hidden="true"
                          loading="lazy"
                          className="size-3.5 shrink-0 object-contain"
                          style={active ? { imageRendering: 'pixelated' } : undefined}
                        />
                        <span>{item.name}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <MacWindow
          title={sections.skills.windowTitle}
          className="w-full max-w-[232px] shrink-0 shadow-none outline outline-1 outline-room-line"
          bodyClassName="bg-paper text-ink"
        >
          <div className="flex flex-col items-center justify-center bg-room px-3 py-4 text-on-room crt-scanlines">
            <img
              src={selectedSkill.crtIcon}
              alt={`${selectedSkill.name} retro Macintosh CRT pixel logo`}
              className="h-24 w-24 object-contain"
              style={{ imageRendering: 'pixelated' }}
            />
            <span className="mt-2 font-display text-[10px] tracking-widest text-on-room-2 uppercase">
              {selectedSkill.category}
            </span>
          </div>

          <div className="flex flex-col gap-2 border-t border-black p-3">
            <div className="flex items-center justify-between gap-2">
              <span className="font-display text-sm font-bold text-ink">
                {selectedSkill.name}
              </span>
              <button
                type="button"
                onClick={handleCycleNext}
                className="cursor-pointer border border-black bg-platinum px-2 py-0.5 font-display text-[11px] font-bold text-ink hover:bg-ink hover:text-paper"
              >
                Click ›
              </button>
            </div>
            <p className="m-0 text-xs leading-[18px] text-ink-2">
              {selectedSkill.summary}
            </p>
          </div>
        </MacWindow>
      </div>
    </section>
  );
};
