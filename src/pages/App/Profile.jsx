import { useNavigate } from 'react-router-dom';
import {
  Package, Heart, MapPin, PiggyBank, Coins, Bell, Headphones, FileText, LogOut, ChevronRight, Crown,
} from 'lucide-react';
import Layout from '../../components/Layout';
import { useApp } from '../../context/AppContext';

export default function Profile() {
  const { user, logout, notify, wishlist } = useApp();
  const navigate = useNavigate();
  const initials = user?.name?.split(' ').map((s) => s[0]).join('').slice(0, 2);

  const rows = [
    { icon: Package, label: 'My Orders', onClick: () => navigate('/transactions') },
    { icon: Heart, label: 'Wishlist', meta: `${wishlist.length} items`, onClick: () => navigate('/wishlist') },
    { icon: PiggyBank, label: 'My Saving Schemes', meta: '1 active', onClick: () => navigate('/schemes') },
    { icon: Coins, label: 'Digital Gold Locker', meta: '4.286 g', onClick: () => navigate('/digital-gold') },
    { icon: MapPin, label: 'Saved Addresses', onClick: () => notify('Addresses are a demo preview') },
    { icon: Bell, label: 'Notifications', onClick: () => notify('Notification settings are a demo preview') },
    { icon: Headphones, label: 'Help & Support', onClick: () => notify('Support: +91 1800 000 000 (demo)') },
    { icon: FileText, label: 'Terms & Policies', onClick: () => notify('Policies are a demo preview') },
  ];

  return (
    <Layout title="Profile">
      <div className="page">
        <section className="profile-card">
          <div className="avatar avatar-lg">{initials}</div>
          <div>
            <h2>{user?.name}</h2>
            <span className="tier"><Crown size={14} /> Gold Member</span>
          </div>
        </section>
        <div className="summary-grid">
          <div><span>Reward points</span><b>2,450</b></div>
          <div><span>Member since</span><b>2024</b></div>
        </div>
        <ul className="menu-list">
          {rows.map(({ icon: Icon, label, meta, onClick }) => (
            <li key={label}>
              <button type="button" onClick={onClick}>
                <span className="menu-ico"><Icon size={20} /></span>
                <span className="menu-label">{label}</span>
                {meta && <span className="menu-meta">{meta}</span>}
                <ChevronRight size={18} />
              </button>
            </li>
          ))}
        </ul>
        <button
          type="button"
          className="btn btn-outline btn-block"
          onClick={() => { logout(); navigate('/login', { replace: true }); }}
        >
          <LogOut size={18} /> Sign Out
        </button>
        <p className="version">Jwello · Demo build 1.0</p>
      </div>
    </Layout>
  );
}
