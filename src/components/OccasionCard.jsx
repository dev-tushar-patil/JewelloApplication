import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function OccasionCard({ occasion }) {
  return (
    <Link to={`/catalogue?occasion=${occasion.id}`} className="occasion-card">
      <div className="occasion-media">
        <img src={occasion.image} alt="" loading="lazy" width="640" height="800" />
      </div>
      <div className="occasion-label">
        <div>
          <h3>{occasion.name}</h3>
          <span>{occasion.note}</span>
        </div>
        <ArrowUpRight size={18} />
      </div>
    </Link>
  );
}
