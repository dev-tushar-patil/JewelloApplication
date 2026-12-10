import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, Heart, ShoppingCart, Bell } from 'lucide-react';
import Logo from './Logo';
import SideMenu from './SideMenu';
import { useApp } from '../context/AppContext';

function ArIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <path d="M3 9V5a2 2 0 0 1 2-2h4M19 3h4a2 2 0 0 1 2 2v4M25 19v4a2 2 0 0 1-2 2h-4M9 25H5a2 2 0 0 1-2-2v-4" />
      <text x="14" y="18" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="currentColor" stroke="none" fontFamily="Jost, sans-serif">AR</text>
    </svg>
  );
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { cartCount, wishlist, notify } = useApp();
  const navigate = useNavigate();

  return (
    <>
      <header className="topbar">
        <div className="topbar-left">
          <button className="icon-btn" aria-label="Open menu" onClick={() => setMenuOpen(true)}>
            <Menu size={26} strokeWidth={1.8} />
          </button>
          <span className="topbar-sep" />
          <Link to="/home" aria-label="Jwello home"><Logo size="sm" /></Link>
        </div>
        <div className="topbar-right">
          <button className="icon-btn" aria-label="Wishlist" onClick={() => navigate('/wishlist')}>
            <Heart size={23} strokeWidth={1.8} fill={wishlist.length ? 'currentColor' : 'none'} fillOpacity={0.15} />
          </button>
          <button className="icon-btn" aria-label="AR Try-On" onClick={() => notify('AR Try-On launches in the mobile app')}>
            <ArIcon />
          </button>
          <button className="icon-btn" aria-label="Cart" onClick={() => navigate('/cart')}>
            <ShoppingCart size={24} strokeWidth={1.8} />
            {cartCount > 0 && <span className="badge">{cartCount}</span>}
          </button>
          <button className="icon-btn" aria-label="Notifications" onClick={() => notify('You have no new notifications')}>
            <Bell size={23} strokeWidth={1.8} />
            <span className="badge-dot" />
          </button>
        </div>
      </header>
      <SideMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}

