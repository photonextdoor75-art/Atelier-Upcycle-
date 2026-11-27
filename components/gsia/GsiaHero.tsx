import React, { useState } from 'react';
import { ArrowRight, Landmark } from 'lucide-react';
import heroCivicImg from '../../src/assets/images/hero_civic_architecture_1795819433236.jpg';
import { FrenchFlagSvg } from './GsiaBrandMarks';

interface GsiaHeroProps {
  onNavigateSection: (sectionId: string) => void;
}

const TRUST_INDICATORS = [
  { code: '01', label: "18 ans d'expérience SI" },
  { code: '02', label: 'Hébergement France / UE (Zéro fuite US)' },
  { code: '03', label: 'Conforme AI Act & RGPD 2026' },
  { code: '04', label: 'Chorus Pro • Gré à gré & GME' },
];

export const GsiaHero: React.FC<GsiaHeroProps> = ({ onNavigateSection }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="top" className="bg-[#F8F9FB] pt-6 pb-10 sm:pt-10 sm:pb-14 lg:pt-12 lg:pb-16 border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Colonne éditoriale */}
          <div className="lg:col-span-7 flex flex-col justify-between py-1">
            <div>
              {/* Badge souverain avec petit drapeau français SVG */}
              <div className="inline-flex items-center gap-2.5 px-3 py-1.5 bg-white border border-[#E2E8F0] rounded-md mb-5">
                <FrenchFlagSvg className="w-4 h-3 sm:w-5 sm:h-3.5" />
                <span className="text-[11px] sm:text-xs font-semibold tracking-[0.06em] text-[#0B192C]">
                  18 ANS D&apos;EXPÉRIENCE • IA SOUVERAINE • GOUVERNANCE NATIONALE
                </span>
              </div>

              <h1 className="font-serif font-bold text-[#0B192C] text-[1.95rem] sm:text-[2.5rem] lg:text-[3rem] leading-[1.15] tracking-tight text-balance">
                Apportez une Valeur Concrète à Votre Mairie grâce à l&apos;IA Souveraine.
              </h1>

              <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                Libérez vos agents des tâches répétitives grâce à des workflows métiers simplifiés et une IA hébergée en France sans fuite de données — sur un socle Cloud, Microsoft 365 et Sauvegardes infaillible.
              </p>

              <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigateSection('diagnostic')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#000091] hover:bg-[#000072] rounded-md transition-colors min-h-[48px] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#000091]"
                >
                  <span>Demander un diagnostic mairie / collectivité</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigateSection('poles')}
                  className="inline-flex items-center justify-center px-6 py-3.5 text-sm sm:text-base font-semibold text-[#0B192C] bg-white border border-slate-300 hover:border-[#0B192C] rounded-md transition-colors min-h-[48px] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B192C]"
                >
                  Voir nos solutions IA &amp; SI
                </button>
              </div>
            </div>
          </div>

          {/* Colonne visuelle institutionnelle */}
          <div className="lg:col-span-5 flex">
            <div className="relative w-full min-h-[240px] sm:min-h-[300px] lg:h-full rounded-lg overflow-hidden border border-[#E2E8F0] bg-[#0B192C]">
              {!imgError ? (
                <img
                  src={heroCivicImg}
                  alt="Salle du conseil municipal moderne en France équipée de postes numériques sécurisés"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-br from-[#0B192C] to-[#162B4D] text-white">
                  <Landmark className="w-12 h-12 text-[#B8975A] mb-3" strokeWidth={1.5} />
                  <p className="font-serif text-lg text-center">Collectivités &amp; Administration Territoriale</p>
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B192C]/95 via-[#0B192C]/65 to-transparent px-5 pt-10 pb-4">
                <div className="border-t border-[#B8975A]/60 pt-3 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold text-[#B8975A] tracking-wide">
                      Service Public &amp; Direction Générale
                    </p>
                    <p className="text-sm text-white/95 font-medium mt-0.5">
                      Gouvernance numérique dédiée aux équipes municipales
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4 indicateurs de confiance immédiate en rangée pleine largeur */}
        <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 bg-white border border-[#E2E8F0] rounded-lg divide-y sm:divide-y-0 sm:divide-x divide-[#E2E8F0]">
          {TRUST_INDICATORS.map((item) => (
            <div key={item.code} className="px-5 py-4 flex items-center gap-3.5">
              <span className="font-mono text-xs font-medium text-[#B8975A] tabular-nums shrink-0">
                {item.code}
              </span>
              <span className="text-sm font-semibold text-[#0B192C] leading-snug">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
