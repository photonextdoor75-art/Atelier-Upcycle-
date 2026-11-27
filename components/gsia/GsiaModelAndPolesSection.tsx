import React from 'react';
import {
  ShieldCheck,
  Workflow,
  CloudCog,
  HardDriveDownload,
  ArrowUpRight,
} from 'lucide-react';
import { MaskReveal, SpotlightCard } from './MotionPrimitives';

export type NeedOption =
  | 'IA Souveraine & Workflows Métiers'
  | 'Migration Messagerie / Microsoft 365 & Azure'
  | 'Sauvegardes 3-2-1 / Hébergement & PRA'
  | 'Support N2/N3 & Infogérance';

interface GsiaModelAndPolesSectionProps {
  onSelectNeedAndScroll: (need: NeedOption) => void;
}

const COLLECTIVE_PRINCIPLES = [
  {
    code: '01',
    title: 'Génération IA & Gouvernance 2026',
    description:
      "Stop au « Shadow AI » sur des outils grand public non maîtrisés : déploiement d'une IA souveraine compatible Mistral / API Albert, conforme AI Act & RGPD.",
  },
  {
    code: '02',
    title: 'Simplicité Radicale en 2 Clics',
    description:
      'Des interfaces et automatisations conçues pour des équipes opérationnelles non techniques — agents publics, secrétaires généraux, directions métiers.',
  },
  {
    code: '03',
    title: 'Zéro Turn-Over, Zéro Commercial Intermédiaire',
    description:
      "Un pilote senior unique assure la continuité de bout en bout, entouré d'un noyau d'experts spécialisés mobilisables en direct ou en GME.",
  },
];

interface PoleCardData {
  code: string;
  tag: string;
  title: string;
  description: string;
  bullets: string[];
  icon: React.FC<{ className?: string; strokeWidth?: number }>;
  mappedNeed: NeedOption;
  featured?: boolean;
}

const POLES: PoleCardData[] = [
  {
    code: 'Pôle 01',
    tag: 'Socle IA & Conformité',
    title: 'IA Souveraine & Gouvernance Nationale',
    description:
      "Assistants documentaires RAG privés hébergés en France/UE, connectés exclusivement à vos corpus internes (arrêtés, procédures, marchés, RH). Zéro Shadow AI américain, zéro ré-entraînement externe, compatibilité Mistral / API Albert et conformité AI Act 2026 & RGPD.",
    bullets: [
      'Cloisonnement strict des droits par direction',
      'Hébergement souverain France / UE certifié',
      'Traçabilité complète des sources citées',
    ],
    icon: ShieldCheck,
    mappedNeed: 'IA Souveraine & Workflows Métiers',
    featured: true,
  },
  {
    code: 'Pôle 02',
    tag: 'Automatisation',
    title: 'Workflows Métiers Simplifiés',
    description:
      'Automatisation du tri et de la pré-réponse aux demandes entrantes et e-mails, synthèses de réunions ou conseils, génération assistée de notes et extraction structurée de pièces — pensé en 2 clics pour des équipes non techniques.',
    bullets: [
      'Tri intelligent & pré-qualification des demandes',
      'Comptes rendus et synthèses automatisées',
      'Extraction de données depuis dossiers PDF',
    ],
    icon: Workflow,
    mappedNeed: 'IA Souveraine & Workflows Métiers',
  },
  {
    code: 'Pôle 03',
    tag: 'Infrastructure Cloud',
    title: 'Cloud Microsoft 365, Azure & Messageries',
    description:
      "Socle indispensable « AI-Ready » : durcissement Entra ID, MFA, DMARC et matrice stricte des droits SharePoint pour empêcher toute fuite interne. Migrations sans coupure depuis Exchange, Gmail ou @orange vers Microsoft 365, La Suite territoriale ou Zimbra.",
    bullets: [
      'Gouvernance Entra ID & cloisonnement SharePoint',
      'Migration messagerie sans perte ni coupure',
      'Compatibilité M365, La Suite territoriale & Zimbra',
    ],
    icon: CloudCog,
    mappedNeed: 'Migration Messagerie / Microsoft 365 & Azure',
  },
  {
    code: 'Pôle 04',
    tag: 'Résilience & IDF',
    title: 'Sauvegardes 3-2-1, Hébergement & Support Terrain IDF',
    description:
      'Backups externalisés immuables anti-ransomware (M365, NAS, serveurs), plans de reprise (PRA) testés, support N2/N3 assisté par IA pour accélérer le diagnostic et interventions physiques sur site en Île-de-France via notre pôle support dédié.',
    bullets: [
      'Sauvegardes immuables 3-2-1 & tests PRA documentés',
      'Support N2/N3 réactif en renfort de vos équipes',
      'Déplacements physiques sur site en Île-de-France',
    ],
    icon: HardDriveDownload,
    mappedNeed: 'Sauvegardes 3-2-1 / Hébergement & PRA',
  },
];

export const GsiaModelAndPolesSection: React.FC<GsiaModelAndPolesSectionProps> = ({
  onSelectNeedAndScroll,
}) => {
  return (
    <>
      {/* Modèle Collectif */}
      <section id="approche" className="py-16 sm:py-24 bg-[#FAFBFC] text-[#060913] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <MaskReveal>
              <p className="font-mono text-xs font-semibold tracking-[0.12em] uppercase text-[#2563EB]">
                Modèle d&apos;Engagement
              </p>
            </MaskReveal>
            <MaskReveal delayMs={60}>
              <h2 className="mt-3 font-display font-bold text-2xl sm:text-3xl lg:text-[2.35rem] text-[#060913] leading-[1.15] tracking-tight text-balance">
                Un Pilote Unique Senior (18 ans de terrain), Appuyé par une Cellule d&apos;Experts Spécialisés.
              </h2>
            </MaskReveal>
            <MaskReveal delayMs={120}>
              <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed">
                Un noyau agile sans commercial intermédiaire ni dilution des responsabilités : votre interlocuteur senior pilote directement l&apos;architecture et mobilise notre réseau d&apos;experts spécialisés (IA, cybersécurité, systèmes, support terrain), en intervention directe ou en Groupement Momentané d&apos;Entreprises (GME).
              </p>
            </MaskReveal>
          </div>

          <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {COLLECTIVE_PRINCIPLES.map((item) => (
              <SpotlightCard
                key={item.code}
                variant="light"
                className="bg-white border border-slate-200 hover:border-[#2563EB]/40 rounded-lg p-6"
              >
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
                  <span className="font-mono text-xs font-semibold text-[#2563EB] tabular-nums">
                    {item.code}
                  </span>
                  <span className="w-6 h-px bg-[#C8A86B]" aria-hidden="true" />
                </div>
                <h3 className="font-display font-bold text-lg text-[#060913] leading-snug">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* 4 Pôles Techniques */}
      <section id="poles" className="py-16 sm:py-24 bg-white text-[#060913] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <MaskReveal>
                <p className="font-mono text-xs font-semibold tracking-[0.12em] uppercase text-[#C8A86B]">
                  Architecture Technique
                </p>
              </MaskReveal>
              <MaskReveal delayMs={60}>
                <h2 className="mt-3 font-display font-bold text-2xl sm:text-3xl lg:text-[2.35rem] text-[#060913] leading-[1.15] tracking-tight text-balance">
                  4 Pôles Complémentaires pour Déployer une IA Fiable et Souveraine.
                </h2>
              </MaskReveal>
            </div>
            <p className="text-sm sm:text-base text-slate-600 max-w-md leading-relaxed">
              De l&apos;assainissement des droits d&apos;accès Microsoft 365 jusqu&apos;aux assistants RAG hébergés en France et aux sauvegardes 3-2-1.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {POLES.map((pole) => {
              const Icon = pole.icon;
              return (
                <SpotlightCard
                  key={pole.code}
                  variant="light"
                  className={`rounded-lg border p-6 sm:p-8 flex flex-col justify-between ${
                    pole.featured
                      ? 'bg-[#FAFBFC] border-[#2563EB]/45'
                      : 'bg-[#FAFBFC] border-slate-200 hover:border-[#2563EB]/40'
                  }`}
                >
                  <div className="flex flex-col h-full justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-200/80">
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-10 h-10 rounded-md flex items-center justify-center shrink-0 border ${
                              pole.featured
                                ? 'bg-[#060913] text-white border-[#060913]'
                                : 'bg-white text-[#060913] border-slate-200'
                            }`}
                          >
                            <Icon className="w-5 h-5" strokeWidth={1.6} />
                          </div>
                          <div className="flex items-center gap-2 text-xs font-medium">
                            <span className="font-mono font-semibold text-[#2563EB] tabular-nums">
                              {pole.code}
                            </span>
                            <span className="text-slate-300" aria-hidden="true">·</span>
                            <span className="text-slate-600">{pole.tag}</span>
                          </div>
                        </div>
                      </div>

                      <h3 className="mt-5 font-display font-bold text-xl text-[#060913] leading-snug">
                        {pole.title}
                      </h3>

                      <p className="mt-3 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                        {pole.description}
                      </p>

                      <ul className="mt-5 space-y-2 pt-4 border-t border-slate-200/70">
                        {pole.bullets.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-2.5 text-sm text-slate-700">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] mt-2 shrink-0" aria-hidden="true" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-200/70">
                      <button
                        type="button"
                        onClick={() => onSelectNeedAndScroll(pole.mappedNeed)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#060913] transition-colors py-1 min-h-[40px]"
                      >
                        <span>Cadrer ce pôle dans mon diagnostic</span>
                        <ArrowUpRight className="w-4 h-4 shrink-0" />
                      </button>
                    </div>
                  </div>
                </SpotlightCard>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
