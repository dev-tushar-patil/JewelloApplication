import { Clock, Info, IndianRupee } from 'lucide-react';
import Sheet from './Sheet';
import { metalRates, RATES_UPDATED } from '../data/goldRates';
import { formatINR } from '../data/products';

const palettes = {
  gold: ['#fff2b8', '#f4c64e', '#c98612'],
  rose: ['#ffe4d2', '#efb08a', '#b9714a'],
  silver: ['#ffffff', '#d7dbe3', '#9097a6'],
  platinum: ['#f4f7fb', '#c5ccd8', '#7b8494'],
};

/** Small metal ingot/coin visual tinted per metal. */
function MetalVisual({ metal, label }) {
  const [a, b, c] = palettes[metal];
  const id = `mv-${metal}-${label.replace(/\W/g, '')}`;
  const isBar = metal === 'gold' || metal === 'platinum';
  return (
    <svg viewBox="0 0 64 64" className="metal-visual" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={a} />
          <stop offset=".55" stopColor={b} />
          <stop offset="1" stopColor={c} />
        </linearGradient>
      </defs>
      {isBar ? (
        <g>
          <path d="M14 26h36l8 16H6z" fill={`url(#${id})`} />
          <path d="M6 42h52l-3 8H9z" fill={c} opacity=".85" />
          <path d="M20 30h20" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity=".7" />
        </g>
      ) : (
        <g>
          <circle cx="32" cy="34" r="20" fill={c} />
          <circle cx="31" cy="32" r="19" fill={`url(#${id})`} />
          <circle cx="31" cy="32" r="14" fill="none" stroke={c} strokeWidth="1.5" opacity=".7" />
        </g>
      )}
      <path d="M52 10l1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5z" fill={b} />
    </svg>
  );
}

export default function TodaysRateModal({ open, onClose }) {
  return (
    <Sheet
      open={open}
      onClose={onClose}
      labelledBy="rates-title"
      icon={<IndianRupee size={20} />}
      title="Today's Precious Metal Rates"
      subtitle="Explore the latest gold, silver and platinum rates."
      footer={(
        <button type="button" className="btn btn-primary btn-block" onClick={onClose}>Close</button>
      )}
    >
      <p className="rates-updated"><Clock size={14} /> Updated {RATES_UPDATED} · per gram</p>
      <ul className="rate-cards">
        {metalRates.map((m) => (
          <li key={m.id} className={`rate-card metal-${m.metal}`}>
            <div className="rate-visual"><MetalVisual metal={m.metal} label={m.label} /></div>
            <div className="rate-main">
              <h3>{m.label}</h3>
              <span className="rate-cat">{m.category}</span>
              <span className="rate-purity">Purity {m.purity}</span>
            </div>
            <div className="rate-price">
              <b>{formatINR(m.rate)}</b>
              <small>per gram</small>
            </div>
          </li>
        ))}
      </ul>
      <p className="rates-disclaimer">
        <Info size={16} />
        <span>
          Displayed rates are for demonstration purposes only. Actual jewellery prices may vary based on market
          rates, making charges and applicable taxes.
        </span>
      </p>
    </Sheet>
  );
}
