import { Navigate, useParams } from 'react-router-dom';
import { Heart, Star, ShieldCheck, RefreshCcw, Truck, Share2 } from 'lucide-react';
import Layout from '../../components/Layout';
import { ProductRail } from '../../components/ProductCard';
import { findProduct, formatINR } from '../../data/products';
import { catalogueProducts } from '../../data/catalogueProducts';
import ProductBadge from '../../components/ProductBadge';
import { useApp } from '../../context/AppContext';

export default function ProductDetail() {
  const { id } = useParams();
  const p = findProduct(id);
  const { wishlist, toggleWishlist, addToCart, notify } = useApp();
  if (!p) return <Navigate to="/catalogue" replace />;
  const liked = wishlist.includes(p.id);
  const similar = catalogueProducts.filter((x) => x.category === p.category && x.id !== p.id);

  return (
    <Layout
      title="Product Details"
      back
      action={(
        <button type="button" className="round-back" aria-label="Share" onClick={() => notify('Share link copied')}>
          <Share2 size={18} />
        </button>
      )}
    >
      <div className="page pdp">
        <div className="pdp-img">
          <img src={p.image} alt={p.name} />
          {p.badge && <ProductBadge type={p.badge} />}
          <button type="button" className={`wish-btn ${liked ? 'liked' : ''}`} aria-pressed={liked} aria-label="Wishlist" onClick={() => toggleWishlist(p.id)}>
            <Heart size={20} fill={liked ? 'currentColor' : 'none'} />
          </button>
        </div>
        <div className="pdp-info">
          <span className="product-metal">{p.metal} · {p.weightText}</span>
          <h1>{p.name}</h1>
          <span className="product-rating"><Star size={14} fill="currentColor" /> {p.rating} · 120+ reviews</span>
          <div className="pdp-price">
            <b>{formatINR(p.price)}</b>
            {p.mrp && <s>{formatINR(p.mrp)}</s>}
            <small>Incl. of all taxes</small>
          </div>
          {p.desc && <p className="pdp-lead">{p.desc}.</p>}
          <p className="pdp-desc">
            Handcrafted by our master karigars, this piece is BIS hallmarked and comes with a certificate of
            authenticity and Jwello&apos;s lifetime exchange promise.
          </p>
          <ul className="pdp-perks">
            <li><ShieldCheck size={18} /> BIS Hallmarked</li>
            <li><RefreshCcw size={18} /> Lifetime Exchange</li>
            <li><Truck size={18} /> Free insured delivery</li>
          </ul>
          <div className="pdp-actions">
            <button type="button" className="btn btn-outline" onClick={() => notify('AR Try-On launches in the mobile app')}>Try On (AR)</button>
            <button type="button" className="btn btn-primary" onClick={() => addToCart(p.id)}>Add to Cart</button>
          </div>
        </div>
        {similar.length > 0 && (
          <section className="section">
            <div className="section-head"><div><h2>You may also like</h2></div></div>
            <ProductRail items={similar} />
          </section>
        )}
      </div>
    </Layout>
  );
}
