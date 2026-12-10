import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal } from 'lucide-react';
import Layout from '../../components/Layout';
import SearchBar from '../../components/SearchBar';
import CatalogueProductCard from '../../components/CatalogueProductCard';
import { catalogueProducts } from '../../data/catalogueProducts';
import { categories } from '../../data/categories';

const sorts = {
  featured: { label: 'Featured', fn: () => 0 },
  low: { label: 'Price: Low to High', fn: (a, b) => a.price - b.price },
  high: { label: 'Price: High to Low', fn: (a, b) => b.price - a.price },
  rating: { label: 'Top Rated', fn: (a, b) => b.rating - a.rating },
};

const tagTitles = { trending: 'Trending Jewellery', new: 'New Arrivals', best: 'Best Sellers' };

export default function Catalogue() {
  const [params, setParams] = useSearchParams();
  const cat = params.get('cat') || 'all';
  const tag = params.get('tag');
  const [q, setQ] = useState(params.get('q') || '');
  const [sort, setSort] = useState('featured');

  const list = useMemo(() => {
    const t = q.trim().toLowerCase();
    return [...catalogueProducts]
      .filter((p) => cat === 'all' || p.category === cat)
      .filter((p) => !tag || p.tags.includes(tag))
      .filter((p) => !t || `${p.name} ${p.category} ${p.metal} ${p.desc}`.toLowerCase().includes(t))
      .sort(sorts[sort].fn);
  }, [cat, tag, q, sort]);

  const setCat = (id) => {
    const next = new URLSearchParams(params);
    if (id === 'all') next.delete('cat'); else next.set('cat', id);
    setParams(next, { replace: true });
  };

  return (
    <Layout title={tag ? tagTitles[tag] : 'Catalogue'} back={!!tag}>
      <div className="page">
        <SearchBar initial={q} onSearch={setQ} />
        <div className="chips" role="tablist">
          {[{ id: 'all', name: 'All' }, ...categories].map((c) => (
            <button key={c.id} type="button" className={`chip ${cat === c.id ? 'active' : ''}`} onClick={() => setCat(c.id)}>
              {c.name}
            </button>
          ))}
        </div>
        <div className="list-toolbar">
          <span>{list.length} designs</span>
          <label className="sort">
            <SlidersHorizontal size={16} />
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              {Object.entries(sorts).map(([k, s]) => <option key={k} value={k}>{s.label}</option>)}
            </select>
          </label>
        </div>
        {list.length ? (
          <div className="cat-grid">
            {list.map((p) => <CatalogueProductCard key={p.id} product={p} />)}
          </div>
        ) : (
          <div className="empty">
            <h3>No designs found</h3>
            <p>Try a different search or category.</p>
          </div>
        )}
      </div>
    </Layout>
  );
}
