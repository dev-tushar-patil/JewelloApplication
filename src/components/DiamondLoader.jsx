/**
 * Jwello loading indicator: an outlined diamond that fills from bottom to top
 * with a lavender→purple gradient and a soft glow, looping while content loads.
 * Pure SVG + CSS, no animation libraries.
 */
export default function DiamondLoader({ title = 'Discovering Elegance...', subtitle = 'Loading your jewellery collection' }) {
  // Brilliant-cut silhouette: table on top, crown facets, pavilion to a point.
  const outline = 'M30 14 H70 L88 36 L50 90 L12 36 Z';
  return (
    <div className="diamond-loader" role="status" aria-live="polite">
      <svg className="diamond-svg" viewBox="0 0 100 100" aria-hidden="true">
        <defs>
          <clipPath id="dl-clip">
            <path d={outline} />
          </clipPath>
          <linearGradient id="dl-fill" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="#5a1f80" />
            <stop offset=".55" stopColor="#8a4bb3" />
            <stop offset="1" stopColor="#e3d2f3" />
          </linearGradient>
          <linearGradient id="dl-shine" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset=".5" stopColor="#fff" stopOpacity=".55" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
        </defs>

        <g clipPath="url(#dl-clip)">
          <rect x="0" y="0" width="100" height="100" fill="#f6f0fc" />
          <g className="diamond-fill">
            <rect x="0" y="0" width="100" height="100" fill="url(#dl-fill)" />
            {/* gentle wave on the fill surface */}
            <path className="diamond-wave" d="M-20 2 Q 5 -4 30 2 T 80 2 T 130 2 V 10 H -20 Z" fill="#e9dcf6" opacity=".9" />
          </g>
          <rect className="diamond-shine" x="-40" y="0" width="30" height="100" fill="url(#dl-shine)" />
        </g>

        {/* facet lines + outline */}
        <g fill="none" stroke="#5a1f80" strokeLinejoin="round">
          <path d="M12 36 H88 M30 14 L38 36 L50 14 L62 36 L70 14 M38 36 L50 90 L62 36" strokeWidth="1.1" opacity=".45" />
          <path d={outline} strokeWidth="2.6" />
        </g>
      </svg>
      <p className="diamond-brand">Jwello</p>
      <p className="diamond-title">{title}</p>
      {subtitle && <p className="diamond-sub">{subtitle}</p>}
    </div>
  );
}
