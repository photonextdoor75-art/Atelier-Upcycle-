import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export const ScrollProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[2px] z-50 origin-left pointer-events-none"
      style={{
        scaleX,
        background: 'linear-gradient(90deg, #3B82F6 0%, #C8A86B 100%)',
      }}
      aria-hidden="true"
    />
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
  durationMs = 1000,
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
}

export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = '',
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
      className={`spotlight-card bg-[#0C111D]/90 backdrop-blur-md border border-white/[0.08] hover:border-[#3B82F6]/35 rounded-xl ${className}`}
    >
      <div className="spotlight-glow-dark" aria-hidden="true" />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
};
