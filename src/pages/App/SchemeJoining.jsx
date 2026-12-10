import { useMemo, useState } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import {
  CalendarDays, CalendarCheck, Hourglass, Banknote, Wallet, Coins, Gift, BadgeIndianRupee,
  ChevronDown, FileText, CheckCircle2, Info,
} from 'lucide-react';
import Layout from '../../components/Layout';
import Sheet from '../../components/Sheet';
import { schemes, findScheme, schemeTotals, schemeTerms } from '../../data/schemes';
import { formatINR } from '../../data/products';

/** Add whole months, clamping to the last day when the target month is shorter (e.g. 31 Jan → 28 Feb). */
export function addMonths(date, months) {
  const d = new Date(date.getFullYear(), date.getMonth(), 1);
  d.setMonth(d.getMonth() + months);
  const lastDay = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
  d.setDate(Math.min(date.getDate(), lastDay));
  return d;
}

const fmtDate = (d) => d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
const weekday = (d) => d.toLocaleDateString('en-IN', { weekday: 'long' });

export default function SchemeJoining() {
  const { id } = useParams();
  const navigate = useNavigate();
  const scheme = findScheme(id);
  const [termsOpen, setTermsOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);

  // Joining date is "today"; maturity is derived from the scheme duration.
  const joining = useMemo(() => new Date(), []);
  const maturity = useMemo(() => (scheme ? addMonths(joining, scheme.months) : null), [joining, scheme]);

  if (!scheme) return <Navigate to="/schemes" replace />;
  const { total, maturity: benefit } = schemeTotals(scheme);

  const info = [
    { icon: FileText, label: 'Scheme Name', value: scheme.name },
    { icon: Hourglass, label: 'Duration', value: `${scheme.months} Months` },
    { icon: Banknote, label: 'Scheme Type', value: scheme.type },
    { icon: Wallet, label: 'Monthly Instalment', value: formatINR(scheme.monthly) },
    { icon: Coins, label: 'Total Customer Contribution', value: formatINR(total) },
    { icon: Gift, label: 'Jeweller Bonus', value: formatINR(scheme.bonus) },
    { icon: BadgeIndianRupee, label: 'Total Maturity Benefit', value: formatINR(benefit), strong: true },
  ];

  return (
    <Layout title="Scheme Details" back>
      <div className="page join">
        {/* Scheme switcher */}
        <div className="chips" role="tablist" aria-label="Choose scheme">
          {schemes.map((s) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={s.id === scheme.id}
              className={`chip ${s.id === scheme.id ? 'active' : ''}`}
              onClick={() => navigate(`/schemes/${s.id}/join`, { replace: true })}
            >
              {s.months} Months
            </button>
          ))}
        </div>

        <section className={`join-hero tone-${scheme.tone}`}>
          <img src={scheme.image} alt="" />
          <div>
            <span className="scheme-chip"><CalendarDays size={13} /> {scheme.months} Months · {scheme.type}</span>
            <h1>Join {scheme.name}</h1>
            <p>{scheme.tagline}</p>
          </div>
        </section>

        <section className="card-block">
          <h2 className="block-title">Scheme Information</h2>
          <ul className="info-rows">
            {info.map(({ icon: Icon, label, value, strong }) => (
              <li key={label} className={strong ? 'is-strong' : ''}>
                <span className="info-ico"><Icon size={17} /></span>
                <span className="info-label">{label}</span>
                <span className="info-value">{value}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="card-block">
          <h2 className="block-title">Joining Information</h2>
          <div className="date-grid">
            <div className="date-field">
              <label htmlFor="join-date"><CalendarDays size={15} /> Joining Date</label>
              <output id="join-date">{fmtDate(joining)}</output>
              <small>{weekday(joining)} · Today</small>
            </div>
            <div className="date-field is-maturity">
              <label htmlFor="maturity-date"><CalendarCheck size={15} /> Maturity Date</label>
              <output id="maturity-date">{fmtDate(maturity)}</output>
              <small>After {scheme.months} months</small>
            </div>
          </div>
          <p className="join-note"><Info size={14} /> Instalments are due on the {joining.getDate()}{ordinal(joining.getDate())} of every month.</p>
        </section>

        <section className="summary-card">
          <h2>Contribution Summary</h2>
          <div className="summary-rows">
            <div><span>Monthly Instalment</span><span>{formatINR(scheme.monthly)}</span></div>
            <div><span>Duration</span><span>{scheme.months} Months</span></div>
            <div><span>Total Contribution</span><span>{formatINR(total)}</span></div>
            <div><span>Jeweller Bonus</span><span className="plus">+{formatINR(scheme.bonus)}</span></div>
          </div>
          <div className="summary-total">
            <span>Total Maturity Benefit</span>
            <b>{formatINR(benefit)}</b>
          </div>
        </section>

        <section className="terms">
          <button type="button" className="terms-toggle" aria-expanded={termsOpen} aria-controls="terms-body" onClick={() => setTermsOpen((o) => !o)}>
            <FileText size={18} />
            <span>Important Terms &amp; Conditions</span>
            <ChevronDown size={20} className="terms-chev" />
          </button>
          <div id="terms-body" className="terms-body" hidden={!termsOpen}>
            <ul>
              {schemeTerms.map((t) => <li key={t}>{t}</li>)}
            </ul>
            <p className="terms-note">Sample terms shown for demonstration.</p>
          </div>
        </section>

        <button type="button" className="btn btn-primary btn-block join-cta" onClick={() => setConfirmOpen(true)}>
          Join {scheme.name}
        </button>
      </div>

      <Sheet
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        labelledBy="confirm-title"
        icon={<CheckCircle2 size={20} />}
        title="Enrolment Preview"
        subtitle={scheme.name}
        footer={(
          <div className="confirm-actions">
            <button type="button" className="btn btn-outline" onClick={() => setConfirmOpen(false)}>Back</button>
            <button type="button" className="btn btn-primary" onClick={() => { setConfirmOpen(false); navigate('/schemes'); }}>Done</button>
          </div>
        )}
      >
        <div className="confirm-success">
          <span className="confirm-badge"><CheckCircle2 size={40} strokeWidth={1.6} /></span>
          <h3>Great choice!</h3>
          <p>Here&apos;s a preview of your selected scheme. In the live app you would continue to the first instalment from here.</p>
        </div>
        <div className="summary-rows confirm-rows">
          <div><span>Scheme</span><span>{scheme.name}</span></div>
          <div><span>Monthly Instalment</span><span>{formatINR(scheme.monthly)}</span></div>
          <div><span>Duration</span><span>{scheme.months} Months</span></div>
          <div><span>Joining Date</span><span>{fmtDate(joining)}</span></div>
          <div><span>Maturity Date</span><span>{fmtDate(maturity)}</span></div>
          <div className="is-strong"><span>Maturity Benefit</span><span>{formatINR(benefit)}</span></div>
        </div>
        <p className="rates-disclaimer">
          <Info size={16} />
          <span>This is a demonstration preview. No payment has been collected and no scheme has been activated.</span>
        </p>
      </Sheet>
    </Layout>
  );
}

function ordinal(n) {
  if (n % 100 >= 11 && n % 100 <= 13) return 'th';
  return { 1: 'st', 2: 'nd', 3: 'rd' }[n % 10] || 'th';
}
