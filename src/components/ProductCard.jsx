import { Link } from 'react-router-dom';
import { Heart, Plus, Star } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatINR } from '../data/products';

export default function ProductCard({ product, badge }) {
  const { wishlist, toggleWishlist, addToCart } = useApp();
  const liked = wishlist.includes(product.id);
  const off = product.mrp ? Math.round((1 - product.price / product.mrp) * 100) : 0;

  return (
    <article className="product-card">
      <Link to={`/product/${product.id}`} className="product-img">
        <img src={product.image} alt={product.name} loading="lazy" />
        {(badge || off > 0) && <span className="product-badge">{badge || `${off}% off`}</span>}
      </Link>
      <button
        type="button"
        className={`wish-btn ${liked ? 'liked' : ''}`}
        aria-label={liked ? 'Remove from wishlist' : 'Add to wishlist'}
        aria-pressed={liked}
        onClick={() => toggleWishlist(product.id)}
      >
        <Heart size={18} strokeWidth={2} fill={liked ? 'currentColor' : 'none'} />
      </button>
      <div className="product-info">
        <span className="product-metal">{product.metal}</span>
        <Link to={`/product/${product.id}`} className="product-name">{product.name}</Link>
        <div className="product-row">
          <div className="product-price">
            <b>{formatINR(product.price)}</b>
            {product.mrp && <s>{formatINR(product.mrp)}</s>}
          </div>
          <button type="button" className="add-btn" aria-label={`Add ${product.name} to cart`} onClick={() => addToCart(product.id)}>
            <Plus size={18} />
          </button>
        </div>
        <span className="product-rating"><Star size={12} fill="currentColor" /> {product.rating}</span>
      </div>
    </article>
  );
}

export function ProductRail({ items, badge }) {
  return (
    <div className="hscroll hscroll-products">
      {items.map((p) => <ProductCard key={p.id} product={p} badge={badge} />)}
    </div>
  );
}
