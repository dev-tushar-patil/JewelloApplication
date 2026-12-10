import { Link } from 'react-router-dom';
import { categories } from '../data/categories';
import SectionHeader from './SectionHeader';

export default function FeaturedCollections() {
  return (
    <section className="section">
      <SectionHeader title="Featured Collections" to="/catalogue" />
      <div className="hscroll">
        {categories.map((c) => (
          <Link key={c.id} to={`/catalogue?cat=${c.id}`} className="cat-card">
            <div className="cat-img"><img src={c.image} alt="" loading="lazy" /></div>
            <span>{c.name}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
