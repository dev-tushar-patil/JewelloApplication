import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import Layout from '../../components/Layout';
import ProductCard from '../../components/ProductCard';
import { findProduct } from '../../data/products';
import { useApp } from '../../context/AppContext';

export default function Wishlist() {
  const { wishlist } = useApp();
  const items = wishlist.map(findProduct).filter(Boolean);
  return (
    <Layout title="Wishlist" back>
      <div className="page">
        {items.length ? (
          <div className="product-grid">
            {items.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        ) : (
          <div className="empty">
            <Heart size={44} strokeWidth={1.3} />
            <h3>No favourites yet</h3>
            <p>Tap the heart on any design to save it here.</p>
            <Link to="/catalogue" className="btn btn-primary">Explore Designs</Link>
          </div>
        )}
      </div>
    </Layout>
  );
}
