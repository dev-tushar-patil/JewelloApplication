import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function SectionHeader({ title, to, action = 'View All', subtitle }) {
  return (
    <div className="section-head">
      <div>
        <h2>{title}</h2>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {to && (
        <Link to={to} className="view-all">
          {action} <ArrowRight size={18} />
        </Link>
      )}
    </div>
  );
}
