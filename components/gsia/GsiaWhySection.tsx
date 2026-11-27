import React, { useState } from 'react';
import { Briefcase } from 'lucide-react';
import agentDeskImg from '../../src/assets/images/agent_workflow_desk_1795819434115.jpg';

const COMPARATIVE_PILLARS = [
  {
    index: '01.',
    title: 'Génération IA & Gouvernance 2026',
    description:
      "Stop au « Shadow AI » sur des outils américains gratuits ; nous déployons une IA maîtrisée, conforme à l'AI Act et aux standards nationaux (compatibilité écosystèmes Mistral / API Albert).",
  },
  {
    index: '02.',
    title: 'Simplicité Radicale pour vos Agents',
    description:
      'Des workflows en 2 clics conçus pour les secrétaires de mairie et agents non techniques — zéro usine à gaz.',
  },
  {
    index: '03.',
    title: 'Zéro Turn-Over, Zéro Surcoût',
    description:
      "Vous financez l'ingénierie réelle et la continuité de service, pas des étages de bureaux parisiens.",
  },
];

export const GsiaWhySection: React.FC = () => {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="approche" className="py-14 sm:py-20 bg-white border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Texte éditorial */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#B8975A]">
              Pourquoi GSIA Public
            </p>
            <h2 className="mt-3 font-serif font-bold text-2xl sm:text-3xl lg:text-[2.1rem] text-[#0B192C] leading-snug text-balance">
              L&apos;Agilité d&apos;un Pilote Unique Senior, la Force d&apos;un Collectif d&apos;Experts.
            </h2>
            <p className="mt-5 text-base sm:text-[1.0625rem] text-slate-600 leading-relaxed">
              Contrairement aux prestataires traditionnels où un commercial signe le contrat avant de disparaître, GSIA Public vous garantit un interlocuteur unique fort de 18 ans de terrain. Pour répondre à chaque enjeu — de l&apos;IA souveraine aux sauvegardes critiques en passant par les interventions de proximité — nous mobilisons une cellule restreinte d&apos;experts indépendants sélectionnés, en direct ou en Groupement Momentané d&apos;Entreprises (GME).
            </p>
          </div>

          {/* Visuel métier secrétariat de mairie */}
          <div className="lg:col-span-5 flex">
            <div className="relative w-full min-h-[240px] lg:h-full rounded-lg overflow-hidden border border-[#E2E8F0] bg-[#F8F9FB]">
              {!imgError ? (
                <img
                  src={agentDeskImg}
                  alt="Poste de travail administratif d'une secrétaire de mairie en France"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-[#0B192C]">
                  <Briefcase className="w-10 h-10 text-[#000091] mb-3" strokeWidth={1.5} />
                  <p className="font-serif text-base text-center">Outils conçus pour les agents municipaux</p>
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B192C]/90 via-[#0B192C]/50 to-transparent px-5 pt-8 pb-4">
                <p className="text-xs font-medium text-white/95">
                  Pensé pour le quotidien des secrétaires de mairie et services généraux
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 3 cartes comparatives */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {COMPARATIVE_PILLARS.map((pillar) => (
            <div
              key={pillar.index}
              className="bg-[#F8F9FB] border border-[#E2E8F0] rounded-lg p-6 flex flex-col justify-between transition-colors hover:border-slate-300"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3 mb-4">
                  <span className="font-mono text-xs font-medium text-[#000091] tabular-nums">
                    {pillar.index}
                  </span>
                  <span className="w-6 h-px bg-[#B8975A]" aria-hidden="true" />
                </div>
                <h3 className="font-serif font-bold text-lg text-[#0B192C] leading-snug">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
