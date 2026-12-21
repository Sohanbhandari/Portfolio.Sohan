import React from 'react';

interface IconProps {
  className?: string;
  size?: number;
}

export const ArrowRightPixelIcon: React.FC<IconProps> = ({
  className = '',
  size = 16,
}) => (
  <svg
    aria-hidden="true"
    className={`shrink-0 pixel-crisp ${className}`}
    fill="currentColor"
    height={size}
    width={size}
    viewBox="0 0 24 24"
  >
    <path d="M4 11h12v-2h2v2h2v2h-2v2h-2v-2H4v-2zm10-4h2v2h-2V7zm-2-2h2v2h-2V5zm2 10h2v2h-2v-2zm-2 2h2v2h-2v-2z" />
  </svg>
);

export const ArrowDownPixelIcon: React.FC<IconProps> = ({
  className = '',
  size = 16,
}) => (
  <svg
    aria-hidden="true"
    className={`shrink-0 pixel-crisp ${className}`}
    fill="currentColor"
    height={size}
    width={size}
    viewBox="0 0 24 24"
  >
    <path d="M17 12v1h-2v2h-2V3h-2v12H9v-2H7v-1H5v3h2v2h2v2h1v1h1v1h2v-1h1v-1h1v-2h2v-2h2v-3h-2z" />
  </svg>
);

export const SoundOnPixelIcon: React.FC<IconProps> = ({
  className = '',
  size = 18,
}) => (
  <svg
    aria-hidden="true"
    className={`shrink-0 pixel-crisp ${className}`}
    fill="currentColor"
    height={size}
    width={size}
    viewBox="0 0 24 24"
  >
    <path d="M11 3h2v18h-2v-3H7v-2H3V8h4V6h4V3zm-2 5H7v2H5v4h2v2h2v2h2V6H9v2zm7 0h2v8h-2V8zm3-3h2v14h-2V5z" />
  </svg>
);

export const SoundOffPixelIcon: React.FC<IconProps> = ({
  className = '',
  size = 18,
}) => (
  <svg
    aria-hidden="true"
    className={`shrink-0 pixel-crisp ${className}`}
    fill="currentColor"
    height={size}
    width={size}
    viewBox="0 0 24 24"
  >
    <path d="M14 6v1h1v1h1v1h1v4h2V7h-1V6h-1V5h-1V4h-3V2h-2v4h3zm-1 13v-2H6v-1h1v-4H5v3H4v2H3v2h10zm1 1h-4v2h4v-2zm7 0v-2h-2v-2h-2v-2h-2v-2h-2v-2h-2V8H9V6H7V4H5V2H3V1H1v3h2v2h2v2h2v2h2v2h2v2h2v2h2v2h2v2h2v2h2v1h2v-3h-2z" />
  </svg>
);

export const MailPixelIcon: React.FC<IconProps> = ({
  className = '',
  size = 14,
}) => (
  <svg
    aria-hidden="true"
    className={`shrink-0 pixel-crisp ${className}`}
    fill="currentColor"
    height={size}
    width={size}
    viewBox="0 0 24 24"
  >
    <path d="M21 4V3H3v1H2v16h1v1h18v-1h1V4h-1zm-1 3h-1v1h-2v1h-2v1h-2v1h-2v-1H9V9H7V8H5V7H4V6h1V5h14v1h1v1zm0 11h-1v1H5v-1H4v-8h1v1h2v1h2v1h1v1h4v-1h1v-1h2v-1h2v-1h1v8z" />
  </svg>
);

export const FilePixelIcon: React.FC<IconProps> = ({
  className = '',
  size = 14,
}) => (
  <svg
    aria-hidden="true"
    className={`shrink-0 pixel-crisp ${className}`}
    fill="currentColor"
    height={size}
    width={size}
    viewBox="0 0 24 24"
  >
    <path d="M4 2h10v2h2v2h2v2h2v14H4V2zm2 2v16h12V10h-6V4H6zm8 0v4h4V6h-2V4h-2zm-6 8h8v2H8v-2zm0 4h8v2H8v-2z" />
  </svg>
);

export const FloppyPixelIcon: React.FC<IconProps> = ({
  className = '',
  size = 14,
}) => (
  <svg
    aria-hidden="true"
    className={`shrink-0 pixel-crisp ${className}`}
    fill="currentColor"
    height={size}
    width={size}
    viewBox="0 0 24 24"
  >
    <path d="M3 3h15v2h2v2h1v14H3V3zm2 2v14h14V8h-2V6h-2v4H7V5H5zm4 0v3h4V5H9zm-2 8h10v6H7v-6z" />
  </svg>
);

export const ExternalPixelIcon: React.FC<IconProps> = ({
  className = '',
  size = 14,
}) => (
  <svg
    aria-hidden="true"
    className={`shrink-0 pixel-crisp ${className}`}
    fill="currentColor"
    height={size}
    width={size}
    viewBox="0 0 24 24"
  >
    <path d="M14 4h6v6h-2V7h-2v2h-2v2h-2v2h-2v-2h2V9h2V7h2V6h-3V4zM4 6h7v2H6v10h10v-5h2v7H4V6z" />
  </svg>
);

export const ClosePixelIcon: React.FC<IconProps> = ({
  className = '',
  size = 16,
}) => (
  <svg
    aria-hidden="true"
    className={`shrink-0 pixel-crisp ${className}`}
    fill="currentColor"
    height={size}
    width={size}
    viewBox="0 0 24 24"
  >
    <path d="M5 5h3v3H5V5zm3 3h3v3H8V8zm3 3h2v2h-2v-2zm3-3h3v3h-3V8zm3-3h3v3h-3V5zm-9 9h3v3H8v-3zm-3 3h3v3H5v-3zm9-3h3v3h-3v-3zm3 3h3v3h-3v-3z" />
  </svg>
);
