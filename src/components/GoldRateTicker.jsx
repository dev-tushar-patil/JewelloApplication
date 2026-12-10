import { useState } from 'react';
import { IndianRupee, Pause, Play } from 'lucide-react';
import { tickerRates } from '../data/goldRates';
import { formatINR } from '../data/products';
import TodaysRateModal from './TodaysRateModal';

function RateGroup({ hidden }) {
  return (
    <div className="ticker-group" aria-hidden={hidden || undefined}>
      <span className="ticker-title">Today&apos;s Rates</span>
      {tickerRates.map((r) => (
        <span className="ticker-item" key={r.id}>
          <i className={`ticker-dot metal-${r.metal}`} />
          {r.label} <b>{formatINR(r.rate)}/g</b>
        </span>
      ))}
    </div>
  );
}

/**
 * Continuously scrolling rate ticker. Tap the strip to pause/resume;
 * tap the ₹ badge to open the full rate sheet.
 */
export default function GoldRateTicker() {
  const [paused, setPaused] = useState(false);
  const [showRates, setShowRates] = useState(false);

  return (
    <>
      <div className={`ticker ${paused ? 'is-paused' : ''}`}>
        <button
          type="button"
          className="ticker-rupee"
          aria-label="View today's precious metal rates"
          onClick={() => setShowRates(true)}
        >
          <IndianRupee size={19} strokeWidth={2.2} />
        </button>

        <button
          type="button"
          className="ticker-window"
          aria-pressed={paused}
          aria-label={paused ? 'Resume rate ticker' : 'Pause rate ticker'}
          onClick={() => setPaused((p) => !p)}
        >
          <div className="ticker-track">
            <RateGroup />
            <RateGroup hidden />
          </div>
        </button>

        <span className="ticker-state" aria-hidden="true">
          {paused ? <Play size={13} fill="currentColor" /> : <Pause size={13} fill="currentColor" />}
        </span>

        {/* Screen-reader version of the moving text */}
        <span className="visually-hidden" role="status">
          {paused ? 'Ticker paused. Tap again to resume.' : ''}
        </span>
      </div>
      {paused && <p className="ticker-hint">Paused · tap the rates to resume</p>}

      <TodaysRateModal open={showRates} onClose={() => setShowRates(false)} />
    </>
  );
}
