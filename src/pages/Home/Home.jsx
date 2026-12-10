import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, TrendingUp, ShieldCheck, BadgeCheck, RefreshCcw, Truck } from 'lucide-react';
import Layout from '../../components/Layout';
import SearchBar from '../../components/SearchBar';
import GoldRateTicker from '../../components/GoldRateTicker';
import SchemeCard from '../../components/SchemeCard';
import SchemeBenefitsModal from '../../components/SchemeBenefitsModal';
import { schemes } from '../../data/schemes';
import BannerSlider from '../../components/BannerSlider';
import QuickAccess from '../../components/QuickAccess';
import FeaturedCollections from '../../components/FeaturedCollections';
import SavingSchemeBanner from '../../components/SavingSchemeBanner';
import SectionHeader from '../../components/SectionHeader';
import { ProductRail } from '../../components/ProductCard';
import { GoldBars } from '../../components/Illustrations';
import { byTag, formatINR } from '../../data/products';
import { offers } from '../../data/banners';
import { occasions } from '../../data/categories';
import { goldRates } from '../../data/goldRates';
import { useApp } from '../../context/AppContext';

function Greeting() {
  const { user } = useApp();
  const h = new Date().getHours();
  const part = h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
  return (
    <p className="greeting">
      {part}, <b>{user?.name?.split(' ')[0]}</b> <span aria-hidden="true">✦</span>
    </p>
  );
}

function OfferCards() {
  const { notify } = useApp();
  return (
    <div className="hscroll hscroll-offers">
      {offers.map((o) => (
        <article key={o.id} className={`offer-card tone-${o.tone}`}>
          <div className="offer-copy">
            <span className="offer-tag">{o.tag}</span>
            <h3>{o.title}</h3>
            <p>{o.text}</p>
            <button type="button" className="offer-code" onClick={() => notify(`Code ${o.code} copied`)}>
              Use code <b>{o.code}</b>
            </button>
          </div>
          <img src={o.image} alt="" loading="lazy" />
        </article>
      ))}
    </div>
  );
}

function DigitalGoldPromo() {
  const navigate = useNavigate();
  return (
    <section className="gold-promo">
      <div className="gold-promo-copy">
        <span className="eyebrow"><TrendingUp size={14} /> +{goldRates.change24}% this week</span>
        <h2>Explore Digital Gold</h2>
        <p>Start with just ₹10. 24K 99.9% pure gold, stored safely in insured vaults.</p>
        <div className="gold-promo-rate">
          <span>Buy price</span>
          <b>{formatINR(goldRates.k24)}<small>/g</small></b>
        </div>
        <button type="button" className="btn btn-gold btn-sm" onClick={() => navigate('/digital-gold')}>
          Buy Gold <ArrowRight size={18} />
        </button>
      </div>
      <GoldBars className="gold-promo-art" />
    </section>
  );
}

function Occasions() {
  return (
    <div className="occasion-grid">
      {occasions.map((o) => (
        <Link key={o.id} to="/catalogue" className="occasion">
          <img src={o.image} alt="" loading="lazy" />
          <div className="occasion-copy">
            <h3>{o.name}</h3>
            <span>{o.note}</span>
          </div>
        </Link>
      ))}
    </div>
  );
}

const promises = [
  { icon: BadgeCheck, label: 'BIS Hallmarked' },
  { icon: ShieldCheck, label: 'Certified Diamonds' },
  { icon: RefreshCcw, label: 'Lifetime Exchange' },
  { icon: Truck, label: 'Insured Delivery' },
];

export default function Home() {
  const [benefitsFor, setBenefitsFor] = useState(null);
  return (
    <Layout chat>
      <div className="home">
        <Greeting />
        <SearchBar />
        <GoldRateTicker />
        <BannerSlider />
        <QuickAccess />
        <FeaturedCollections />
        <SavingSchemeBanner />

        <section className="section">
          <SectionHeader title="Our Saving Schemes" subtitle="Save monthly, earn a jeweller bonus" to="/schemes" />
          <div className="hscroll hscroll-schemes">
            {schemes.map((s) => (
              <SchemeCard key={s.id} scheme={s} onShowBenefits={setBenefitsFor} compact />
            ))}
          </div>
        </section>

        <section className="section">
          <SectionHeader title="Trending Jewellery" subtitle="Most loved this week" to="/catalogue?tag=trending" />
          <ProductRail items={byTag('trending')} />
        </section>

        <section className="section">
          <SectionHeader title="New Arrivals" subtitle="Freshly crafted designs" to="/catalogue?tag=new" />
          <ProductRail items={byTag('new')} badge="New" />
        </section>

        <section className="section">
          <SectionHeader title="Exclusive Offers" to="/offers" />
          <OfferCards />
        </section>

        <section className="section">
          <SectionHeader title="Best Sellers" subtitle="Our signature pieces" to="/catalogue?tag=best" />
          <ProductRail items={byTag('best')} badge="Bestseller" />
        </section>

        <DigitalGoldPromo />

        <section className="section">
          <SectionHeader title="Shop by Occasion" />
          <Occasions />
        </section>

        <section className="promises" aria-label="The Jwello promise">
          {promises.map(({ icon: Icon, label }) => (
            <div key={label}><Icon size={24} strokeWidth={1.5} /><span>{label}</span></div>
          ))}
        </section>

        <footer className="home-foot">
          <p className="home-foot-brand">Jwello</p>
          <p>Crafted with love · Since 1998</p>
        </footer>
      </div>
      <SchemeBenefitsModal scheme={benefitsFor} onClose={() => setBenefitsFor(null)} />
    </Layout>
  );
}
