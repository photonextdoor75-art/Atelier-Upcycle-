import React, { useEffect, useRef, useState } from 'react';

interface MaskRevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}

export const MaskReveal: React.FC<MaskRevealProps> = ({
  children,
  className = '',
  delayMs = 0,
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`mask-reveal-box ${className}`}>
      <div
        className={`mask-reveal-inner ${visible ? 'is-visible' : ''}`}
        style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
      >
        {children}
      </div>
    </div>
  );
};

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  durationMs?: number;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  target,
  suffix = '',
  durationMs = 1100,
}) => {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [value, setValue] = useState<number>(target);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setValue(target);
      return;
    }

    let rafId = 0;

    const startAnimation = () => {
      if (hasAnimated.current) return;
      hasAnimated.current = true;
      const startTime = performance.now();

      const step = (now: number) => {
        const progress = Math.min((now - startTime) / durationMs, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setValue(Math.round(eased * target));
        if (progress < 1) {
          rafId = requestAnimationFrame(step);
        } else {
          setValue(target);
        }
      };

      setValue(0);
      rafId = requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            startAnimation();
            observer.disconnect();
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [target, durationMs]);

  return (
    <span ref={ref} className="tabular-nums">
      {value}
      {suffix}
    </span>
  );
};

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'light' | 'dark';
}

export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = '',
  variant = 'light',
}) => {
  const cardRef = useRef<HTMLDivElement | null>(null);

  const updateSpot = (clientX: number, clientY: number, opacity: string) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--spot-x', `${clientX - rect.left}px`);
    card.style.setProperty('--spot-y', `${clientY - rect.top}px`);
    card.style.setProperty('--spot-opacity', opacity);
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={(e) => updateSpot(e.clientX, e.clientY, '1')}
      onPointerLeave={() => {
        const card = cardRef.current;
        if (card) card.style.setProperty('--spot-opacity', '0');
      }}
      onTouchMove={(e) => {
        if (e.touches[0]) updateSpot(e.touches[0].clientX, e.touches[0].clientY, '1');
      }}
      onTouchEnd={() => {
        const card = cardRef.current;
        if (card) card.style.setProperty('--spot-opacity', '0');
      }}
      className={`spotlight-card ${className}`}
    >
      <div
        className={variant === 'dark' ? 'spotlight-glow-dark' : 'spotlight-glow'}
        aria-hidden="true"
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
};
