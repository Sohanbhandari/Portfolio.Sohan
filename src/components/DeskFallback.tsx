import React from 'react';
import { portfolioConfig } from '../config/portfolio';

interface DeskFallbackProps {
  activeSection: string;
  activeProjectId: string | null;
  reason?: 'mobile' | 'no-webgl' | 'error';
  onOpenExplore?: () => void;
}

export const DeskFallback: React.FC<DeskFallbackProps> = ({
  activeSection,
  activeProjectId,
  reason = 'no-webgl',
  onOpenExplore,
}) => {
  const activeProject = portfolioConfig.projects.find(
    (p) => p.id === activeProjectId
  );

  return (
    <div className="relative flex size-full min-w-0 max-w-full flex-col items-center justify-center overflow-hidden bg-[#1b1511] select-none">
      {/* Warm workshop backdrop */}
      <svg
        role="img"
        aria-label="Late-90s Macintosh workshop desk illustration with beige Macintosh computer, CRT display, green cutting mat, keyboard, mouse, floppy disks, handheld console, and framed posters"
        viewBox="0 0 800 520"
        className="block size-full max-w-full"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <radialGradient id="lampGlow" cx="35%" cy="22%" r="70%">
            <stop offset="0%" stopColor="#f3c77a" stopOpacity="0.42" />
            <stop offset="55%" stopColor="#9c6a43" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#17120e" stopOpacity="0.95" />
          </radialGradient>
        </defs>

        {/* Wall */}
        <rect width="800" height="310" fill="#7c5d46" />
        <rect width="800" height="310" fill="url(#lampGlow)" />

        {/* Framed posters */}
        <g>
          <rect x="145" y="18" width="128" height="148" fill="#171513" stroke="#000" strokeWidth="4" />
          <rect x="155" y="28" width="108" height="128" fill="#efeae0" />
          <rect x="166" y="42" width="86" height="62" fill="#007070" />
          <rect x="180" y="56" width="58" height="34" fill="#f3c77a" />
          <rect x="166" y="114" width="64" height="8" fill="#111" />
          <rect x="166" y="128" width="44" height="6" fill="#4a4744" />

          <rect x="330" y="16" width="136" height="146" fill="#171513" stroke="#000" strokeWidth="4" />
          <rect x="340" y="26" width="116" height="126" fill="#f7f4ea" />
          <rect x="355" y="44" width="86" height="12" fill="#111" />
          <rect x="355" y="68" width="86" height="36" fill="#c95b2b" />
          <rect x="355" y="114" width="72" height="8" fill="#007070" />

          <rect x="520" y="18" width="128" height="148" fill="#171513" stroke="#000" strokeWidth="4" />
          <rect x="530" y="28" width="108" height="128" fill="#111" />
          <rect x="546" y="46" width="76" height="58" fill="#b3261e" />
          <rect x="560" y="60" width="48" height="30" fill="#f7f4ea" />
          <rect x="546" y="116" width="76" height="10" fill="#5fb8b8" />
        </g>

        {/* Left CRT TV on shelf */}
        <rect x="18" y="88" width="96" height="130" fill="#2c1d13" stroke="#000" strokeWidth="3" />
        <rect x="26" y="98" width="80" height="72" fill="#111a2b" stroke="#000" strokeWidth="2" />
        <text x="66" y="138" textAnchor="middle" fill="#5fb8b8" fontFamily="monospace" fontSize="14" fontWeight="bold">
          SYS
        </text>
        <rect x="18" y="218" width="104" height="62" fill="#9c7852" stroke="#000" strokeWidth="2" />

        {/* Desk Wood Surface */}
        <rect x="0" y="275" width="800" height="245" fill="#412817" />
        <line x1="0" y1="275" x2="800" y2="275" stroke="#000" strokeWidth="3" />

        {/* Green Cutting Mat */}
        <polygon points="105,335 725,335 775,515 55,515" fill="#1f6b53" stroke="#0d3a2c" strokeWidth="3" />
        <g stroke="#8ad4b8" strokeOpacity="0.35" strokeWidth="1">
          <line x1="170" y1="335" x2="135" y2="515" />
          <line x1="250" y1="335" x2="230" y2="515" />
          <line x1="330" y1="335" x2="325" y2="515" />
          <line x1="410" y1="335" x2="410" y2="515" />
          <line x1="490" y1="335" x2="500" y2="515" />
          <line x1="570" y1="335" x2="595" y2="515" />
          <line x1="650" y1="335" x2="685" y2="515" />
          <line x1="92" y1="380" x2="738" y2="380" />
          <line x1="78" y1="435" x2="754" y2="435" />
          <line x1="62" y1="490" x2="768" y2="490" />
        </g>

        {/* Retro SNES-style Console & Controller */}
        <rect x="70" y="255" width="118" height="72" rx="4" fill="#c4beb3" stroke="#000" strokeWidth="2.5" />
        <rect x="92" y="268" width="74" height="16" fill="#77716a" stroke="#000" strokeWidth="1.5" />
        <rect x="112" y="346" width="84" height="26" rx="10" fill="#d8d2c7" stroke="#000" strokeWidth="2" />
        <rect x="124" y="355" width="14" height="6" fill="#222" />
        <circle cx="176" cy="355" r="3" fill="#007070" />
        <circle cx="183" cy="361" r="3" fill="#b3261e" />

        {/* Rubik's Cube */}
        <g transform="translate(230,276)">
          <rect width="38" height="38" fill="#111" stroke="#000" strokeWidth="2" />
          <rect x="3" y="3" width="9" height="9" fill="#d1382c" />
          <rect x="14" y="3" width="9" height="9" fill="#d1382c" />
          <rect x="25" y="3" width="9" height="9" fill="#f7f4ea" />
          <rect x="3" y="14" width="9" height="9" fill="#2463a6" />
          <rect x="14" y="14" width="9" height="9" fill="#f3c77a" />
          <rect x="25" y="14" width="9" height="9" fill="#d1382c" />
          <rect x="3" y="25" width="9" height="9" fill="#f7f4ea" />
          <rect x="14" y="25" width="9" height="9" fill="#2463a6" />
          <rect x="25" y="25" width="9" height="9" fill="#2f855a" />
        </g>

        {/* Beige Macintosh Classic */}
        <g transform="translate(310,122)">
          <rect x="0" y="0" width="190" height="218" rx="6" fill="#d4cab7" stroke="#000" strokeWidth="3" />
          <rect x="14" y="16" width="162" height="122" rx="4" fill="#b8ae99" stroke="#000" strokeWidth="2" />
          {/* CRT Screen */}
          <rect x="24" y="26" width="142" height="102" rx="3" fill="#267373" stroke="#000" strokeWidth="2" />
          <rect x="24" y="26" width="142" height="11" fill="#f7f4ea" />
          <rect x="32" y="45" width="18" height="16" fill="#f7f4ea" stroke="#000" strokeWidth="1" />
          <rect x="32" y="68" width="18" height="16" fill="#f7f4ea" stroke="#000" strokeWidth="1" />
          <rect x="64" y="48" width="88" height="58" fill="#f7f4ea" stroke="#000" strokeWidth="1.5" />
          <rect x="64" y="48" width="88" height="10" fill="#007070" />
          <text x="108" y="76" textAnchor="middle" fill="#111" fontFamily="monospace" fontSize="9" fontWeight="bold">
            {activeProject ? activeProject.floppyLabel : 'SOHAN.OS'}
          </text>
          <text x="108" y="92" textAnchor="middle" fill="#007070" fontFamily="monospace" fontSize="8">
            {activeSection.toUpperCase()}
          </text>
          {/* Floppy Drive Slot */}
          <rect x="102" y="156" width="66" height="6" fill="#222" />
          <rect x="14" y="176" width="12" height="12" fill="#007070" stroke="#000" strokeWidth="1" />
        </g>

        {/* Mechanical Keyboard */}
        <g transform="translate(222,360)">
          <polygon points="10,0 340,0 356,96 -6,96" fill="#d4cab7" stroke="#000" strokeWidth="3" />
          <polygon points="22,12 328,12 340,80 10,80" fill="#9e937f" stroke="#000" strokeWidth="1.5" />
          <rect x="80" y="62" width="160" height="12" fill="#bfb5a2" stroke="#000" strokeWidth="1" />
        </g>

        {/* Mouse */}
        <rect x="615" y="385" width="48" height="68" rx="4" fill="#d4cab7" stroke="#000" strokeWidth="2.5" />
        <rect x="622" y="392" width="34" height="22" fill="#bfb5a2" stroke="#000" strokeWidth="1.5" />

        {/* Orange Floppy Disk Holder */}
        <g transform="translate(612,238)">
          <rect x="0" y="42" width="84" height="42" fill="#d46a28" stroke="#000" strokeWidth="2.5" />
          <rect x="8" y="8" width="64" height="50" fill="#181818" stroke="#000" strokeWidth="2" />
          <rect x="20" y="8" width="28" height="16" fill="#c0c0c0" />
          <rect x="14" y="28" width="52" height="24" fill="#f7f4ea" />
        </g>

        {/* Yellow Handheld Console */}
        <g transform="translate(662,402) rotate(-14)">
          <rect width="74" height="114" rx="6" fill="#d9b744" stroke="#000" strokeWidth="2.5" />
          <rect x="10" y="10" width="54" height="46" fill="#2a2c29" stroke="#000" strokeWidth="1.5" />
          <rect x="16" y="16" width="42" height="34" fill="#6b7a40" />
          <rect x="14" y="72" width="18" height="6" fill="#111" />
          <rect x="20" y="66" width="6" height="18" fill="#111" />
          <circle cx="52" cy="74" r="4" fill="#9c2754" />
          <circle cx="62" cy="68" r="4" fill="#9c2754" />
        </g>

        {/* Cassette Tape */}
        <g transform="translate(300,468) rotate(-4)">
          <rect width="98" height="52" rx="3" fill="#1c1c1c" stroke="#000" strokeWidth="2" />
          <rect x="10" y="8" width="78" height="24" fill="#d46a28" />
          <circle cx="34" cy="20" r="6" fill="#f7f4ea" />
          <circle cx="64" cy="20" r="6" fill="#f7f4ea" />
        </g>
      </svg>

      {reason !== 'mobile' && (
        <div className="absolute right-3 bottom-3 border border-black bg-paper/95 px-2.5 py-1 font-display text-[11px] font-bold text-ink">
          2D Fallback Mode (WebGL unavailable)
        </div>
      )}

      {reason === 'mobile' && onOpenExplore && (
        <button
          type="button"
          onClick={onOpenExplore}
          className="absolute right-3 bottom-3 cursor-pointer border border-black bg-paper px-3 py-1.5 font-display text-xs font-bold text-ink shadow-[2px_2px_0_#000] hover:bg-accent-ink hover:text-paper"
        >
          Launch 3D Desk
        </button>
      )}
    </div>
  );
};
