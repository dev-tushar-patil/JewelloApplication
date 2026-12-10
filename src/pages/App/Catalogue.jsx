import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SearchX } from 'lucide-react';
import Layout from '../../components/Layout';
import SearchBar from '../../components/SearchBar';
import AestheticProductCard from '../../components/AestheticProductCard';
import CatalogueFilter, { sorts } from '../../components/CatalogueFilter';
import FilterDrawer from '../../components/FilterDrawer';
import DiamondLoader from '../../components/DiamondLoader';
import { catalogueProducts } from '../../data/catalogueProducts';
import { categories } from '../../data/categories';
import { emptyFilters, applyFilters } from '../../data/filters';

const tagTitles = { trending: 'Trending Jewellery', new: 'New Arrivals', best: 'Best Sellers' };
const MIN_LOADER_MS = 700;   // long enough for the animation to read as intentional
const MAX_LOADER_MS = 2500;  // never leave the user stuck on the loader

/** Resolves when the first few catalogue images are decoded (or fail), capped by a timeout. */
function preloadImages(srcs) {
  const loads = srcs.map((src) => new Promise((resolve) => {
    const im = new Image();
    im.onload = resolve;
    im.onerror = resolve;
    im.src = src;
  }));
  return Promise.race([Promise.all(loads), new Promise((r) => setTimeout(r, MAX_LOADER_MS))]);
}

export default function Catalogue() {
  const [params, setParams] = useSearchParams();
  const cat = params.get('cat') || 'all';
  const tag = params.get('tag');
  const occasion = params.get('occasion');
  const [q, setQ] = useState(params.get('q') || '');
  const [sort, setSort] = useState('featured');
  const [filters, setFilters] = useState(() => ({ ...emptyFilters(), occasions: occasion ? [occasion] : [] }));
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  // Show the diamond loader while the first screenful of photography loads.
  useEffect(() => {
    let alive = true;
    const started = Date.now();
    preloadImages(catalogueProducts.slice(0, 6).map((p) => p.image)).then(() => {
      const wait = Math.max(0, MIN_LOADER_MS - (Date.now() - started));
      setTimeout(() => alive && setLoading(false), wait);
    });
    return () => { alive = false; };
  }, []);

  // Keep the occasion filter in sync when arriving from "Shop by Occasion".
  useEffect(() => {
    if (occasion) setFilters((f) => (f.occasions.includes(occasion) ? f : { ...f, occasions: [occasion] }));
  }, [occasion]);

  const base = useMemo(() => {
    const t = q.trim().toLowerCase();
    return catalogueProducts
      .filter((p) => cat === 'all' || p.category === cat)
      .filter((p) => !tag || p.tags.includes(tag))
      .filter((p) => !t || `${p.name} ${p.type} ${p.metal} ${p.desc} ${p.style}`.toLowerCase().includes(t));
  }, [cat, tag, q]);

  const list = useMemo(() => [...applyFilters(base, filters)].sort(sorts[sort].fn), [base, filters, sort]);

  const dropOccasionParam = () => {
    if (!occasion) return;
    const next = new URLSearchParams(params);
    next.delete('occasion');
    setParams(next, { replace: true });
  };

  const setCat = (id) => {
    const next = new URLSearchParams(params);
    if (id === 'all') next.delete('cat'); else next.set('cat', id);
    setParams(next, { replace: true });
  };

  const clearFilters = () => {
    setFilters(emptyFilters());
    dropOccasionParam();
  };

  const applyDrawer = (next) => {
    setFilters(next);
    if (occasion && !next.occasions.includes(occasion)) dropOccasionParam();
  };

  const removeChip = (c) => {
    setFilters((f) => {
      if (c.group === 'priceCustom') return { ...f, priceMin: '', priceMax: '' };
      if (c.group === 'rating') return { ...f, rating: null };
      return { ...f, [c.group]: f[c.group].filter((x) => x !== c.id) };
    });
    if (c.group === 'occasions' && c.id === occasion) dropOccasionParam();
  };

  return (
    <Layout title={tag ? tagTitles[tag] : 'Catalogue'} back={!!tag}>
      {loading ? (
        <DiamondLoader />
      ) : (
        <div className="page catalogue">
          <SearchBar initial={q} onSearch={setQ} />
          <div className="chips" role="tablist" aria-label="Categories">
            {[{ id: 'all', name: 'All' }, ...categories].map((c) => (
              <button key={c.id} type="button" role="tab" aria-selected={cat === c.id}
                className={`chip ${cat === c.id ? 'active' : ''}`} onClick={() => setCat(c.id)}>
                {c.name}
              </button>
            ))}
          </div>

          <CatalogueFilter
            filters={filters}
            count={list.length}
            sort={sort}
            onSort={setSort}
            onOpen={() => setDrawerOpen(true)}
            onRemove={removeChip}
            onClear={clearFilters}
          />

          {list.length ? (
            <div className="cat-grid">
              {list.map((p) => <AestheticProductCard key={p.id} product={p} />)}
            </div>
          ) : (
            <div className="empty">
              <SearchX size={42} strokeWidth={1.3} />
              <h3>No designs match</h3>
              <p>Try removing a filter or searching for something else.</p>
              <button type="button" className="btn btn-primary" onClick={clearFilters}>Clear Filters</button>
            </div>
          )}
        </div>
      )}

      <FilterDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        value={filters}
        onApply={applyDrawer}
        products={base}
      />
    </Layout>
  );
}
