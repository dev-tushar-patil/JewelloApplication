/* Hand-built SVG illustrations in the Jwello palette. */

const GoldDefs = ({ id }) => (
  <defs>
    <linearGradient id={`${id}-top`} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#fff2b8" />
      <stop offset=".5" stopColor="#f4c64e" />
      <stop offset="1" stopColor="#d99a1c" />
    </linearGradient>
    <linearGradient id={`${id}-front`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#f0b632" />
      <stop offset="1" stopColor="#b97811" />
    </linearGradient>
    <linearGradient id={`${id}-side`} x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stopColor="#c98715" />
      <stop offset="1" stopColor="#9a5f0a" />
    </linearGradient>
  </defs>
);

function Bar({ x, y, id }) {
  // isometric-ish ingot: top trapezoid, front face, right side
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M8 0h40l8 10H0z" fill={`url(#${id}-top)`} />
      <path d="M0 10h56l-4 14H4z" fill={`url(#${id}-front)`} />
      <path d="M48 0l8 10-4 14 6-12z" fill={`url(#${id}-side)`} opacity=".8" />
      <path d="M14 3h24" stroke="#fff8d6" strokeWidth="1.6" strokeLinecap="round" opacity=".9" />
    </g>
  );
}

export function GoldBars({ className = '' }) {
  const id = 'gb';
  return (
    <svg className={className} viewBox="0 0 150 100" aria-hidden="true">
      <GoldDefs id={id} />
      <ellipse cx="75" cy="90" rx="62" ry="7" fill="#5a1f80" opacity=".12" />
      <Bar x={14} y={62} id={id} />
      <Bar x={74} y={62} id={id} />
      <Bar x={44} y={40} id={id} />
      <Bar x={74} y={40} id={id} />
      <Bar x={58} y={18} id={id} />
      <path d="M128 12l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="#f4c64e" />
    </svg>
  );
}

export function CalendarCoins({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 320 170" aria-hidden="true">
      <defs>
        <linearGradient id="cal-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fbf8fe" />
          <stop offset="1" stopColor="#eadcf6" />
        </linearGradient>
        <linearGradient id="cal-head" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#b48ad6" />
          <stop offset="1" stopColor="#8e5bbd" />
        </linearGradient>
        <radialGradient id="coin" cx=".35" cy=".3" r=".8">
          <stop offset="0" stopColor="#fff1b0" />
          <stop offset=".55" stopColor="#f2bf3f" />
          <stop offset="1" stopColor="#c98612" />
        </radialGradient>
        <linearGradient id="coin-edge" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e9ad2c" />
          <stop offset="1" stopColor="#a96b08" />
        </linearGradient>
      </defs>
      <ellipse cx="165" cy="156" rx="130" ry="10" fill="#5a1f80" opacity=".08" />
      {/* leaves */}
      <g stroke="#bfa774" strokeWidth="1.6" fill="#e8dcbc">
        <path d="M70 150c-6-30 4-62 22-84" fill="none" />
        <path d="M84 84c-14-4-22-14-22-26 12 2 22 12 22 26z" />
        <path d="M78 104c-14 0-24-8-28-20 14-1 24 7 28 20z" />
        <path d="M90 74c-2-14 4-26 16-32 2 13-4 25-16 32z" />
        <path d="M76 126c-12 2-24-4-30-14 13-3 24 3 30 14z" />
      </g>
      {/* calendar back stand */}
      <path d="M112 150l18-104h130l-12 104z" fill="#d9c3ee" />
      {/* calendar */}
      <rect x="104" y="40" width="146" height="112" rx="12" fill="url(#cal-body)" stroke="#d2bce8" />
      <path d="M104 52a12 12 0 0 1 12-12h122a12 12 0 0 1 12 12v12H104z" fill="url(#cal-head)" />
      {[126, 152, 178, 204, 230].map((x) => (
        <g key={x}>
          <rect x={x - 3} y="26" width="6" height="22" rx="3" fill="#7d4aa8" />
          <circle cx={x} cy="52" r="3" fill="#f3ecfa" />
        </g>
      ))}
      {Array.from({ length: 15 }).map((_, i) => {
        const col = i % 5;
        const row = Math.floor(i / 5);
        const x = 118 + col * 25;
        const y = 74 + row * 24;
        const checked = [1, 2, 5].includes(i);
        return (
          <g key={i}>
            <rect x={x} y={y} width="18" height="16" rx="3" fill={checked ? '#e2cdf3' : '#e6daf3'} stroke="#d6c3ea" strokeWidth=".8" />
            {checked && <path d={`M${x + 4} ${y + 8}l4 4 7-8`} stroke="#6e2c96" strokeWidth="2.2" fill="none" strokeLinecap="round" />}
          </g>
        );
      })}
      {/* coin stack */}
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(0 ${-i * 7})`}>
          <ellipse cx="224" cy="146" rx="22" ry="7" fill="url(#coin-edge)" />
          <ellipse cx="224" cy="142" rx="22" ry="7" fill="#f6cf5c" />
        </g>
      ))}
      {/* big coin */}
      <circle cx="262" cy="118" r="34" fill="url(#coin-edge)" />
      <circle cx="259" cy="115" r="32" fill="url(#coin)" />
      <circle cx="259" cy="115" r="25" fill="none" stroke="#d79a22" strokeWidth="2" />
      {/* piggy emboss */}
      <g fill="none" stroke="#b77a10" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M245 120c0-9 7-14 15-14s14 5 14 12c0 5-3 8-6 10v5h-5v-3h-7v3h-5v-5c-4-2-6-5-6-8z" />
        <path d="M253 108l-3-5 6 2" />
        <circle cx="266" cy="114" r=".8" fill="#b77a10" />
      </g>
      {/* sparkles */}
      <path d="M292 30l3 9 9 3-9 3-3 9-3-9-9-3 9-3z" fill="#f2bf3f" />
      <path d="M86 30l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#d9c3ee" />
    </svg>
  );
}

export function GiftBox({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 200 170" aria-hidden="true">
      <defs>
        <linearGradient id="gift-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f4ecfb" />
          <stop offset="1" stopColor="#d9c6ec" />
        </linearGradient>
        <linearGradient id="gift-side" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#cdb5e6" />
          <stop offset="1" stopColor="#b896db" />
        </linearGradient>
        <linearGradient id="ribbon" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f8dcc8" />
          <stop offset="1" stopColor="#dfa98a" />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="158" rx="80" ry="9" fill="#5a1f80" opacity=".12" />
      {/* body */}
      <path d="M36 84h96v72H36z" fill="url(#gift-front)" />
      <path d="M132 84l30-14v72l-30 14z" fill="url(#gift-side)" />
      {/* lid */}
      <path d="M28 70h110v20H28z" fill="#efe4f8" />
      <path d="M138 70l30-14v20l-30 14z" fill="#c4a6e0" />
      <path d="M28 70l30-14h110l-30 14z" fill="#faf5fd" />
      {/* ribbons */}
      <path d="M76 70h16v86H76z" fill="url(#ribbon)" />
      <path d="M96 56l14-0 30 0-14 0z" fill="none" />
      <path d="M140 76l12-6v74l-12 6z" fill="#e8b89a" opacity=".9" />
      <path d="M68 70l30-14h14l-30 14z" fill="#f3cdb5" />
      {/* bow */}
      <g fill="url(#ribbon)" stroke="#d29a7a" strokeWidth="1">
        <path d="M92 58c-22-26-52-20-44-6 6 10 28 10 44 6z" />
        <path d="M96 58c18-30 52-28 46-12-4 11-28 14-46 12z" />
        <path d="M90 60c-10 14-20 26-30 30l8 2c10-8 18-18 22-28z" />
        <path d="M98 60c8 14 20 24 32 28l-8 3c-10-8-20-18-24-27z" />
        <ellipse cx="94" cy="58" rx="9" ry="7" />
      </g>
      {/* sprig */}
      <g fill="#fff" stroke="#e6d7f2">
        <circle cx="24" cy="150" r="4" />
        <circle cx="16" cy="144" r="3" />
        <circle cx="30" cy="142" r="3" />
        <circle cx="22" cy="136" r="2.5" />
      </g>
      <path d="M176 26l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="#f2bf3f" />
    </svg>
  );
}

export function CoinStack({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 120 100" aria-hidden="true">
      <defs>
        <radialGradient id="cs-coin" cx=".35" cy=".3" r=".8">
          <stop offset="0" stopColor="#fff1b0" />
          <stop offset=".55" stopColor="#f2bf3f" />
          <stop offset="1" stopColor="#c98612" />
        </radialGradient>
      </defs>
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i} transform={`translate(0 ${-i * 8})`}>
          <ellipse cx="42" cy="86" rx="28" ry="9" fill="#b97811" />
          <ellipse cx="42" cy="81" rx="28" ry="9" fill="#f4c64e" />
        </g>
      ))}
      <circle cx="84" cy="56" r="26" fill="#b97811" />
      <circle cx="82" cy="54" r="25" fill="url(#cs-coin)" />
      <text x="82" y="62" textAnchor="middle" fontSize="22" fontWeight="700" fill="#a8680a" fontFamily="Jost, sans-serif">₹</text>
    </svg>
  );
}
