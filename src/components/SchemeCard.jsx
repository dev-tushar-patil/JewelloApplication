import { useNavigate } from 'react-router-dom';
import { CalendarDays, Hourglass, Wallet, Coins, Gift, BadgeIndianRupee, Banknote, Sparkles, ArrowRight } from 'lucide-react';
import { schemeTotals } from '../data/schemes';
import { formatINR } from '../data/products';

export default function SchemeCard({ scheme, onShowBenefits, compact = false }) {
  const navigate = useNavigate();
  const { total, maturity } = schemeTotals(scheme);

  const facts = [
    { icon: Hourglass, label: 'Duration', value: `${scheme.months} Months` },
    { icon: Banknote, label: 'Scheme Type', value: scheme.type },
    { icon: Wallet, label: 'Monthly', value: `${formatINR(scheme.monthly)}/mo` },
    { icon: Coins, label: 'Total Investment', value: formatINR(total) },
  ];

  return (
    <article className={`scheme-card tone-${scheme.tone} ${compact ? 'is-compact' : ''}`}>
      <div className="scheme-hero">
        <img src={scheme.image} alt="" loading="lazy" />
        <div className="scheme-hero-copy">
          <span className="scheme-chip"><CalendarDays size={13} /> {scheme.months} Months</span>
          <h3>{scheme.name}</h3>
          <p>{scheme.tagline}</p>
        </div>
        {scheme.highlight && <span className="scheme-flag"><Sparkles size={12} /> {scheme.highlight}</span>}
      </div>

      <dl className="scheme-facts">
        {facts.map(({ icon: Icon, label, value }) => (
          <div key={label}>
            <dt><Icon size={15} /> {label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <div className="scheme-bonus">
        <span><Gift size={16} /> Jeweller Bonus</span>
        <b>+{formatINR(scheme.bonus)}</b>
      </div>

      <div className="scheme-maturity">
        <span className="scheme-maturity-ico"><BadgeIndianRupee size={22} /></span>
        <div>
          <span>Total Maturity Benefit</span>
          <b>{formatINR(maturity)}</b>
        </div>
      </div>

      <div className="scheme-actions">
        <button type="button" className="btn btn-outline btn-sm" onClick={() => onShowBenefits(scheme)}>
          Show Benefits
        </button>
        <button type="button" className="btn btn-primary btn-sm" onClick={() => navigate(`/schemes/${scheme.id}/join`)}>
          Join Scheme <ArrowRight size={16} />
        </button>
      </div>
    </article>
  );
}
