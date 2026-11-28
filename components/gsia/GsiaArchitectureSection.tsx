import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, Workflow, CloudCog, HardDriveDownload, ArrowUpRight } from 'lucide-react';
import { SpotlightCard } from './MotionPrimitives';

export type PoleKey = 'ia' | 'workflows' | 'cloud' | 'backups';

interface PoleItem {
  key: PoleKey;
  num: string;
  title: string;
  summary: string;
  specs: string[];
  icon: React.FC<{ className?: string; strokeWidth?: number }>;
}

const POLES: PoleItem[] = [
  {
    key: 'ia',
    num: '01',
    title: 'IA Souveraine & Gouvernance',
    summary:
      'Assistants documentaires privés (RAG interne sur arrêtés, délibérations, dossiers), hébergement France/UE, compatibilité Mistral / API Albert, zéro ré-entraînement externe.',
    specs: ['Hébergement souverain France / UE', 'Conformité AI Act & RGPD', 'Compatibilité Mistral & API Albert'],
    icon: ShieldCheck,
  },
  {
    key: 'workflows',
    num: '02',
    title: 'Workflows Métiers Simplifiés',
    summary:
      'Tri intelligent des demandes, synthèses automatiques de réunions et conseils, extraction de pièces et courriers types en 2 clics.',
    specs: ['Prise en main en 2 clics', 'Synthèses de conseils & réunions', 'Extraction automatisée de pièces'],
    icon: Workflow,
  },
  {
    key: 'cloud',
    num: '03',
    title: 'Cloud Microsoft 365 & Messageries',
    summary:
      "Cloisonnement des droits Entra ID / SharePoint ('AI-Ready'), durcissement MFA/DMARC, migrations sans coupure vers M365, Suite territoriale ou Zimbra.",
    specs: ['Cloisonnement Entra ID & SharePoint', 'Sécurisation MFA & DMARC', 'Migration sans coupure'],
    icon: CloudCog,
  },
  {
    key: 'backups',
    num: '04',
    title: 'Backups 3-2-1 & Proximité IDF',
    summary:
      'Sauvegardes externalisées immuables anti-ransomware, PRA testé, support N2/N3 assisté par IA et interventions physiques sur site en Île-de-France.',
    specs: ['Backups immuables anti-ransomware', 'Tests PRA documentés', 'Interventions physiques IDF'],
    icon: HardDriveDownload,
  },
];

interface GsiaArchitectureSectionProps {
  onSelectPoleForContact: (poleTitle: string) => void;
}

export const GsiaArchitectureSection: React.FC<GsiaArchitectureSectionProps> = ({
  onSelectPoleForContact,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activePole = POLES[activeIndex];
  const ActiveIcon = activePole.icon;

  return (
    <section id="architecture" className="py-20 sm:py-24 bg-[#06080F] border-b border-white/[0.08]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 sm:mb-12">
          <p className="font-mono text-xs font-medium tracking-[0.12em] uppercase text-[#3B82F6]">
            Architecture Interactive
          </p>
          <h2 className="mt-2 font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[#F8FAFC] tracking-tight">
            4 Pôles, 1 Socle.
          </h2>
        </div>

        {/* Pilules horizontales sur mobile */}
        <div className="flex lg:hidden items-center gap-2 overflow-x-auto pb-3 mb-5">
          {POLES.map((pole, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={pole.key}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`px-3.5 py-2.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 min-h-[42px] border transition-colors ${
                  isActive
                    ? 'bg-[#3B82F6] text-white border-[#3B82F6]'
                    : 'bg-[#0C111D] text-[#94A3B8] border-white/[0.08] hover:text-[#F8FAFC]'
                }`}
              >
                <span className="font-mono mr-1.5">{pole.num}.</span>
                {pole.title}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Liste numérotée 01 à 04 sur desktop */}
          <div className="hidden lg:flex lg:col-span-5 flex-col gap-2.5">
            {POLES.map((pole, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={pole.key}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`w-full text-left px-5 py-4 rounded-xl border transition-all duration-200 flex items-center justify-between gap-4 ${
                    isActive
                      ? 'bg-[#0C111D] border-[#3B82F6]/50 text-[#F8FAFC]'
                      : 'bg-transparent border-white/[0.06] text-[#94A3B8] hover:border-white/[0.14] hover:text-[#F8FAFC]'
                  }`}
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span
                      className={`font-mono text-xs font-semibold tabular-nums ${
                        isActive ? 'text-[#C8A86B]' : 'text-slate-500'
                      }`}
                    >
                      {pole.num}
                    </span>
                    <span className="font-display font-semibold text-base truncate">
                      {pole.title}
                    </span>
                  </div>
                  <span
                    className={`w-1.5 h-1.5 rounded-full shrink-0 transition-opacity ${
                      isActive ? 'bg-[#3B82F6] opacity-100' : 'opacity-0'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Panneau de détail animé */}
          <div className="lg:col-span-7 flex">
            <SpotlightCard className="w-full p-6 sm:p-8 lg:p-9 flex flex-col justify-between">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePole.key}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col h-full justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 pb-5 border-b border-white/[0.08]">
                      <div className="flex items-center gap-3.5">
                        <div className="w-11 h-11 rounded-lg bg-[#06080F] border border-white/[0.1] flex items-center justify-center text-[#3B82F6] shrink-0">
                          <ActiveIcon className="w-5 h-5" strokeWidth={1.6} />
                        </div>
                        <div>
                          <span className="font-mono text-xs text-[#C8A86B]">
                            Pôle {activePole.num}
                          </span>
                          <h3 className="font-display font-bold text-xl sm:text-2xl text-[#F8FAFC]">
                            {activePole.title}
                          </h3>
                        </div>
                      </div>
                    </div>

                    <p className="mt-6 text-base text-[#94A3B8] leading-relaxed">
                      {activePole.summary}
                    </p>

                    <div className="mt-6 pt-5 border-t border-white/[0.06] grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {activePole.specs.map((spec) => (
                        <div
                          key={spec}
                          className="px-3.5 py-2.5 rounded-lg bg-[#06080F]/80 border border-white/[0.06] text-xs font-medium text-[#F8FAFC]"
                        >
                          {spec}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-7 pt-5 border-t border-white/[0.06]">
                    <button
                      type="button"
                      onClick={() => onSelectPoleForContact(activePole.title)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#3B82F6] hover:text-[#F8FAFC] transition-colors py-1 min-h-[40px]"
                    >
                      <span>Cadrer ce pôle dans mon diagnostic</span>
                      <ArrowUpRight className="w-4 h-4 shrink-0" />
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
};
