import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Logo from '../../components/Logo';
import { Dots } from './OnboardingParts';
import { aes } from '../../data/aestheticImages';

export default function Welcome() {
  const navigate = useNavigate();
  return (
    <main className="onb onb-welcome">
      <div className="onb-silk" aria-hidden="true" />
      <header className="onb-top onb-top-center">
        <Logo size="lg" ornament />
      </header>

      <h1 className="onb-tagline">
        Your Jewellery Partner for Savings, Shopping &amp; More
      </h1>

      <div className="showcase">
        <div className="showcase-arch">
          <img
            src={aes.heroMinimalSet}
            alt="Delicate gold bar necklace, diamond studs and a ring on ivory silk"
            width="800"
            height="1000"
          />
        </div>
        <div className="showcase-podium" />
      </div>

      <footer className="onb-bottom">
        <Dots active={0} />
        <button type="button" className="btn btn-primary btn-wide" onClick={() => navigate('/intro/schemes')}>
          Get Started <ArrowRight size={20} />
        </button>
        <button type="button" className="text-link" onClick={() => navigate('/login')}>
          Skip
        </button>
      </footer>
    </main>
  );
}
