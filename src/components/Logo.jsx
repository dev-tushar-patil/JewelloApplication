export function Sparkle({ size = 28, className = '' }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <defs>
        <linearGradient id="spk" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8f4fbf" />
          <stop offset="1" stopColor="#4a1769" />
        </linearGradient>
      </defs>
      <path
        d="M20 2c1.3 9.6 4.2 15.5 18 18-13.8 2.5-16.7 8.4-18 18-1.3-9.6-4.2-15.5-18-18 13.8-2.5 16.7-8.4 18-18z"
        fill="none"
        stroke="url(#spk)"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Logo({ size = 'md', ornament = false }) {
  return (
    <div className={`logo logo-${size}`}>
      <div className="logo-row">
        <Sparkle className="logo-star" />
        <span className="logo-word">Jwello</span>
      </div>
      {ornament && (
        <div className="logo-ornament" aria-hidden="true">
          <span /> <i /> <span />
        </div>
      )}
    </div>
  );
}
