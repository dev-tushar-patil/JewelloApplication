import { useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export function Dots({ active, total = 3 }) {
  return (
    <div className="dots" role="tablist" aria-label={`Step ${active + 1} of ${total}`}>
      {Array.from({ length: total }).map((_, i) => (
        <span key={i} className={i === active ? 'dot active' : 'dot'} />
      ))}
    </div>
  );
}

export function SkipLink({ className = '' }) {
  const navigate = useNavigate();
  return (
    <button type="button" className={`skip-btn ${className}`} onClick={() => navigate('/login')}>
      Skip
    </button>
  );
}

/** Navigate between onboarding steps, remembering the direction for the slide transition. */
export function useStepNavigate() {
  const navigate = useNavigate();
  return (to, dir) => navigate(to, { state: { dir } });
}

/** Class that slides the page in from the side it was swiped/stepped from. */
export function useSlideClass() {
  const { state } = useLocation();
  if (state?.dir === 'next') return 'onb-in-next';
  if (state?.dir === 'prev') return 'onb-in-prev';
  return '';
}

const SWIPE_MIN = 60;    // px of horizontal travel needed
const SWIPE_RATIO = 1.4; // must be clearly more horizontal than vertical

/**
 * Lightweight finger-swipe navigation (touch events only, no dependencies).
 * Swipe left → next, swipe right → previous. Taps never travel far enough to
 * trigger it, so buttons keep working normally.
 */
export function useSwipeNav({ prev, next }) {
  const go = useStepNavigate();
  const start = useRef(null);
  return {
    onTouchStart: (e) => {
      if (e.touches.length !== 1) { start.current = null; return; }
      const t = e.touches[0];
      start.current = { x: t.clientX, y: t.clientY, at: Date.now() };
    },
    onTouchEnd: (e) => {
      const s = start.current;
      start.current = null;
      if (!s) return;
      const t = e.changedTouches[0];
      const dx = t.clientX - s.x;
      const dy = t.clientY - s.y;
      if (Math.abs(dx) < SWIPE_MIN || Math.abs(dx) < Math.abs(dy) * SWIPE_RATIO || Date.now() - s.at > 900) return;
      if (dx < 0 && next) go(next, 'next');
      if (dx > 0 && prev) go(prev, 'prev');
    },
    onTouchCancel: () => { start.current = null; },
  };
}

export function StepNav({ back, next }) {
  const go = useStepNavigate();
  return (
    <div className="step-nav">
      <button type="button" className="btn btn-outline" onClick={() => go(back, 'prev')}>
        <ArrowLeft size={18} /> Back
      </button>
      <button type="button" className="btn btn-primary" onClick={() => go(next, 'next')}>
        Next <ArrowRight size={18} />
      </button>
    </div>
  );
}
