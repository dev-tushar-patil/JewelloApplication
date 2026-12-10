import { useNavigate } from 'react-router-dom';
import { PiggyBank, ReceiptText, Gift } from 'lucide-react';
import { GoldBarsIcon } from './Icons';

const items = [
  { label: 'Saving Schemes', icon: PiggyBank, to: '/schemes' },
  { label: 'Digital Gold', icon: GoldBarsIcon, to: '/digital-gold' },
  { label: 'My Transactions', icon: ReceiptText, to: '/transactions' },
  { label: 'Offers', icon: Gift, to: '/offers' },
];

export default function QuickAccess() {
  const navigate = useNavigate();
  return (
    <nav className="quick" aria-label="Quick access">
      {items.map(({ label, icon: Icon, to }) => (
        <button key={label} type="button" className="quick-card" onClick={() => navigate(to)}>
          <Icon size={34} strokeWidth={1.4} />
          <span>{label}</span>
        </button>
      ))}
    </nav>
  );
}
