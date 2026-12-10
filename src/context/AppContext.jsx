import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';

const AppContext = createContext(null);
const STORE_KEY = 'jwello-demo-state-v2';

function load() {
  try {
    return JSON.parse(localStorage.getItem(STORE_KEY)) || {};
  } catch {
    return {};
  }
}

const initial = load();

export function AppProvider({ children }) {
  const [user, setUser] = useState(initial.user || null);
  const [onboarded, setOnboarded] = useState(!!initial.onboarded);
  const [wishlist, setWishlist] = useState(initial.wishlist || ['c11', 'c17']);
  const [cart, setCart] = useState(initial.cart || [
    { id: 'c10', qty: 1 },
    { id: 'c29', qty: 1 },
    { id: 'c18', qty: 1 },
  ]);
  const [toast, setToast] = useState(null);
  const toastTimer = useRef();

  useEffect(() => {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify({ user, onboarded, wishlist, cart }));
    } catch {
      /* storage unavailable (private mode) — state still works in memory */
    }
  }, [user, onboarded, wishlist, cart]);

  const notify = useCallback((message) => {
    clearTimeout(toastTimer.current);
    setToast({ message, key: Date.now() });
    toastTimer.current = setTimeout(() => setToast(null), 2400);
  }, []);

  const toggleWishlist = useCallback((id) => {
    setWishlist((w) => {
      const has = w.includes(id);
      notify(has ? 'Removed from wishlist' : 'Added to wishlist');
      return has ? w.filter((x) => x !== id) : [...w, id];
    });
  }, [notify]);

  const addToCart = useCallback((id) => {
    setCart((c) => {
      const found = c.find((x) => x.id === id);
      return found ? c.map((x) => (x.id === id ? { ...x, qty: x.qty + 1 } : x)) : [...c, { id, qty: 1 }];
    });
    notify('Added to cart');
  }, [notify]);

  const updateQty = useCallback((id, delta) => {
    setCart((c) => c.map((x) => (x.id === id ? { ...x, qty: x.qty + delta } : x)).filter((x) => x.qty > 0));
  }, []);

  const value = useMemo(() => ({
    user,
    login: (name) => { setUser({ name }); setOnboarded(true); },
    logout: () => setUser(null),
    onboarded,
    completeOnboarding: () => setOnboarded(true),
    wishlist,
    toggleWishlist,
    cart,
    cartCount: cart.reduce((s, x) => s + x.qty, 0),
    addToCart,
    updateQty,
    toast,
    notify,
  }), [user, onboarded, wishlist, toggleWishlist, cart, addToCart, updateQty, toast, notify]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export const useApp = () => useContext(AppContext);
