import React from 'react';

interface MacWindowProps {
  title: string;
  children: React.ReactNode;
  className?: string;
  bodyClassName?: string;
  onClose?: () => void;
  closeLabel?: string;
}

export const MacWindow: React.FC<MacWindowProps> = ({
  title,
  children,
  className = '',
  bodyClassName = '',
  onClose,
  closeLabel = 'Close window',
}) => {
  return (
    <div
      className={`border border-black bg-paper text-ink shadow-[3px_3px_0_#000] ${className}`}
    >
      <div className="flex h-6 items-center gap-2 border-b border-black bg-platinum px-2 select-none">
        {onClose ? (
          <button
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className="flex size-3.5 shrink-0 cursor-pointer items-center justify-center border border-black bg-paper hover:bg-ink hover:text-paper"
          >
            <span className="sr-only">{closeLabel}</span>
          </button>
        ) : (
          <span
            aria-hidden="true"
            className="size-3.5 shrink-0 border border-black bg-paper"
          />
        )}
        <div
          aria-hidden="true"
          className="mac-titlebar-stripes h-3 flex-1"
        />
        <span className="truncate bg-platinum px-1.5 font-display text-[11px] font-bold tracking-wide text-ink">
          {title}
        </span>
        <div
          aria-hidden="true"
          className="mac-titlebar-stripes h-3 flex-1"
        />
      </div>
      <div className={bodyClassName}>{children}</div>
    </div>
  );
};
