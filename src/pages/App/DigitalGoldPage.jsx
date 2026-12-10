import { useState } from 'react';
import { TrendingUp, ShieldCheck, Lock, Vault } from 'lucide-react';
import Layout from '../../components/Layout';
import { GoldBars } from '../../components/Illustrations';
import { goldRates } from '../../data/categories';
import { formatINR } from '../../data/products';
import { useApp } from '../../context/AppContext';

const presets = [500, 1000, 2500, 5000];
const HOLDING_G = 4.286;

export default function DigitalGoldPage() {
  const [mode, setMode] = useState('buy');
  const [amount, setAmount] = useState(1000);
  const { notify } = useApp();
  const sellRate = Math.round(goldRates.k24 * 0.97);
  const rate = mode === 'buy' ? goldRates.k24 * 1.03 : sellRate; // buy incl. 3% GST
  const grams = amount > 0 ? amount / rate : 0;

  return (
    <Layout title="Digital Gold">
      <div className="page">
        <section className="dg-hero">
          <div>
            <span className="dg-label">Your gold balance</span>
            <b className="dg-balance">{HOLDING_G.toFixed(3)} g</b>
            <span className="dg-worth">Worth {formatINR(HOLDING_G * sellRate)}</span>
          </div>
          <GoldBars className="dg-art" />
        </section>

        <div className="dg-rates">
          <div><span>Buy (24K)</span><b>{formatINR(goldRates.k24)}/g</b></div>
          <div><span>Sell (24K)</span><b>{formatINR(sellRate)}/g</b></div>
          <div className="up"><TrendingUp size={16} /> +{goldRates.change24}%</div>
        </div>

        <section className="dg-card">
          <div className="seg" role="tablist">
            {['buy', 'sell'].map((m) => (
              <button key={m} type="button" role="tab" aria-selected={mode === m} className={mode === m ? 'active' : ''} onClick={() => setMode(m)}>
                {m === 'buy' ? 'Buy Gold' : 'Sell Gold'}
              </button>
            ))}
          </div>
          <label className="amount-field">
            <span>₹</span>
            <input
              type="number"
              inputMode="numeric"
              min="10"
              value={amount}
              onChange={(e) => setAmount(Math.max(0, Number(e.target.value)))}
              aria-label="Amount in rupees"
            />
          </label>
          <p className="amount-grams">≈ {grams.toFixed(4)} g of 24K gold {mode === 'buy' && <small>(incl. 3% GST)</small>}</p>
          <div className="preset-row">
            {presets.map((p) => (
              <button key={p} type="button" className={`chip ${amount === p ? 'active' : ''}`} onClick={() => setAmount(p)}>
                {formatINR(p)}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="btn btn-primary btn-block"
            disabled={amount < 10}
            onClick={() => notify(`${mode === 'buy' ? 'Purchase' : 'Sale'} is a demo — no payment processed`)}
          >
            {mode === 'buy' ? `Buy ${formatINR(amount)} of Gold` : `Sell ${formatINR(amount)} of Gold`}
          </button>
          <p className="dg-note">Rates locked for 4:59 min · Demo values</p>
        </section>

        <div className="trust-row">
          <div><ShieldCheck size={22} /><span>99.9% Pure 24K</span></div>
          <div><Vault size={22} /><span>Insured Vaults</span></div>
          <div><Lock size={22} /><span>Secure &amp; Easy</span></div>
        </div>
      </div>
    </Layout>
  );
}
