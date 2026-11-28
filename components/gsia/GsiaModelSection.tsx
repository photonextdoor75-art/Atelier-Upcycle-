import React from 'react';
import { UserCheck, Network, ShieldCheck } from 'lucide-react';
import { SpotlightCard } from './MotionPrimitives';

const MODEL_PILLARS = [
  {
    icon: UserCheck,
    title: 'Interlocuteur Unique Senior',
    description:
      'Un seul responsable technique du premier audit à la maintenance, zéro commercial intermédiaire.',
  },
  {
    icon: Network,
    title: "Cellule d'Experts Mobilisable",
    description:
      'Réseau restreint de spécialistes (Backups, Support Terrain IDF, Développement) activés en direct ou en GME selon vos enjeux.',
  },
  {
    icon: ShieldCheck,
    title: 'Souveraineté & Simplicité 2026',
    description:
      'Zéro fuite de données sur des IA US ; conformité AI Act & RGPD avec des outils pensés pour des agents non techniques.',
  },
];

export const GsiaModelSection: React.FC = () => {
  return (
    <section id="modele" className="py-20 sm:py-24 bg-[#06080F] border-b border-white/[0.08]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="font-mono text-xs font-medium tracking-[0.12em] uppercase text-[#C8A86B]">
              Le Modèle
            </p>
            <h2 className="mt-2 font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[#F8FAFC] tracking-tight">
              Un Pilote Unique, Zéro Dilution.
            </h2>
          </div>
          <div className="h-px flex-grow max-w-[160px] bg-gradient-to-r from-[#C8A86B]/50 to-transparent hidden sm:block mb-3" aria-hidden="true" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {MODEL_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <SpotlightCard key={pillar.title} className="p-6 sm:p-7">
                <div className="w-10 h-10 rounded-lg bg-[#06080F] border border-white/[0.08] flex items-center justify-center text-[#3B82F6] mb-5">
                  <Icon className="w-5 h-5" strokeWidth={1.6} />
                </div>
                <h3 className="font-display font-semibold text-lg text-[#F8FAFC]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm text-[#94A3B8] leading-relaxed">
                  {pillar.description}
                </p>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
};
