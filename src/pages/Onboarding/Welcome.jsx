import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Logo from '../../components/Logo';
import { Dots, useSlideClass, useStepNavigate, useSwipeNav } from './OnboardingParts';
import heroImage from '../../assets/images/aesthetic/hero-rose-set.jpg';

export default function Welcome() {
  const navigate = useNavigate();
  const go = useStepNavigate();
  const swipe = useSwipeNav({ next: '/intro/schemes' });
  const slide = useSlideClass();

  return (
    <main className={`onb onb-welcome onb-hero onb-swipe ${slide}`} {...swipe}>
      {/* Full-bleed editorial photograph, blended into the lavender-white background */}
      <div className="hero-photo" aria-hidden="true">
        <img src={heroImage} alt="" width="1100" height="1649" fetchpriority="high" />
      </div>

      <button type="button" className="hero-skip" onClick={() => navigate('/login')}>
        Skip <ArrowRight size={18} />
      </button>

      <header className="hero-brand">
        <Logo size="lg" ornament />
        <h1 className="onb-tagline">Your Jewellery Partner for Savings, Shopping &amp; More</h1>
      </header>

      <footer className="onb-bottom">
        <Dots active={0} />
        <button type="button" className="btn btn-primary btn-wide" onClick={() => go('/intro/schemes', 'next')}>
          Get Started <ArrowRight size={20} />
        </button>
      </footer>
    </main>
  );
}
