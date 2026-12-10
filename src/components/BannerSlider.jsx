import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { banners } from '../data/banners';

const INTERVAL = 4500;

export default function BannerSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touch = useRef(null);
  const navigate = useNavigate();
  const count = banners.length;

  const go = useCallback((i) => setIndex((i + count) % count), [count]);

  useEffect(() => {
    if (paused) return undefined;
    const t = setTimeout(() => go(index + 1), INTERVAL);
    return () => clearTimeout(t);
  }, [index, paused, go]);

  const onTouchStart = (e) => {
    touch.current = e.touches[0].clientX;
    setPaused(true);
  };
  const onTouchEnd = (e) => {
    if (touch.current != null) {
      const dx = e.changedTouches[0].clientX - touch.current;
      if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
    }
    touch.current = null;
    setPaused(false);
  };

  return (
    <section
      className="slider"
      aria-roledescription="carousel"
      aria-label="Featured offers"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className="slider-track" style={{ transform: `translateX(-${index * 100}%)` }}>
        {banners.map((b, i) => (
          <article className="slide" key={b.id} aria-hidden={i !== index}>
            <div className="slide-copy">
              {b.eyebrow && <span className="slide-eyebrow">{b.eyebrow}</span>}
              <h2>{b.title}</h2>
              <p>{b.text}</p>
              <button type="button" className="btn btn-primary btn-sm" tabIndex={i === index ? 0 : -1} onClick={() => navigate(b.to)}>
                {b.cta} <ArrowRight size={18} />
              </button>
            </div>
            <div className="slide-media">
              <img src={b.image} alt="" width="800" height="800" loading={i === 0 ? 'eager' : 'lazy'} />
            </div>
          </article>
        ))}
      </div>
      <div className="slider-dots">
        {banners.map((b, i) => (
          <button
            key={b.id}
            type="button"
            aria-label={`Show banner ${i + 1}`}
            className={i === index ? 'dot active' : 'dot'}
            onClick={() => go(i)}
          />
        ))}
      </div>
    </section>
  );
}
