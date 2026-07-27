export default function DocumentIllustration({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      <defs>
        <linearGradient id="docGradient" x1="0" y1="0" x2="220" y2="220" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#818cf8" />
          <stop offset="100%" stopColor="#e879f9" />
        </linearGradient>
      </defs>
      <rect x="40" y="20" width="120" height="160" rx="10" stroke="url(#docGradient)" strokeWidth="4" fill="url(#docGradient)" fillOpacity="0.06" />
      <line x1="60" y1="55" x2="140" y2="55" stroke="url(#docGradient)" strokeWidth="4" strokeLinecap="round" />
      <line x1="60" y1="78" x2="140" y2="78" stroke="url(#docGradient)" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
      <line x1="60" y1="101" x2="120" y2="101" stroke="url(#docGradient)" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
      <circle cx="100" cy="140" r="18" stroke="url(#docGradient)" strokeWidth="3" />
      <path d="M92 140 L98 146 L110 132" stroke="url(#docGradient)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />

      <g transform="rotate(35 165 60)">
        <rect x="155" y="30" width="10" height="70" rx="4" fill="url(#docGradient)" />
        <rect x="152" y="95" width="16" height="14" rx="3" fill="url(#docGradient)" fillOpacity="0.5" />
      </g>
    </svg>
  );
}
