import { Link } from 'react-router-dom';
import { Check, TrendingUp } from 'lucide-react';
import { metalList } from '../data/digitalMetals';
import { formatINR } from '../data/products';
import { CoinStackIcon } from './Icons';

/** Two equal premium cards — Digital Gold and Digital Silver — used to switch modules. */
export default function MetalSwitchCards({ active }) {
  return (
    <nav className="metal-switch" aria-label="Digital metals">
      {metalList.map((m) => {
        const isActive = m.id === active;
        return (
          <Link key={m.id} to={m.route} replace className={`metal-card metal-card-${m.id} ${isActive ? 'is-active' : ''}`}
            aria-current={isActive ? 'page' : undefined}>
            <span className="metal-card-top">
              <span className="metal-card-ico"><CoinStackIcon size={22} strokeWidth={1.7} /></span>
              {isActive && <span className="metal-card-check" aria-hidden="true"><Check size={13} strokeWidth={3} /></span>}
            </span>
            <span className="metal-card-name">{m.name}</span>
            <span className="metal-card-rate">{formatINR(m.rate)}<small>/g</small></span>
            <span className="metal-card-meta">
              <span className="metal-card-up"><TrendingUp size={13} /> +{m.change}%</span>
              <span>{m.holding.toFixed(m.decimals === 4 ? 3 : 2)} g held</span>
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
