import { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { CalendarCheck, Gift, BadgeIndianRupee, Gem, ShoppingBag, History, ArrowRight, Sparkles } from 'lucide-react';
import Sheet from './Sheet';
import { schemeBenefits } from '../data/schemes';

const icons = { calendar: CalendarCheck, gift: Gift, maturity: BadgeIndianRupee, gem: Gem, bag: ShoppingBag, history: History };

export default function SchemeBenefitsModal({ scheme: selected, onClose }) {
  const navigate = useNavigate();
  const open = !!selected;
  // Keep showing the last scheme while the sheet animates closed.
  const last = useRef(selected);
  if (selected) last.current = selected;
  const scheme = last.current;

  return (
    <Sheet
      open={open}
      onClose={onClose}
      labelledBy="benefits-title"
      icon={<Sparkles size={20} />}
      title={scheme ? `${scheme.name} Benefits` : ''}
      subtitle={scheme ? `${scheme.months} months · ${scheme.type} scheme` : ''}
      footer={scheme && (
        <button
          type="button"
          className="btn btn-primary btn-block"
          onClick={() => { onClose(); navigate(`/schemes/${scheme.id}/join`); }}
        >
          Continue to Join Scheme <ArrowRight size={18} />
        </button>
      )}
    >
      {scheme && (
        <ol className="benefit-list">
          {schemeBenefits(scheme).map((b, i) => {
            const Icon = icons[b.icon] || Sparkles;
            return (
              <li key={b.title} className={b.icon === 'maturity' ? 'is-key' : ''}>
                <span className="benefit-ico"><Icon size={20} /></span>
                <div>
                  <h3><small>{i + 1}.</small> {b.title}</h3>
                  {b.lines.map((l) => <p key={l}>{l}</p>)}
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </Sheet>
  );
}
