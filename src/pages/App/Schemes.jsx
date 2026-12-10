import { useState } from 'react';
import { CalendarDays, Check } from 'lucide-react';
import Layout from '../../components/Layout';
import { CalendarCoins } from '../../components/Illustrations';
import { schemes, formatINR } from '../../data/products';
import { useApp } from '../../context/AppContext';

const monthlyOptions = [2000, 5000, 10000, 25000];

export default function Schemes() {
  const [selected, setSelected] = useState('s12');
  const [monthly, setMonthly] = useState(5000);
  const { notify } = useApp();
  const s = schemes.find((x) => x.id === selected);
  const total = s.months * monthly;

  return (
    <Layout title="Saving Schemes" back>
      <div className="page">
        <section className="active-scheme">
          <div>
            <span className="dg-label">Active · Swarna 12 Month Plan</span>
            <b>7 of 12 instalments paid</b>
            <div className="progress"><i style={{ width: `${(7 / 12) * 100}%` }} /></div>
            <span className="dg-worth">Next due: 05 Jan 2027 · {formatINR(5000)}</span>
          </div>
        </section>

        <CalendarCoins className="schemes-illus" />

        <h2 className="block-title">Choose a plan</h2>
        <div className="plan-list">
          {schemes.map((x) => (
            <button key={x.id} type="button" className={`plan ${selected === x.id ? 'active' : ''}`} onClick={() => setSelected(x.id)}>
              <CalendarDays size={22} strokeWidth={1.6} />
              <div>
                <strong>{x.months} Month Scheme</strong>
                <span>{x.bonus}</span>
              </div>
              {x.highlight && <em>{x.highlight}</em>}
              <span className="plan-check">{selected === x.id && <Check size={14} />}</span>
            </button>
          ))}
        </div>

        <h2 className="block-title">Monthly instalment</h2>
        <div className="preset-row">
          {monthlyOptions.map((m) => (
            <button key={m} type="button" className={`chip ${monthly === m ? 'active' : ''}`} onClick={() => setMonthly(m)}>
              {formatINR(m)}
            </button>
          ))}
        </div>

        <section className="bill">
          <div><span>You save</span><span>{formatINR(total)}</span></div>
          <div><span>Benefit</span><span className="free">{s.bonus}</span></div>
          <div className="bill-total"><span>Redeem value</span><span>{formatINR(total + (s.months === 12 ? monthly : 0))}+</span></div>
        </section>
        <button type="button" className="btn btn-primary btn-block" onClick={() => notify('Scheme enrolment is a demo preview')}>
          Join {s.months} Month Scheme
        </button>
      </div>
    </Layout>
  );
}
