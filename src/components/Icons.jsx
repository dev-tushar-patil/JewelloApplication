/* Custom stroke icons in the Lucide style, for concepts Lucide doesn't cover well. */

export function GoldBarsIcon({ size = 24, strokeWidth = 1.6, ...rest }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinejoin="round" strokeLinecap="round" aria-hidden="true" {...rest}>
      <path d="M2.5 20.5l1.6-5h6.8l1.6 5z" />
      <path d="M11.5 20.5l1.6-5h6.8l1.6 5z" />
      <path d="M7 15.5l1.6-5h6.8l1.6 5" />
      <path d="M19.5 2.5l.6 1.6 1.6.6-1.6.6-.6 1.6-.6-1.6-1.6-.6 1.6-.6z" />
    </svg>
  );
}

export function CoinStackIcon({ size = 24, strokeWidth = 1.6, fill = 'none', fillOpacity = 0, ...rest }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" aria-hidden="true" {...rest}>
      <ellipse cx="9" cy="6" rx="6" ry="2.5" fill={fill} fillOpacity={fillOpacity} />
      <path d="M3 6v4c0 1.4 2.7 2.5 6 2.5M15 6v3" />
      <path d="M3 10v4c0 1.4 2.7 2.5 6 2.5" />
      <ellipse cx="15" cy="13" rx="6" ry="2.5" fill={fill} fillOpacity={fillOpacity} />
      <path d="M9 13v5c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5v-5M9 15.5c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5" />
    </svg>
  );
}
