import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { useApp } from './context/AppContext';
import Welcome from './pages/Onboarding/Welcome';
import SavingSchemes from './pages/Onboarding/SavingSchemes';
import DigitalGold from './pages/Onboarding/DigitalGold';
import Login from './pages/Onboarding/Login';
import Home from './pages/Home/Home';
import Catalogue from './pages/App/Catalogue';
import DigitalMetalPage from './pages/App/DigitalMetalPage';
import Transactions from './pages/App/Transactions';
import Profile from './pages/App/Profile';
import Cart from './pages/App/Cart';
import Wishlist from './pages/App/Wishlist';
import Schemes from './pages/App/Schemes';
import SchemeJoining from './pages/App/SchemeJoining';
import Offers from './pages/App/Offers';
import ProductDetail from './pages/App/ProductDetail';
import Toast from './components/Toast';

function Protected({ children }) {
  const { user } = useApp();
  return user ? children : <Navigate to="/login" replace />;
}

function Entry() {
  const { user, onboarded } = useApp();
  if (user) return <Navigate to="/home" replace />;
  return <Navigate to={onboarded ? '/login' : '/welcome'} replace />;
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

export default function App() {
  return (
    <div className="app-stage">
      <div className="app-shell">
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Entry />} />
          <Route path="/welcome" element={<Welcome />} />
          <Route path="/intro/schemes" element={<SavingSchemes />} />
          <Route path="/intro/gold" element={<DigitalGold />} />
          <Route path="/login" element={<Login />} />
          <Route path="/home" element={<Protected><Home /></Protected>} />
          <Route path="/catalogue" element={<Protected><Catalogue /></Protected>} />
          <Route path="/product/:id" element={<Protected><ProductDetail /></Protected>} />
          <Route path="/digital-gold" element={<Protected><DigitalMetalPage key="gold" metal="gold" /></Protected>} />
          <Route path="/digital-silver" element={<Protected><DigitalMetalPage key="silver" metal="silver" /></Protected>} />
          <Route path="/transactions" element={<Protected><Transactions /></Protected>} />
          <Route path="/profile" element={<Protected><Profile /></Protected>} />
          <Route path="/cart" element={<Protected><Cart /></Protected>} />
          <Route path="/wishlist" element={<Protected><Wishlist /></Protected>} />
          <Route path="/schemes" element={<Protected><Schemes /></Protected>} />
          <Route path="/schemes/:id/join" element={<Protected><SchemeJoining /></Protected>} />
          <Route path="/offers" element={<Protected><Offers /></Protected>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <Toast />
      </div>
    </div>
  );
}
