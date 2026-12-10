import { SlidersHorizontal, X, ArrowUpDown } from 'lucide-react';
import { activeFilterChips, countFilters } from '../data/filters';

export const sorts = {
  featured: { label: 'Featured', fn: () => 0 },
  low: { label: 'Price: Low to High', fn: (a, b) => a.price - b.price },
  high: { label: 'Price: High to Low', fn: (a, b) => b.price - a.price },
  rating: { label: 'Top Rated', fn: (a, b) => b.rating - a.rating },
  light: { label: 'Weight: Lightest', fn: (a, b) => a.weight - b.weight },
};

/** Toolbar above the catalogue grid: Filter button, sort, result count and removable chips. */
export default function CatalogueFilter({ filters, onOpen, onRemove, onClear, sort, onSort, count }) {
  const n = countFilters(filters);
  const chips = activeFilterChips(filters);

  return (
    <div className="cf">
      <div className="cf-bar">
        <button type="button" className={`cf-btn ${n ? 'has-count' : ''}`} onClick={onOpen}>
          <SlidersHorizontal size={17} /> Filter
          {n > 0 && <span className="cf-count">{n}</span>}
        </button>
        <label className="cf-sort">
          <ArrowUpDown size={15} />
          <select value={sort} onChange={(e) => onSort(e.target.value)} aria-label="Sort by">
            {Object.entries(sorts).map(([k, s]) => <option key={k} value={k}>{s.label}</option>)}
          </select>
        </label>
        <span className="cf-results">{count} designs</span>
      </div>
      {chips.length > 0 && (
        <div className="cf-chips">
          {chips.map((c) => (
            <button key={`${c.group}-${c.id}`} type="button" className="cf-chip" onClick={() => onRemove(c)}>
              {c.label} <X size={13} />
            </button>
          ))}
          <button type="button" className="cf-clear" onClick={onClear}>Clear all</button>
        </div>
      )}
    </div>
  );
}
