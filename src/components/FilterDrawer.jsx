import { useEffect, useState } from 'react';
import { ChevronDown, SlidersHorizontal, Star, Check } from 'lucide-react';
import Sheet from './Sheet';
import {
  priceRanges, weightRanges, optionGroups, ratingOptions, emptyFilters, countFilters, applyFilters,
} from '../data/filters';

function Section({ title, count, open, onToggle, children }) {
  return (
    <section className={`fd-section ${open ? 'is-open' : ''}`}>
      <button type="button" className="fd-head" aria-expanded={open} onClick={onToggle}>
        <span>{title}</span>
        {count > 0 && <em>{count}</em>}
        <ChevronDown size={18} className="fd-chev" />
      </button>
      {open && <div className="fd-body">{children}</div>}
    </section>
  );
}

function CheckOption({ checked, onChange, children }) {
  return (
    <label className={`fd-check ${checked ? 'is-on' : ''}`}>
      <input type="checkbox" checked={checked} onChange={onChange} />
      <span className="fd-box" aria-hidden="true">{checked && <Check size={13} strokeWidth={3} />}</span>
      <span>{children}</span>
    </label>
  );
}

const toggle = (arr, id) => (arr.includes(id) ? arr.filter((x) => x !== id) : [...arr, id]);

/**
 * Bottom-sheet filter drawer. Edits a draft copy; changes apply only on "Apply Filters".
 */
export default function FilterDrawer({ open, onClose, value, onApply, products }) {
  const [draft, setDraft] = useState(value);
  const [openKey, setOpenKey] = useState('price');

  useEffect(() => { if (open) setDraft(value); }, [open, value]);

  const set = (patch) => setDraft((d) => ({ ...d, ...patch }));
  const sec = (key) => ({ open: openKey === key, onToggle: () => setOpenKey(openKey === key ? null : key) });
  const resultCount = applyFilters(products, draft).length;
  const total = countFilters(draft);

  return (
    <Sheet
      open={open}
      onClose={onClose}
      labelledBy="filter-title"
      icon={<SlidersHorizontal size={20} />}
      title="Filters"
      subtitle={total ? `${total} selected · ${resultCount} designs` : `${resultCount} designs`}
      footer={(
        <div className="fd-actions">
          <button type="button" className="btn btn-outline" onClick={() => setDraft(emptyFilters())} disabled={!total}>
            Clear All
          </button>
          <button type="button" className="btn btn-primary" onClick={() => { onApply(draft); onClose(); }}>
            Apply Filters{total ? ` (${total})` : ''}
          </button>
        </div>
      )}
    >
      <Section title="Price Range" count={draft.prices.length + (draft.priceMin !== '' || draft.priceMax !== '' ? 1 : 0)} {...sec('price')}>
        <div className="fd-grid">
          {priceRanges.map((r) => (
            <CheckOption key={r.id} checked={draft.prices.includes(r.id)} onChange={() => set({ prices: toggle(draft.prices, r.id) })}>
              {r.label}
            </CheckOption>
          ))}
        </div>
        <p className="fd-label">Custom range</p>
        <div className="fd-range">
          <label>
            <span>Min ₹</span>
            <input type="number" inputMode="numeric" min="0" placeholder="0" value={draft.priceMin}
              onChange={(e) => set({ priceMin: e.target.value })} aria-label="Minimum price" />
          </label>
          <i>–</i>
          <label>
            <span>Max ₹</span>
            <input type="number" inputMode="numeric" min="0" placeholder="Any" value={draft.priceMax}
              onChange={(e) => set({ priceMax: e.target.value })} aria-label="Maximum price" />
          </label>
        </div>
      </Section>

      <Section title="Gold Weight (grams)" count={draft.weights.length} {...sec('weight')}>
        <div className="fd-pills">
          {weightRanges.map((r) => (
            <button key={r.id} type="button" aria-pressed={draft.weights.includes(r.id)}
              className={`chip ${draft.weights.includes(r.id) ? 'active' : ''}`}
              onClick={() => set({ weights: toggle(draft.weights, r.id) })}>
              {r.label}
            </button>
          ))}
        </div>
      </Section>

      {optionGroups.map((g) => (
        <Section key={g.key} title={g.title} count={draft[g.key].length} {...sec(g.key)}>
          <div className="fd-grid">
            {g.options.map((o) => (
              <CheckOption key={o.id} checked={draft[g.key].includes(o.id)} onChange={() => set({ [g.key]: toggle(draft[g.key], o.id) })}>
                {o.label}
              </CheckOption>
            ))}
          </div>
        </Section>
      ))}

      <Section title="Customer Rating" count={draft.rating ? 1 : 0} {...sec('rating')}>
        <div className="fd-pills">
          {ratingOptions.map((r) => (
            <button key={r.id} type="button" aria-pressed={draft.rating === r.id}
              className={`chip ${draft.rating === r.id ? 'active' : ''}`}
              onClick={() => set({ rating: draft.rating === r.id ? null : r.id })}>
              <Star size={13} fill="currentColor" /> {r.label}
            </button>
          ))}
        </div>
      </Section>
    </Sheet>
  );
}
