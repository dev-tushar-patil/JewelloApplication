import { NavLink, useLocation } from 'react-router-dom';
import { Home, ShoppingBag, ReceiptText, User } from 'lucide-react';
import { CoinStackIcon } from './Icons';

const tabs = [
  { to: '/home', label: 'Home', icon: Home },
  { to: '/catalogue', label: 'Catalogue', icon: ShoppingBag },
  { to: '/digital-gold', label: 'Digital Gold', icon: CoinStackIcon },
  { to: '/transactions', label: 'Transactions', icon: ReceiptText },
  { to: '/profile', label: 'Profile', icon: User },
];

// Digital Silver lives inside the Digital Gold module, so keep that tab highlighted.
const alsoActive = { '/digital-gold': ['/digital-silver'] };

export default function BottomNavigation() {
  const { pathname } = useLocation();
  const extra = (to) => (alsoActive[to] || []).some((p) => pathname.startsWith(p));
  return (
    <nav className="bottom-nav" aria-label="Primary">
      {tabs.map(({ to, label, icon: Icon }) => (
        <NavLink key={to} to={to} className={({ isActive }) => `tab ${isActive || extra(to) ? 'active' : ''}`}>
          {({ isActive: routeActive }) => { const isActive = routeActive || extra(to); return (
            <>
              <Icon size={25} strokeWidth={isActive ? 2 : 1.6} fill={isActive ? 'currentColor' : 'none'} fillOpacity={isActive ? 0.18 : 0} />
              <span>{label}</span>
            </>
          ); }}
        </NavLink>
      ))}
    </nav>
  );
}
