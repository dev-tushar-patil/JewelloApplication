import { useEffect, useState } from 'react';
import { TrendingUp, ShieldCheck, Lock, Vault } from 'lucide-react';
import Layout from '../../components/Layout';
import { GoldBars } from '../../components/Illustrations';
import MetalSwitchCards from '../../components/MetalSwitchCards';
import PriceTrendChart from '../../components/PriceTrendChart';
import { digitalMetals } from '../../data/digitalMetals';
import { formatINR } from '../../data/products';
import { useApp } from '../../context/AppContext';

/**
 * Digital Gold / Digital Silver module (frontend demo only — no real
 * transactions, holdings or payments). `metal` is 'gold' or 'silver'.
 */
export default function DigitalMetalPage({ metal: metalId = 'gold' }) {
  const metal = digitalMetals[metalId];
  const [mode, setMode] = useState('buy');
  const [amount, setAmount] = useState(metal.presets[1]);
  const { notify } = useApp();

  // Reset the form when switching between Gold and Silver.
  useEffect(() => { setMode('buy'); setAmount(metal.presets[1]); }, [metal]);

  const rate = mode === 'buy' ? metal.buyRate : metal.sellRate;
  const grams = amount > 0 ? amount / rate : 0;
  const balanceDigits = metal.id === 'gold' ? 3 : 2;
  const verb = mode === 'buy' ? 'Buy' : 'Sell';

  return (
    <Layout title={metal.name}>
      <div className={`page dm-page dm-${metal.id}`}>
        <MetalSwitchCards active={metal.id} />

        <section className={`dg-hero dg-hero-${metal.id}`}>
          <div>
            <span className="dg-label">Your {metal.short.toLowerCase()} balance</span>
            <b className="dg-balance">{metal.holding.toFixed(balanceDigits)} g</b>
            <span className="dg-worth">Worth {formatINR(Math.round(metal.holding * metal.sellRate))}</span>
            <span className="dg-purity">{metal.purity}</span>
          </div>
          <GoldBars className={`dg-art dg-art-${metal.id}`} />
        </section>

        <div className="dg-rates">
          <div><span>Buy rate</span><b>{formatINR(metal.rate)}/g</b></div>
          <div><span>Sell rate</span><b>{formatINR(metal.sellRate)}/g</b></div>
          <div className="up"><TrendingUp size={16} /> +{metal.change}%</div>
        </div>

        <PriceTrendChart metal={metal} />

        <section className="dg-card">
          <div className="seg" role="tablist">
            {['buy', 'sell'].map((m) => (
              <button key={m} type="button" role="tab" aria-selected={mode === m} className={mode === m ? 'active' : ''} onClick={() => setMode(m)}>
                {m === 'buy' ? `Buy ${metal.short}` : `Sell ${metal.short}`}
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
          <p className="amount-grams">
            ≈ {grams.toFixed(metal.decimals)} g of {metal.id === 'gold' ? '24K gold' : '999 silver'}{' '}
            {mode === 'buy' && <small>(incl. 3% GST)</small>}
          </p>
          <div className="preset-row">
            {metal.presets.map((p) => (
              <button key={p} type="button" className={`chip ${amount === p ? 'active' : ''}`} onClick={() => setAmount(p)}>
                {formatINR(p)}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="btn btn-primary btn-block"
            disabled={amount < 10}
            onClick={() => notify(`${mode === 'buy' ? 'Purchase' : 'Sale'} of ${metal.short.toLowerCase()} is a demo — no payment processed`)}
          >
            {verb} {formatINR(amount)} of {metal.short}
          </button>
          <p className="dg-note">Rates locked for 4:59 min · Demo values</p>
        </section>

        <div className="trust-row">
          <div><ShieldCheck size={22} /><span>{metal.id === 'gold' ? '99.9% Pure 24K' : '999 Fine Silver'}</span></div>
          <div><Vault size={22} /><span>Insured Vaults</span></div>
          <div><Lock size={22} /><span>Secure &amp; Easy</span></div>
        </div>
      </div>
    </Layout>
  );
}
