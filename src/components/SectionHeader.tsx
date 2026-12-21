import React from 'react';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  titleId: string;
  description?: string;
}

/** Shared retro section eyebrow, pixel display heading, and intro copy. */
export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  title,
  titleId,
  description,
}) => (
  <div className="flex flex-col gap-2.5">
    <span className="font-body text-xs font-semibold tracking-wider text-accent-bright">
      {eyebrow}
    </span>
    <h2
      id={titleId}
      className="m-0 font-display text-[30px] leading-[34px] font-bold tracking-[-0.01em] text-on-room md:text-[40px] md:leading-[44px]"
    >
      {title}
    </h2>
    {description && (
      <p className="m-0 max-w-[560px] text-sm leading-[24px] text-on-room-2 sm:text-base sm:leading-[26px]">
        {description}
      </p>
    )}
  </div>
);
