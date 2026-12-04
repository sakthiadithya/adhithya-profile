import { useEffect, useRef, useState } from 'react';
import './TextPressure.css';

function TextPressure({ text = 'Text Pressure', minWeight = 200, maxWeight = 900, radius = 160 }) {
  const containerRef = useRef(null);
  const spansRef = useRef([]);
  const mouseRef = useRef({ x: 0, y: 0 });
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const onMove = (e) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    const onTouch = (e) => {
      const t = e.touches[0];
      mouseRef.current = { x: t.clientX, y: t.clientY };
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('touchmove', onTouch, { passive: true });

    const rect = containerRef.current.getBoundingClientRect();
    mouseRef.current = {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    };
    setReady(true);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('touchmove', onTouch);
    };
  }, []);

  useEffect(() => {
    let frame;

    const animate = () => {
      spansRef.current.forEach((span) => {
        if (!span) return;
        const rect = span.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dist = Math.hypot(mouseRef.current.x - cx, mouseRef.current.y - cy);
        const closeness = Math.max(0, 1 - dist / radius);

        const weight = Math.round(minWeight + closeness * (maxWeight - minWeight));
        const width = Math.round(60 + closeness * 80);
        const slant = Math.round(closeness * -8);

        span.style.fontVariationSettings = `'wght' ${weight}, 'wdth' ${width}, 'slnt' ${slant}`;
      });
      frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [minWeight, maxWeight, radius, ready]);

  return (
    <h1 ref={containerRef} className="pressure">
      {text.split('').map((char, i) => (
        <span
          key={i}
          ref={(el) => (spansRef.current[i] = el)}
          className="pressure-char"
        >
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
    </h1>
  );
}

export default TextPressure;