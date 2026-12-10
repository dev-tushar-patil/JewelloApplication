import { useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  X, Home, Gem, Coins, PiggyBank, ReceiptText, Gift, Heart, ShoppingBag, User, LogOut, Store, Headphones,
} from 'lucide-react';
import Logo from './Logo';
import { useApp } from '../context/AppContext';

const links = [
  { to: '/home', label: 'Home', icon: Home },
  { to: '/catalogue', label: 'Catalogue', icon: Gem },
  { to: '/schemes', label: 'Saving Schemes', icon: PiggyBank },
  { to: '/digital-gold', label: 'Digital Gold', icon: Coins },
  { to: '/offers', label: 'Offers', icon: Gift },
  { to: '/wishlist', label: 'Wishlist', icon: Heart },
  { to: '/cart', label: 'My Cart', icon: ShoppingBag },
  { to: '/transactions', label: 'Transactions', icon: ReceiptText },
  { to: '/profile', label: 'Profile', icon: User },
];

export default function SideMenu({ open, onClose }) {
  const { user, logout, notify } = useApp();
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  return (
    <div className={`drawer ${open ? 'open' : ''}`} aria-hidden={!open}>
      <div className="drawer-scrim" onClick={onClose} />
      <aside className="drawer-panel" role="dialog" aria-label="Main menu">
        <div className="drawer-head">
          <Logo size="sm" />
          <button className="icon-btn" aria-label="Close menu" onClick={onClose}><X size={24} /></button>
        </div>
        <div className="drawer-user">
          <div className="avatar">{user?.name?.split(' ').map((s) => s[0]).join('').slice(0, 2) || 'J'}</div>
          <div>
            <strong>{user?.name || 'Guest'}</strong>
            <span>Gold Member · Since 2024</span>
          </div>
        </div>
        <nav className="drawer-nav">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} onClick={onClose} className={({ isActive }) => (isActive ? 'active' : '')}>
              <Icon size={20} strokeWidth={1.7} /> {label}
            </NavLink>
          ))}
          <button type="button" onClick={() => { onClose(); notify('Store locator coming soon'); }}>
            <Store size={20} strokeWidth={1.7} /> Store Locator
          </button>
          <button type="button" onClick={() => { onClose(); notify('Support: +91 1800 000 000 (demo)'); }}>
            <Headphones size={20} strokeWidth={1.7} /> Help &amp; Support
          </button>
        </nav>
        <button
          type="button"
          className="drawer-logout"
          onClick={() => { onClose(); logout(); navigate('/login', { replace: true }); }}
        >
          <LogOut size={20} /> Sign Out
        </button>
      </aside>
    </div>
  );
}
