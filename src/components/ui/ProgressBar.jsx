import { useEffect, useRef, useState } from 'react';

export function ProgressBar({ width, variant = 'primary' }) {
  const [filled, setFilled] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => setFilled(true), 250);
    return () => clearTimeout(timer);
  }, []);

  const fillColor =
    variant === 'secondary'
      ? 'linear-gradient(90deg, var(--secondary) 0%, #005040 100%)'
      : 'linear-gradient(90deg, var(--primary) 0%, var(--primary-dim) 100%)';

  return (
    <div
      ref={ref}
      style={{
        width: '100%',
        height: 5,
        background: 'var(--surface-high)',
        borderRadius: 'var(--radius-full)',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          height: '100%',
          borderRadius: 'var(--radius-full)',
          background: fillColor,
          width: filled ? `${width}%` : '0%',
          transition: 'width 1.2s cubic-bezier(0.34, 1.1, 0.64, 1)',
        }}
      />
    </div>
  );
}
