// Inline thin-line icon set — hand-authored, same stroke weight (1.5),
// 24x24 viewBox, stroke currentColor, rounded caps/joins. No external lib.
// Usage: <Icon name="envelope" size={22} className="svc__icon" />

const PATHS = {
  // services
  envelope: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3.5 7l8.5 6 8.5-6" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M15.5 8.5L13.5 13.5L8.5 15.5L10.5 10.5Z" />
    </>
  ),
  gem: (
    <>
      <path d="M7 4h10l4 5-9 11-9-11Z" />
      <path d="M3 9h18M7 4l2.5 5L12 20l2.5-11L17 4" />
    </>
  ),
  percent: (
    <>
      <path d="M19 5L5 19" />
      <circle cx="6.5" cy="6.5" r="2.5" />
      <circle cx="17.5" cy="17.5" r="2.5" />
    </>
  ),
  flag: (
    <>
      <path d="M6 21V4" />
      <path d="M6 4c3-1.6 5.5 1.6 9 0" />
      <path d="M6 4c3 1.6 5.5-1.6 9 0v6c-3 1.6-5.5-1.6-9 0" />
    </>
  ),
  arch: (
    <>
      <path d="M4 21V10a8 8 0 0 1 16 0v11" />
      <path d="M4 21h16" />
      <path d="M12 21v-8" />
    </>
  ),
  route: (
    <>
      <circle cx="5" cy="19" r="2.5" />
      <circle cx="19" cy="5" r="2.5" />
      <path d="M7.5 19h6a4 4 0 0 0 4-4V9.5" />
      <path d="M16.5 13.5L19 11l2.5 2.5" />
    </>
  ),
  cup: (
    <>
      <path d="M5 8h11v5a5.5 5.5 0 0 1-5.5 5.5h-.5A5.5 5.5 0 0 1 5 13Z" />
      <path d="M16 9.5h2a2.5 2.5 0 0 1 0 5h-2" />
      <path d="M7 4.5v1.8M10.5 4v2.3M14 4.5v1.8" />
      <path d="M4.5 21h12" />
    </>
  ),
  speaker: (
    <>
      <rect x="5" y="3" width="14" height="18" rx="2.5" />
      <circle cx="12" cy="14.5" r="3.5" />
      <circle cx="12" cy="8" r="1" />
    </>
  ),
  bulb: (
    <>
      <path d="M9 18h6M10 21h4" />
      <path d="M12 3a6 6 0 0 0-3.5 10.9c.8.6 1.3 1.4 1.5 2.4V16h4v-.7c.2-1 .7-1.8 1.5-2.4A6 6 0 0 0 12 3Z" />
    </>
  ),
  sparkle: (
    <>
      <path d="M12 3l1.8 5.7L19.5 10l-5.7 1.8L12 17.5l-1.8-5.7L4.5 10l5.7-1.3Z" transform="translate(1.5 -0.5)" />
      <path d="M18.5 15.5l.7 2.1 2.1.7-2.1.7-.7 2.1-.7-2.1-2.1-.7 2.1-.7Z" />
    </>
  ),
  camera: (
    <>
      <path d="M4 8h3l1.5-2.5h7L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z" />
      <circle cx="12" cy="13.5" r="3.5" />
    </>
  ),
  // shared
  star: (
    <path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.1 5.9-.8Z" />
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 2" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
      <path d="M16 4.5a3.5 3.5 0 0 1 0 7M17.5 14.2c2.1.8 3.5 2.6 3.5 4.8" />
    </>
  ),
  chat: (
    <>
      <path d="M4 5h16v11H9l-5 4V5Z" />
      <path d="M8 9h8M8 12h5" />
    </>
  ),
  instagram: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="4.5" />
      <circle cx="12" cy="12" r="3.5" />
      <circle cx="16.8" cy="7.2" r="0.5" fill="currentColor" stroke="none" />
    </>
  ),
  arrow: (
    <path d="M4 12h16M14.5 6.5L20 12l-5.5 5.5" />
  ),
};

export default function Icon({ name, size = 24, className, style }) {
  const paths = PATHS[name];
  if (!paths) return null;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
      style={style}
    >
      {paths}
    </svg>
  );
}
