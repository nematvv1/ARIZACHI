export default function ScalesIllustration({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      <defs>
        <linearGradient id="scalesGradient" x1="0" y1="0" x2="240" y2="200" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#818cf8" />
          <stop offset="100%" stopColor="#e879f9" />
        </linearGradient>
      </defs>
      <line x1="120" y1="20" x2="120" y2="170" stroke="url(#scalesGradient)" strokeWidth="4" strokeLinecap="round" />
      <line x1="40" y1="55" x2="200" y2="55" stroke="url(#scalesGradient)" strokeWidth="4" strokeLinecap="round" />
      <circle cx="120" cy="20" r="8" fill="url(#scalesGradient)" />
      <rect x="96" y="168" width="48" height="10" rx="4" fill="url(#scalesGradient)" />

      <line x1="40" y1="55" x2="40" y2="95" stroke="url(#scalesGradient)" strokeWidth="3" opacity="0.7" />
      <path
        d="M14 95 Q40 130 66 95 Z"
        stroke="url(#scalesGradient)"
        strokeWidth="3"
        strokeLinejoin="round"
        fill="url(#scalesGradient)"
        fillOpacity="0.12"
      />

      <line x1="200" y1="55" x2="200" y2="95" stroke="url(#scalesGradient)" strokeWidth="3" opacity="0.7" />
      <path
        d="M174 95 Q200 130 226 95 Z"
        stroke="url(#scalesGradient)"
        strokeWidth="3"
        strokeLinejoin="round"
        fill="url(#scalesGradient)"
        fillOpacity="0.12"
      />
    </svg>
  );
}
