import { Link } from 'react-router-dom';
import { Minus, Plus, ShoppingBag } from 'lucide-react';
import Layout from '../../components/Layout';
import { findProduct, formatINR } from '../../data/products';
import { useApp } from '../../context/AppContext';

export default function Cart() {
  const { cart, updateQty, notify } = useApp();
  const items = cart.map((c) => ({ ...findProduct(c.id), qty: c.qty })).filter((x) => x.id);
  const subtotal = items.reduce((s, x) => s + x.price * x.qty, 0);
  const gst = subtotal * 0.03;

  return (
    <Layout title="My Cart" back>
      <div className="page">
        {items.length === 0 ? (
          <div className="empty">
            <ShoppingBag size={44} strokeWidth={1.3} />
            <h3>Your cart is empty</h3>
            <p>Discover designs you&apos;ll love.</p>
            <Link to="/catalogue" className="btn btn-primary">Browse Catalogue</Link>
          </div>
        ) : (
          <>
            <ul className="cart-list">
              {items.map((p) => (
                <li key={p.id}>
                  <Link to={`/product/${p.id}`}><img src={p.image} alt="" /></Link>
                  <div className="cart-main">
                    <span className="product-metal">{p.metal}</span>
                    <strong>{p.name}</strong>
                    <b>{formatINR(p.price)}</b>
                  </div>
                  <div className="qty">
                    <button type="button" aria-label="Decrease" onClick={() => updateQty(p.id, -1)}><Minus size={16} /></button>
                    <span>{p.qty}</span>
                    <button type="button" aria-label="Increase" onClick={() => updateQty(p.id, 1)}><Plus size={16} /></button>
                  </div>
                </li>
              ))}
            </ul>
            <section className="bill">
              <div><span>Subtotal</span><span>{formatINR(subtotal)}</span></div>
              <div><span>GST (3%)</span><span>{formatINR(gst)}</span></div>
              <div><span>Insured delivery</span><span className="free">FREE</span></div>
              <div className="bill-total"><span>Total</span><span>{formatINR(subtotal + gst)}</span></div>
            </section>
            <button type="button" className="btn btn-primary btn-block" onClick={() => notify('Checkout is a demo — no payment processed')}>
              Proceed to Checkout
            </button>
          </>
        )}
      </div>
    </Layout>
  );
}
