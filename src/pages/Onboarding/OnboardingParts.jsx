import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export function Dots({ active, total = 3 }) {
  return (
    <div className="dots" role="tablist" aria-label={`Step ${active + 1} of ${total}`}>
      {Array.from({ length: total }).map((_, i) => (
        <span key={i} className={i === active ? 'dot active' : 'dot'} />
      ))}
    </div>
  );
}

export function SkipLink({ className = '' }) {
  const navigate = useNavigate();
  return (
    <button type="button" className={`skip-btn ${className}`} onClick={() => navigate('/login')}>
      Skip
    </button>
  );
}

export function StepNav({ back, next }) {
  const navigate = useNavigate();
  return (
    <div className="step-nav">
      <button type="button" className="btn btn-outline" onClick={() => navigate(back)}>
        <ArrowLeft size={18} /> Back
      </button>
      <button type="button" className="btn btn-primary" onClick={() => navigate(next)}>
        Next <ArrowRight size={18} />
      </button>
    </div>
  );
}
