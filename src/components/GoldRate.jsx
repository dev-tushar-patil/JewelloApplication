import { useNavigate } from 'react-router-dom';
import { Volume2, ChevronRight } from 'lucide-react';
import { goldRates } from '../data/categories';
import { formatINR } from '../data/products';

export default function GoldRate() {
  const navigate = useNavigate();
  return (
    <button type="button" className="gold-rate" onClick={() => navigate('/digital-gold')}>
      <Volume2 size={22} className="gold-rate-ico" fill="currentColor" />
      <span className="gold-rate-label">Today&apos;s Gold Rate:</span>
      <span className="gold-rate-vals">
        <span>24K <b>{formatINR(goldRates.k24)}/g</b></span>
        <i>|</i>
        <span>22K <b>{formatINR(goldRates.k22)}/g</b></span>
      </span>
      <ChevronRight size={20} className="gold-rate-arrow" />
    </button>
  );
}
