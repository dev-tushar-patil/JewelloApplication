import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Mic, Camera } from 'lucide-react';
import { allProducts, formatINR } from '../data/products';
import { useApp } from '../context/AppContext';

export default function SearchBar({ initial = '', onSearch }) {
  const [q, setQ] = useState(initial);
  const [focused, setFocused] = useState(false);
  const navigate = useNavigate();
  const { notify } = useApp();

  const suggestions = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t || onSearch) return [];
    return allProducts
      .filter((p) => p.name.toLowerCase().includes(t) || p.category.includes(t) || p.metal.toLowerCase().includes(t))
      .slice(0, 5);
  }, [q, onSearch]);

  const submit = (e) => {
    e.preventDefault();
    if (onSearch) onSearch(q);
    else navigate(`/catalogue?q=${encodeURIComponent(q.trim())}`);
  };

  return (
    <form className="search" role="search" onSubmit={submit}>
      <Search size={22} strokeWidth={1.8} className="search-ico" />
      <input
        type="search"
        value={q}
        placeholder="Search for jewellery, schemes and more..."
        aria-label="Search"
        onChange={(e) => { setQ(e.target.value); onSearch?.(e.target.value); }}
        onFocus={() => setFocused(true)}
        onBlur={() => setTimeout(() => setFocused(false), 150)}
      />
      <button type="button" className="search-act" aria-label="Voice search" onClick={() => notify('Listening… (voice search demo)')}>
        <Mic size={20} strokeWidth={1.8} />
      </button>
      <span className="search-div" />
      <button type="button" className="search-act" aria-label="Search by image" onClick={() => notify('Image search is a demo preview')}>
        <Camera size={21} strokeWidth={1.8} />
      </button>

      {focused && suggestions.length > 0 && (
        <ul className="search-suggest">
          {suggestions.map((p) => (
            <li key={p.id}>
              <button type="button" onMouseDown={() => navigate(`/product/${p.id}`)}>
                <img src={p.image} alt="" />
                <span>{p.name}<small>{p.metal}</small></span>
                <b>{formatINR(p.price)}</b>
              </button>
            </li>
          ))}
        </ul>
      )}
    </form>
  );
}
