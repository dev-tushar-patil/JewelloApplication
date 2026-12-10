import { Link } from 'react-router-dom';
import { Heart, Plus, Star } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatINR } from '../data/products';
import ProductBadge from './ProductBadge';

/** Catalogue card with a tall editorial (lifestyle / product) photo. */
export default function AestheticProductCard({ product }) {
  const { wishlist, toggleWishlist, addToCart } = useApp();
  const liked = wishlist.includes(product.id);

  return (
    <article className="cat-product">
      <div className="cat-product-media">
        <Link to={`/product/${product.id}`} className="cat-product-img">
          <img src={product.image} alt={product.name} loading="lazy" width="640" height="800" />
        </Link>
        {product.badge && <ProductBadge type={product.badge} />}
        <button
          type="button"
          className={`wish-btn ${liked ? 'liked' : ''}`}
          aria-label={liked ? 'Remove from wishlist' : 'Add to wishlist'}
          aria-pressed={liked}
          onClick={() => toggleWishlist(product.id)}
        >
          <Heart size={18} strokeWidth={2} fill={liked ? 'currentColor' : 'none'} />
        </button>
      </div>
      <div className="cat-product-info">
        <Link to={`/product/${product.id}`} className="cat-product-name">{product.name}</Link>
        <p className="cat-product-desc">{product.desc}</p>
        <div className="cat-product-row">
          <div>
            <b className="cat-product-price">{formatINR(product.price)}</b>
            <span className="product-rating"><Star size={12} fill="currentColor" /> {product.rating}</span>
          </div>
          <button type="button" className="add-btn" aria-label={`Add ${product.name} to cart`} onClick={() => addToCart(product.id)}>
            <Plus size={18} />
          </button>
        </div>
      </div>
    </article>
  );
}
