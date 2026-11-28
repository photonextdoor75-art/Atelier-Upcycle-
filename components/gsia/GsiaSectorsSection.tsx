import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Building2, Landmark, Briefcase, CheckCircle2, ArrowRight } from 'lucide-react';
import { SpotlightCard } from './MotionPrimitives';

export type SectorOption =
  | 'Établissements Publics, OPCO & Santé'
  | 'Mairies & Collectivités de Proximité'
  | 'Entreprises & Cabinets Régulés'
  | 'Partenaire / Demande GME';

interface SectorItem {
  id: string;
  label: SectorOption;
  summary: string;
  points: string[];
  icon: React.FC<{ className?: string; strokeWidth?: number }>;
}

const SECTORS: SectorItem[] = [
  {
    id: 'ep',
    label: 'Établissements Publics, OPCO & Santé',
    summary:
      'Infogérance SI, reprise de sauvegardes PRA, gouvernance Microsoft 365, assistants RAG souverains sur procédures internes et renfort N2/N3.',
    points: [
      'Renfort N2/N3 des équipes IT internes sollicitées',
      'Assistants RAG privés sur procédures & marchés',
      'Reprise PRA & durcissement Entra ID',
    ],
    icon: Building2,
  },
  {
    id: 'mairies',
    label: 'Mairies & Collectivités de Proximité',
    summary:
      'Accompagnement rassurant et sans jargon : sortie des adresses @orange/@gmail, assistant privé sur arrêtés et conseils municipaux, proximité humaine.',
    points: [
      'Transition fluide vers M365 ou La Suite territoriale',
      'Recherche instantanée dans vos arrêtés & délibérations',
      'Synthèses de conseils municipaux en 2 clics',
    ],
    icon: Landmark,
  },
  {
    id: 'entreprises',
    label: 'Entreprises & Cabinets Régulés',
    summary:
      'Suppression du Shadow AI, cloisonnement Microsoft 365, automatisation administrative et interventions terrain sous 24h en Île-de-France.',
    points: [
      'IA confidentielle sur dossiers clients internes',
      'Cloisonnement strict des droits Microsoft 365',
      'Interventions sur site sous 24h en Île-de-France',
    ],
    icon: Briefcase,
  },
];

interface GsiaSectorsSectionProps {
  onSelectSectorForContact: (sector: SectorOption) => void;
}

export const GsiaSectorsSection: React.FC<GsiaSectorsSectionProps> = ({
  onSelectSectorForContact,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeSector = SECTORS[activeIndex];
  const ActiveIcon = activeSector.icon;

  return (
    <section id="secteurs" className="py-20 sm:py-24 bg-[#06080F] border-b border-white/[0.08]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="font-mono text-xs font-medium tracking-[0.12em] uppercase text-[#C8A86B]">
            Secteurs &amp; Commande Publique
          </p>
          <h2 className="mt-2 font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[#F8FAFC] tracking-tight">
            Un Cadre Adapté à Votre Organisation.
          </h2>
        </div>

        {/* Sélecteur coulissant fluide à 3 onglets */}
        <div
          className="flex flex-col sm:inline-flex sm:flex-row p-1 bg-[#0C111D] border border-white/[0.08] rounded-xl gap-1 w-full sm:w-auto"
          role="tablist"
          aria-label="Secteurs d'intervention"
        >
          {SECTORS.map((sector, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={sector.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                className={`relative px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-lg transition-colors min-h-[42px] whitespace-nowrap text-left sm:text-center ${
                  isActive ? 'text-white' : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="sectorActivePill"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-[#3B82F6]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{sector.label}</span>
              </button>
            );
          })}
        </div>

        {/* Panneau actif + ruban Commande Publique 2026 */}
        <div className="mt-6 space-y-4">
          <SpotlightCard className="p-6 sm:p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSector.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              >
                <div className="lg:col-span-7">
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-lg bg-[#06080F] border border-white/[0.1] flex items-center justify-center text-[#C8A86B] shrink-0">
                      <ActiveIcon className="w-5 h-5" strokeWidth={1.6} />
                    </div>
                    <h3 className="font-display font-bold text-xl sm:text-2xl text-[#F8FAFC]">
                      {activeSector.label}
                    </h3>
                  </div>

                  <p className="mt-4 text-base text-[#94A3B8] leading-relaxed">
                    {activeSector.summary}
                  </p>

                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() => onSelectSectorForContact(activeSector.label)}
                      className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#3B82F6] hover:bg-[#2563EB] rounded-lg transition-colors min-h-[44px]"
                    >
                      <span>Cadrer un projet</span>
                      <ArrowRight className="w-4 h-4 shrink-0" />
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-3 border-t lg:border-t-0 lg:border-l border-white/[0.08] pt-5 lg:pt-0 lg:pl-7">
                  {activeSector.points.map((pt) => (
                    <div key={pt} className="flex items-start gap-2.5 text-sm text-[#F8FAFC]">
                      <CheckCircle2 className="w-4 h-4 text-[#3B82F6] mt-0.5 shrink-0" />
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </SpotlightCard>

          {/* Ruban sobre Cadre Commande Publique 2026 */}
          <div className="px-5 py-4 bg-[#0C111D]/80 border border-white/[0.08] rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#C8A86B]">
              Cadre Commande Publique 2026
            </span>
            <p className="text-xs sm:text-sm text-[#94A3B8]">
              Facturation Chorus Pro <span className="text-[#C8A86B] mx-1.5" aria-hidden="true">•</span> Co-traitance GME (DC1/DC2) <span className="text-[#C8A86B] mx-1.5" aria-hidden="true">•</span> France entière à distance &amp; IDF sur site
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
