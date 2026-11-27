import React from 'react';
import { ArrowRight } from 'lucide-react';
import { FrenchFlagSvg } from './GsiaBrandMarks';
import { Sovereign3DHero } from './Sovereign3DHero';
import { AnimatedCounter } from './MotionPrimitives';

interface GsiaHeroProps {
  onNavigateSection: (sectionId: string) => void;
}

const AUTHORITY_METRICS = [
  { target: 18, suffix: '+', label: "ans d'expérience SI" },
  { target: 60, suffix: ' k€', label: 'Seuil gré à gré HT' },
  { target: 100, suffix: ' k€', label: 'Achats Innovants IA' },
  { target: 100, suffix: ' %', label: 'Hébergement France / UE' },
];

export const GsiaHero: React.FC<GsiaHeroProps> = ({ onNavigateSection }) => {
  return (
    <section
      id="top"
      className="relative bg-[#060913] text-white overflow-hidden border-b border-white/10"
    >
      {/* Lueurs atmosphériques Cobalt & Or Champagne */}
      <div
        className="pointer-events-none absolute -top-24 left-1/4 w-[520px] h-[520px] rounded-full opacity-25"
        style={{
          background: 'radial-gradient(circle, rgba(37,99,235,0.45) 0%, rgba(6,9,19,0) 70%)',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 right-1/4 w-[420px] h-[420px] rounded-full opacity-15"
        style={{
          background: 'radial-gradient(circle, rgba(200,168,107,0.4) 0%, rgba(6,9,19,0) 70%)',
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-10 sm:pt-14 sm:pb-14 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* Colonne gauche : Proposition de valeur avec gradient radial de protection */}
          <div className="lg:col-span-7 relative z-10">
            <div
              className="pointer-events-none absolute -inset-6 rounded-3xl"
              style={{
                background:
                  'radial-gradient(ellipse at 35% 50%, rgba(6,9,13,0.92) 0%, rgba(6,9,13,0.6) 65%, rgba(6,9,13,0) 100%)',
              }}
              aria-hidden="true"
            />
            <div className="relative">
              {/* Badge souverain avec petit drapeau français SVG */}
              <div className="inline-flex items-center gap-2.5 px-3 py-1.5 bg-white/[0.04] border border-white/15 rounded-md mb-6">
                <FrenchFlagSvg className="w-4 h-3 sm:w-5 sm:h-3.5" />
                <span className="font-mono text-[11px] sm:text-xs font-medium tracking-[0.06em] text-slate-200">
                  18 ANS D&apos;EXPÉRIENCE • COLLECTIF D&apos;EXPERTS • IA SOUVERAINE
                </span>
              </div>

              <h1 className="font-display font-bold text-white text-[2.1rem] sm:text-[2.85rem] lg:text-[3.35rem] leading-[1.09] tracking-tight text-balance">
                L&apos;Ingénierie Systèmes &amp; l&apos;IA Souveraine au Service de la{' '}
                <span className="text-[#3B82F6]">Performance Publique</span>.
              </h1>

              <p className="mt-6 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                Établissements publics, OPCO, collectivités, mairies et organisations privées : automatisez vos workflows métiers sans fuite de données, sur un socle Cloud Microsoft 365, Azure et Sauvegardes haute disponibilité.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigateSection('diagnostic')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-md transition-colors min-h-[48px] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
                >
                  <span>Démarrer un diagnostic</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigateSection('poles')}
                  className="inline-flex items-center justify-center px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 hover:border-[#C8A86B]/60 rounded-md transition-colors min-h-[48px] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Explorer nos 4 pôles
                </button>
              </div>
            </div>
          </div>

          {/* Colonne droite : Sculpture 3D Three.js isolée */}
          <div className="lg:col-span-5 relative h-[280px] sm:h-[360px] lg:h-[440px] flex items-center justify-center">
            <Sovereign3DHero />
          </div>
        </div>

        {/* Barre d'autorité avec compteurs animés au scroll */}
        <div className="mt-10 sm:mt-12 grid grid-cols-2 lg:grid-cols-4 bg-white/[0.03] border border-white/10 rounded-lg divide-y lg:divide-y-0 divide-x divide-white/10">
          {AUTHORITY_METRICS.map((metric) => (
            <div key={metric.label} className="px-5 py-5 sm:px-6 flex flex-col justify-between">
              <div className="font-mono text-2xl sm:text-3xl font-semibold text-white tracking-tight">
                <AnimatedCounter target={metric.target} suffix={metric.suffix} />
              </div>
              <p className="mt-1.5 text-xs sm:text-sm font-medium text-slate-400">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
