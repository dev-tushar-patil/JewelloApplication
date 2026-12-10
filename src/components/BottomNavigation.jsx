import { NavLink } from 'react-router-dom';
import { Home, ShoppingBag, ReceiptText, User } from 'lucide-react';
import { CoinStackIcon } from './Icons';

const tabs = [
  { to: '/home', label: 'Home', icon: Home },
  { to: '/catalogue', label: 'Catalogue', icon: ShoppingBag },
  { to: '/digital-gold', label: 'Digital Gold', icon: CoinStackIcon },
  { to: '/transactions', label: 'Transactions', icon: ReceiptText },
  { to: '/profile', label: 'Profile', icon: User },
];

export default function BottomNavigation() {
  return (
    <nav className="bottom-nav" aria-label="Primary">
      {tabs.map(({ to, label, icon: Icon }) => (
        <NavLink key={to} to={to} className={({ isActive }) => `tab ${isActive ? 'active' : ''}`}>
          {({ isActive }) => (
            <>
              <Icon size={25} strokeWidth={isActive ? 2 : 1.6} fill={isActive ? 'currentColor' : 'none'} fillOpacity={isActive ? 0.18 : 0} />
              <span>{label}</span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
}
