import React, { useState } from 'react';
import { ShieldCheck, Workflow, CloudCog, HardDriveDownload, ArrowUpRight, Server } from 'lucide-react';
import sovereignCloudImg from '../../src/assets/images/sovereign_cloud_france_1795819434294.jpg';

export type NeedOption =
  | 'IA Souveraine & Workflows Mairie'
  | 'Migration Messagerie / Microsoft 365'
  | 'Sauvegardes 3-2-1 / Hébergement'
  | 'Support & Infogérance';

interface GsiaPolesSectionProps {
  onSelectNeedAndScroll: (need: NeedOption) => void;
}

interface PoleItem {
  code: string;
  tag: string;
  title: string;
  description: string;
  highlights: string[];
  icon: React.FC<{ className?: string; strokeWidth?: number }>;
  mappedNeed: NeedOption;
  featured?: boolean;
}

const POLES: PoleItem[] = [
  {
    code: 'Pôle 1',
    tag: 'Socle',
    title: 'IA Souveraine & Gouvernance des Données',
    description:
      'Assistants documentaires privés (RAG interne) connectés uniquement à vos arrêtés municipaux, délibérations, règlements ou dossiers internes. Hébergement en France/UE, zéro ré-entraînement externe des données publiques, conformité RGPD & AI Act 2026.',
    highlights: [
      'Cloisonnement strict par direction ou service',
      'Hébergement souverain France / UE',
      'Zéro entraînement sur vos données publiques',
    ],
    icon: ShieldCheck,
    mappedNeed: 'IA Souveraine & Workflows Mairie',
    featured: true,
  },
  {
    code: 'Pôle 2',
    tag: 'Productivité agents',
    title: 'Workflows Métiers Simplifiés',
    description:
      'Automatisation du tri et de la pré-réponse aux sollicitations citoyens, synthèses automatiques de comptes rendus de conseils municipaux, génération assistée de courriers types et extraction automatique de pièces.',
    highlights: [
      'Pré-réponses citoyens & courriers types',
      'Synthèse de conseils municipaux',
      'Extraction structurée de dossiers PDF',
    ],
    icon: Workflow,
    mappedNeed: 'IA Souveraine & Workflows Mairie',
  },
  {
    code: 'Pôle 3',
    tag: 'Socle identité & messagerie',
    title: 'Cloud Microsoft 365, Azure & Messageries Souveraines',
    description:
      "Socle indispensable avant toute IA : cloisonnement strict des droits d'accès (Entra ID / SharePoint) pour éviter toute fuite interne, sécurisation MFA/DMARC, et migration sans coupure depuis @gmail/@orange/Exchange vers Microsoft 365 ou messageries souveraines (La Suite territoriale / Zimbra).",
    highlights: [
      'Migration sans coupure @orange / @gmail / Exchange',
      'Durcissement Entra ID, MFA & DMARC',
      'Compatibilité La Suite territoriale & Zimbra',
    ],
    icon: CloudCog,
    mappedNeed: 'Migration Messagerie / Microsoft 365',
  },
  {
    code: 'Pôle 4',
    tag: 'Résilience & proximité',
    title: 'Sauvegardes 3-2-1, Hébergement & Support Terrain IDF',
    description:
      'Sauvegardes externalisées immuables anti-ransomware (M365, NAS, serveurs), tests de restauration documentés, support tickets N2/N3 assisté par IA pour diagnostiquer plus vite, et déplacements physiques en Île-de-France via notre pôle support dédié.',
    highlights: [
      'Sauvegardes immuables anti-ransomware 3-2-1',
      'Tests de restauration périodiques documentés',
      'Interventions sur site en Île-de-France (N2/N3)',
    ],
    icon: HardDriveDownload,
    mappedNeed: 'Sauvegardes 3-2-1 / Hébergement',
  },
];

export const GsiaPolesSection: React.FC<GsiaPolesSectionProps> = ({ onSelectNeedAndScroll }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="poles" className="py-14 sm:py-20 bg-[#F8F9FB] border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10 sm:mb-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#000091]">
              Architecture &amp; Maîtrise Opérationnelle
            </p>
            <h2 className="mt-3 font-serif font-bold text-2xl sm:text-3xl lg:text-[2.1rem] text-[#0B192C] leading-snug text-balance">
              Nos 4 Pôles d&apos;Intervention : l&apos;IA au Cœur du Système d&apos;Information.
            </h2>
            <p className="mt-4 text-base text-slate-600 leading-relaxed max-w-2xl">
              Une IA fiable exige un socle irréprochable. Chaque pôle répond à une étape précise : sécuriser vos droits d&apos;accès et messageries, protéger vos données par des sauvegardes immuables, puis automatiser le quotidien de vos agents.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[16/9] rounded-lg overflow-hidden border border-[#E2E8F0] bg-[#0B192C]">
              {!imgError ? (
                <img
                  src={sovereignCloudImg}
                  alt="Infrastructure d'hébergement souverain sécurisée en France"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-white">
                  <Server className="w-9 h-9 text-[#B8975A] mb-2" strokeWidth={1.5} />
                  <p className="font-serif text-sm text-center">Infrastructure Souveraine France &amp; UE</p>
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B192C]/90 to-transparent px-4 py-3">
                <p className="text-xs font-medium text-white">
                  Infrastructure hébergée en France / UE · Cloisonnement &amp; PRA vérifiés
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 4 cartes structurées */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {POLES.map((pole) => {
            const Icon = pole.icon;
            return (
              <article
                key={pole.code}
                className={`rounded-lg border p-6 sm:p-7 flex flex-col justify-between transition-colors ${
                  pole.featured
                    ? 'bg-white border-[#000091]/35'
                    : 'bg-white border-[#E2E8F0] hover:border-slate-300'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-100">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 rounded-md flex items-center justify-center shrink-0 border ${
                          pole.featured
                            ? 'bg-[#000091] text-white border-[#000091]'
                            : 'bg-[#F8F9FB] text-[#0B192C] border-[#E2E8F0]'
                        }`}
                      >
                        <Icon className="w-5 h-5" strokeWidth={1.5} />
                      </div>
                      <div className="flex items-center gap-2 text-xs font-semibold">
                        <span className="text-[#000091] font-mono tabular-nums">{pole.code}</span>
                        <span className="text-slate-300" aria-hidden="true">·</span>
                        <span className="text-[#B8975A]">{pole.tag}</span>
                      </div>
                    </div>
                  </div>

                  <h3 className="mt-5 font-serif font-bold text-lg sm:text-xl text-[#0B192C] leading-snug">
                    {pole.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                    {pole.description}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4">
                    {pole.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#B8975A] mt-2 shrink-0" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => onSelectNeedAndScroll(pole.mappedNeed)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#000091] hover:text-[#0B192C] transition-colors py-1 min-h-[40px]"
                  >
                    <span>Demander un cadrage sur ce pôle</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
