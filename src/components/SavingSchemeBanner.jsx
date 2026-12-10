import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { GiftBox } from './Illustrations';

export default function SavingSchemeBanner() {
  const navigate = useNavigate();
  return (
    <section className="promo promo-scheme">
      <div className="promo-copy">
        <h2>Monthly Saving Scheme</h2>
        <p>Save systematically and own your favourite jewellery</p>
        <button type="button" className="btn btn-primary btn-sm" onClick={() => navigate('/schemes')}>
          Join a Scheme <ArrowRight size={18} />
        </button>
      </div>
      <GiftBox className="promo-art" />
    </section>
  );
}
