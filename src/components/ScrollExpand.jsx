import { useEffect, useRef, useState } from 'react';
import './ScrollExpand.css';

function ScrollExpand({
  src = '/hero.jpeg',
  alt = 'Hero',
  duration = 2000,
  instant = false,
}) {
  const [autoProgress, setAutoProgress] = useState(instant ? 1 : 0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const frameRef = useRef(0);

  useEffect(() => {
    if (instant) {
      setAutoProgress(1);
      return undefined;
    }

    const startTime = performance.now();

    const animate = (now) => {
      const t = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setAutoProgress(eased);
      if (t < 1) {
        frameRef.current = requestAnimationFrame(animate);
      }
    };

    frameRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameRef.current);
  }, [duration, instant]);

  useEffect(() => {
    const onScroll = () => {
      setScrollProgress(Math.min(1, window.scrollY / window.innerHeight));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const progress = Math.max(autoProgress, scrollProgress);

  const width = 60 + progress * 40;
  const height = 35 + progress * 65;
  const radius = 24 * (1 - progress);

  return (
    <section className="expand-section">
      <div className="expand-sticky">
        <img
          src={src}
          alt={alt}
          className="expand-image"
          style={{
            width: `${width}vw`,
            height: `${height}vh`,
            borderRadius: `${radius}px`,
          }}
        />
      </div>
    </section>
  );
}

export default ScrollExpand;