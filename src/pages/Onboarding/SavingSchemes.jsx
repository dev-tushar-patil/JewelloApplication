import { CalendarDays } from 'lucide-react';
import Logo from '../../components/Logo';
import { CalendarCoins } from '../../components/Illustrations';
import { Dots, SkipLink, StepNav, useSlideClass, useSwipeNav } from './OnboardingParts';

const plans = ['12 Month Scheme', '24 Month Scheme', '36 Month Scheme'];

export default function SavingSchemes() {
  const swipe = useSwipeNav({ prev: '/welcome', next: '/intro/gold' });
  const slide = useSlideClass();
  return (
    <main className={`onb onb-swipe ${slide}`} {...swipe}>
      <div className="onb-skip-row"><SkipLink /></div>
      <header className="onb-top onb-top-center">
        <Logo size="md" ornament />
      </header>
      <h1 className="onb-title">Monthly Saving Schemes</h1>
      <p className="onb-text">
        Plan your jewellery purchase with flexible monthly savings and exclusive benefits.
      </p>

      <CalendarCoins className="onb-illus" />

      <ul className="scheme-list">
        {plans.map((p) => (
          <li key={p}>
            <span className="scheme-ico"><CalendarDays size={22} strokeWidth={1.6} /></span>
            {p}
          </li>
        ))}
      </ul>

      <footer className="onb-bottom">
        <Dots active={1} />
        <StepNav back="/welcome" next="/intro/gold" />
      </footer>
    </main>
  );
}
