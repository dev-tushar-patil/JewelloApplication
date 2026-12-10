import { ChevronRight } from 'lucide-react';
import Logo from '../../components/Logo';
import { GoldBars } from '../../components/Illustrations';
import { Dots, SkipLink, StepNav } from './OnboardingParts';
import { img } from '../../data/images';

export default function DigitalGold() {
  return (
    <main className="onb">
      <div className="onb-skip-row"><SkipLink /></div>
      <header className="onb-top onb-top-center">
        <Logo size="md" />
      </header>
      <h1 className="onb-title">Digital Gold &amp; Catalogue</h1>
      <p className="onb-text">
        Invest in digital gold and explore our exquisite jewellery collections for every occasion.
      </p>

      <div className="feature-cards">
        <div className="feature-card">
          <div className="feature-media"><GoldBars className="feature-svg" /></div>
          <div className="feature-body">
            <h3>Digital Gold</h3>
            <p>Buy • Sell • Hold</p>
          </div>
          <ChevronRight className="feature-arrow" size={22} />
        </div>
        <div className="feature-card">
          <div className="feature-media"><img src={img.ringPink} alt="Pink sapphire diamond ring" /></div>
          <div className="feature-body">
            <h3>Catalogue</h3>
            <p>Explore Jewellery Collections</p>
          </div>
          <ChevronRight className="feature-arrow" size={22} />
        </div>
      </div>

      <footer className="onb-bottom">
        <Dots active={2} />
        <StepNav back="/intro/schemes" next="/login" />
      </footer>
    </main>
  );
}
