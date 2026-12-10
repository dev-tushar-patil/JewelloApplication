import { useState } from 'react';
import { Coins, PiggyBank, ShoppingBag, ArrowDownLeft } from 'lucide-react';
import Layout from '../../components/Layout';
import { transactions, formatINR } from '../../data/products';

const icons = { 'gold-buy': Coins, 'gold-sell': ArrowDownLeft, scheme: PiggyBank, order: ShoppingBag };
const filters = [
  { id: 'all', label: 'All' },
  { id: 'gold', label: 'Digital Gold' },
  { id: 'scheme', label: 'Schemes' },
  { id: 'order', label: 'Orders' },
];

export default function Transactions() {
  const [f, setF] = useState('all');
  const list = transactions.filter((t) => f === 'all' || t.type.startsWith(f));
  return (
    <Layout title="Transactions">
      <div className="page">
        <div className="summary-grid">
          <div><span>Scheme saved</span><b>{formatINR(35000)}</b></div>
          <div><span>Gold held</span><b>4.286 g</b></div>
        </div>
        <div className="chips">
          {filters.map((x) => (
            <button key={x.id} type="button" className={`chip ${f === x.id ? 'active' : ''}`} onClick={() => setF(x.id)}>{x.label}</button>
          ))}
        </div>
        <ul className="txn-list">
          {list.map((t) => {
            const Icon = icons[t.type];
            return (
              <li key={t.id}>
                <span className="txn-ico"><Icon size={20} /></span>
                <div className="txn-main">
                  <strong>{t.title}</strong>
                  <span>{t.sub} · {t.date}</span>
                </div>
                <div className="txn-amt">
                  <b className={t.amount > 0 ? 'pos' : ''}>{t.amount > 0 ? '+' : '−'}{formatINR(Math.abs(t.amount))}</b>
                  <span>{t.status}</span>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </Layout>
  );
}
