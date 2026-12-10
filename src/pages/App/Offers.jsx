import Layout from '../../components/Layout';
import { offers } from '../../data/banners';
import { useApp } from '../../context/AppContext';

export default function Offers() {
  const { notify } = useApp();
  return (
    <Layout title="Offers" back>
      <div className="page offers-page">
        {offers.map((o) => (
          <article key={o.id} className={`offer-card offer-card-wide tone-${o.tone}`}>
            <div className="offer-copy">
              <span className="offer-tag">{o.tag}</span>
              <h3>{o.title}</h3>
              <p>{o.text}</p>
              <button type="button" className="offer-code" onClick={() => notify(`Code ${o.code} copied`)}>
                Use code <b>{o.code}</b>
              </button>
            </div>
            <img src={o.image} alt="" />
          </article>
        ))}
        <p className="version">Offers valid till 31 Dec 2026 · T&amp;C apply</p>
      </div>
    </Layout>
  );
}
