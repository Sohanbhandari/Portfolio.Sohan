import React from 'react';

interface DeskLoaderProps {
  label?: string;
}

/** Animated Macintosh System 7 boot overlay shown while WebGL scene initializes (replaces static SVG flash on reload). */
export const DeskLoader: React.FC<DeskLoaderProps> = ({
  label = 'Initializing workshop desk...',
}) => (
  <div
    role="status"
    aria-live="polite"
    aria-label={label}
    className="flex size-full flex-col items-center justify-center bg-[#140f0c] p-6 select-none"
  >
    <div className="w-full max-w-[290px] border-2 border-black bg-paper text-ink shadow-[4px_4px_0_#000]">
      <div className="flex h-6 items-center gap-2 border-b border-black bg-platinum px-2">
        <div className="h-2.5 flex-1 mac-titlebar-stripes" />
        <span className="bg-platinum px-1.5 font-body text-[10px] font-bold tracking-wider text-ink uppercase">
          boot.sys
        </span>
        <div className="h-2.5 flex-1 mac-titlebar-stripes" />
      </div>

      <div className="flex flex-col gap-3 bg-room p-4 text-on-room crt-scanlines">
        <div className="flex items-center justify-between text-[11px]">
          <span className="font-bold text-accent-bright">MACINTOSH OS // 97</span>
          <span className="animate-pulse text-lamp">● BOOT</span>
        </div>

        <div className="space-y-1 text-[11px] leading-snug text-on-room-2">
          <div>&gt; mount 3.5&quot; disks [7/7]</div>
          <div>&gt; {label}</div>
        </div>

        <div className="h-3.5 w-full overflow-hidden border border-black bg-room-2 p-0.5">
          <div className="mac-boot-bar h-full w-2/5 bg-accent-bright" />
        </div>
      </div>
    </div>
  </div>
);
