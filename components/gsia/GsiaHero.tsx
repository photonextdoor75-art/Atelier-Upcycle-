import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Sovereign3DHero } from './Sovereign3DHero';
import { AnimatedCounter } from './MotionPrimitives';

interface GsiaHeroProps {
  onNavigateSection: (sectionId: string) => void;
}

const HERO_METRICS = [
  { target: 18, suffix: '+', label: "ans d'expérience" },
  { target: 60, suffix: ' k€', label: 'HT Gré à gré' },
  { target: 100, suffix: ' k€', label: 'HT Achats Innovants' },
  { target: 100, suffix: ' %', label: 'Hébergé France/UE' },
];

const EASE = [0.16, 1, 0.3, 1] as const;

export const GsiaHero: React.FC<GsiaHeroProps> = ({ onNavigateSection }) => {
  return (
    <section
      id="top"
      className="relative min-h-[calc(100vh-4rem)] flex flex-col justify-between bg-[#06080F] text-[#F8FAFC] overflow-hidden border-b border-white/[0.08]"
    >
      {/* Scène 3D topographique en arrière-plan */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Sovereign3DHero />
      </div>

      {/* Dégradé radial sombre de protection sous la zone de lecture */}
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 75% 62% at 50% 42%, rgba(6,8,15,0.88) 0%, rgba(6,8,15,0.58) 56%, rgba(6,8,15,0.96) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Contenu centré & respirant */}
      <div className="relative z-20 flex-grow flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-12 pb-10 sm:pt-16 sm:pb-12">
        <div className="max-w-4xl mx-auto text-center">
          {/* Pill discrète */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-[#0C111D]/90 border border-white/[0.08] mb-7"
          >
            <span className="font-mono text-[11px] sm:text-xs font-medium tracking-[0.12em] text-[#C8A86B]">
              GOUVERNANCE • INFRASTRUCTURE • IA SOUVERAINE
            </span>
          </motion.div>

          {/* Révélation cinématique par masque */}
          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.72, delay: 0.08, ease: EASE }}
              className="font-display font-bold text-[2.25rem] sm:text-[3.25rem] lg:text-[4rem] leading-[1.06] tracking-tight text-[#F8FAFC] text-balance"
            >
              L&apos;Ingénierie Publique, Augmentée par l&apos;IA Souveraine.
            </motion.h1>
          </div>

          <div className="overflow-hidden mt-6">
            <motion.p
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.72, delay: 0.18, ease: EASE }}
              className="text-base sm:text-lg text-[#94A3B8] leading-relaxed max-w-2xl mx-auto"
            >
              Workflows métiers simplifiés, Cloud Microsoft 365 et sauvegardes critiques — pilotés par un expert senior (18 ans) et sa cellule dédiée.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.28, ease: EASE }}
            className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5"
          >
            <button
              type="button"
              onClick={() => onNavigateSection('contact')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#3B82F6] hover:bg-[#2563EB] rounded-lg transition-colors min-h-[48px] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
            >
              <span>Demander un diagnostic</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => onNavigateSection('architecture')}
              className="inline-flex items-center justify-center px-6 py-3.5 text-sm sm:text-base font-semibold text-[#F8FAFC] bg-[#0C111D]/90 hover:bg-[#131B2E] border border-white/[0.1] hover:border-[#C8A86B]/50 rounded-lg transition-colors min-h-[48px] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Explorer l&apos;architecture
            </button>
          </motion.div>
        </div>
      </div>

      {/* Barre unique de 4 métriques animées en bas du Hero */}
      <div className="relative z-20 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 pb-8 sm:pb-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 bg-[#0C111D]/85 border border-white/[0.08] rounded-xl divide-y lg:divide-y-0 divide-x divide-white/[0.08]">
          {HERO_METRICS.map((metric) => (
            <div key={metric.label} className="px-5 py-4 sm:px-6 sm:py-5">
              <div className="font-mono text-xl sm:text-2xl font-semibold text-[#F8FAFC] tracking-tight">
                <AnimatedCounter target={metric.target} suffix={metric.suffix} />
              </div>
              <p className="mt-1 text-xs sm:text-sm text-[#94A3B8]">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
