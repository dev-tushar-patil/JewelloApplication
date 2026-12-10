import { useState } from 'react';
import Layout from '../../components/Layout';
import SchemeCard from '../../components/SchemeCard';
import SchemeBenefitsModal from '../../components/SchemeBenefitsModal';
import { schemes, findScheme, activeEnrolment } from '../../data/schemes';
import { formatINR } from '../../data/products';

export default function Schemes() {
  const [benefitsFor, setBenefitsFor] = useState(null);
  const active = findScheme(activeEnrolment.schemeId);

  return (
    <Layout title="Saving Schemes" back>
      <div className="page">
        <section className="active-scheme">
          <div>
            <span className="dg-label">Active · {active.name}</span>
            <b>{activeEnrolment.paid} of {active.months} instalments paid</b>
            <div className="progress"><i style={{ width: `${(activeEnrolment.paid / active.months) * 100}%` }} /></div>
            <span className="dg-worth">Next due: {activeEnrolment.nextDue} · {formatINR(active.monthly)}</span>
          </div>
        </section>

        <div>
          <h2 className="block-title">Choose a scheme</h2>
          <p className="block-sub">Save monthly and get a jeweller bonus on completion.</p>
        </div>

        <div className="scheme-stack">
          {schemes.map((s) => (
            <SchemeCard key={s.id} scheme={s} onShowBenefits={setBenefitsFor} />
          ))}
        </div>
        <p className="version">Illustrative scheme values for demonstration.</p>
      </div>
      <SchemeBenefitsModal scheme={benefitsFor} onClose={() => setBenefitsFor(null)} />
    </Layout>
  );
}
