import React, { useState, useRef, useEffect } from 'react';
import { Building2, Landmark, Briefcase, ArrowRight, CheckCircle2, AlertTriangle } from 'lucide-react';
import { MaskReveal, SpotlightCard } from './MotionPrimitives';

export type OrganizationType =
  | 'Établissement public / OPCO / Santé / Éducation'
  | 'Mairie / Collectivité territoriale / Syndicat'
  | 'Entreprise / Cabinet / Acteur régulé'
  | 'Partenaire (Demande GME)';

interface SectorTab {
  id: string;
  shortLabel: string;
  title: string;
  badge: string;
  summary: string;
  icon: React.FC<{ className?: string; strokeWidth?: number }>;
  orgType: OrganizationType;
  highlights: string[];
  before: string;
  after: string;
}

const SECTOR_TABS: SectorTab[] = [
  {
    id: 'etablissements',
    shortLabel: 'Établissements Publics & OPCO',
    title: 'Établissements Publics, OPCO, Santé & Éducation',
    badge: 'Administrations · EHPAD · Lycées · Opérateurs',
    summary:
      "Infogérance SI, reprise de sauvegardes PRA, gouvernance Microsoft 365 / Entra ID, assistants IA souverains sur procédures internes et renfort N2/N3 d'équipes IT sollicitées.",
    icon: Building2,
    orgType: 'Établissement public / OPCO / Santé / Éducation',
    highlights: [
      'Renfort N2/N3 réactif pour DSI et techniciens internes surchargés',
      'Assistants IA privés sur référentiels métiers, appels à projets et notes internes',
      'Reprise et tests documentés des sauvegardes 3-2-1 & plans PRA',
    ],
    before:
      'Équipe IT sous tension, droits SharePoint/Entra ID hétérogènes et recherches longues dans des procédures internes dispersées.',
    after:
      'Socle M365 durci, sauvegardes immuables vérifiées et assistant documentaire souverain opérationnel pour vos agents.',
  },
  {
    id: 'mairies',
    shortLabel: 'Mairies & Intercommunalités',
    title: 'Mairies, Syndicats & Intercommunalités',
    badge: 'Communes · CCAS · EPCI · Syndicats',
    summary:
      "Apporter une vraie valeur à votre commune sans jargon technique : sortie des adresses @orange/@gmail vers la Suite territoriale ou Microsoft 365, assistant IA privé sur arrêtés municipaux et délibérations, résumés automatisés de conseils, et accompagnement de proximité sous 60 k€ HT sans appel d'offres lourd.",
    icon: Landmark,
    orgType: 'Mairie / Collectivité territoriale / Syndicat',
    highlights: [
      'Transition fluide depuis @orange.fr / @gmail.com vers La Suite territoriale ou M365',
      'Recherche instantanée dans vos arrêtés municipaux, PLU et délibérations en 3 secondes',
      'Synthèses de conseils municipaux et courriers citoyens prêts en 2 clics',
    ],
    before:
      'Messageries historiques vulnérables, comptes rendus rédigés manuellement et archivage papier/PDF difficile à exploiter au quotidien.',
    after:
      'Messagerie souveraine sécurisée, secrétariat de mairie allégé sur les tâches répétitives et commande directe simplifiée (< 60 k€ HT).',
  },
  {
    id: 'entreprises',
    shortLabel: 'Entreprises & Cabinets',
    title: 'Entreprises, Cabinets & Acteurs Régulés',
    badge: 'PME · Cabinets juridiques & conseil · IDF',
    summary:
      'Cloisonnement Microsoft 365, suppression du Shadow AI, automatisation administrative, sauvegardes immuables et interventions terrain sous 24h en Île-de-France.',
    icon: Briefcase,
    orgType: 'Entreprise / Cabinet / Acteur régulé',
    highlights: [
      'Éradication du Shadow AI avec déploiement d’une IA privée sur dossiers clients',
      'Cloisonnement strict des données sensibles sous Microsoft 365 & Azure',
      'Intervention physique sur site sous 24h à Paris et en Île-de-France',
    ],
    before:
      'Collaborateurs exposant des documents sensibles sur des IA grand public et infrastructure réseau/Wi-Fi instable.',
    after:
      'Workflows documentaires confidentiels hébergés en UE, sauvegardes anti-ransomware et support réactif IDF.',
  },
];

interface GsiaSectorsSectionProps {
  onSelectOrgAndScroll: (org: OrganizationType) => void;
}

export const GsiaSectorsSection: React.FC<GsiaSectorsSectionProps> = ({
  onSelectOrgAndScroll,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [indicatorStyle, setIndicatorStyle] = useState<{ left: number; width: number }>({
    left: 0,
    width: 0,
  });

  useEffect(() => {
    const updateIndicator = () => {
      const btn = tabRefs.current[activeIndex];
      if (btn) {
        setIndicatorStyle({
          left: btn.offsetLeft,
          width: btn.offsetWidth,
        });
      }
    };
    updateIndicator();
    window.addEventListener('resize', updateIndicator);
    return () => window.removeEventListener('resize', updateIndicator);
  }, [activeIndex]);

  const activeTab = SECTOR_TABS[activeIndex];
  const ActiveIcon = activeTab.icon;

  return (
    <section id="accompagnement" className="py-16 sm:py-24 bg-[#FAFBFC] text-[#060913] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <MaskReveal>
            <p className="font-mono text-xs font-semibold tracking-[0.12em] uppercase text-[#2563EB]">
              Secteurs &amp; Cas d&apos;Usage
            </p>
          </MaskReveal>
          <MaskReveal delayMs={60}>
            <h2 className="mt-3 font-display font-bold text-2xl sm:text-3xl lg:text-[2.35rem] text-[#060913] leading-[1.15] tracking-tight text-balance">
              Qui Accompagnons-Nous ?
            </h2>
          </MaskReveal>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Sélectionnez votre environnement pour découvrir les cas d&apos;usage déployés et les gains opérationnels concrets.
          </p>
        </div>

        {/* Sélecteur à 3 onglets avec indicateur glissant animé */}
        <div className="mt-8">
          <div
            className="relative flex flex-col sm:inline-flex sm:flex-row p-1.5 bg-slate-200/70 border border-slate-200 rounded-lg gap-1 w-full sm:w-auto"
            role="tablist"
            aria-label="Univers d'accompagnement"
          >
            {/* Indicateur glissant desktop */}
            <div
              className="hidden sm:block absolute top-1.5 bottom-1.5 bg-[#060913] rounded-md transition-all duration-300"
              style={{
                left: `${indicatorStyle.left}px`,
                width: `${indicatorStyle.width}px`,
                transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              aria-hidden="true"
            />

            {SECTOR_TABS.map((tab, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className={`relative z-10 px-4 py-2.5 text-sm font-semibold rounded-md transition-colors min-h-[44px] whitespace-nowrap text-left sm:text-center ${
                    isActive
                      ? 'bg-[#060913] sm:bg-transparent text-white'
                      : 'text-slate-700 hover:text-[#060913]'
                  }`}
                >
                  {tab.shortLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Panneau détaillé de l'onglet actif */}
        <div className="mt-6" role="tabpanel">
          <SpotlightCard
            key={activeTab.id}
            variant="light"
            className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 lg:p-10"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Gauche : Présentation et points clés */}
              <div className="lg:col-span-7">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-lg bg-[#060913] text-white flex items-center justify-center shrink-0">
                    <ActiveIcon className="w-5 h-5" strokeWidth={1.6} />
                  </div>
                  <div>
                    <p className="font-mono text-xs font-medium text-[#2563EB]">
                      {activeTab.badge}
                    </p>
                    <h3 className="font-display font-bold text-xl sm:text-2xl text-[#060913] mt-0.5">
                      {activeTab.title}
                    </h3>
                  </div>
                </div>

                <p className="mt-5 text-base text-slate-600 leading-relaxed">
                  {activeTab.summary}
                </p>

                <ul className="mt-6 space-y-3 border-t border-slate-100 pt-5">
                  {activeTab.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm sm:text-[15px] text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-[#2563EB] mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7">
                  <button
                    type="button"
                    onClick={() => onSelectOrgAndScroll(activeTab.orgType)}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#060913] hover:bg-[#162038] rounded-md transition-colors min-h-[48px] whitespace-nowrap"
                  >
                    <span>Cadrer un projet pour ce profil</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </button>
                </div>
              </div>

              {/* Droite : Avant -> Après */}
              <div className="lg:col-span-5 space-y-4">
                <div className="p-5 bg-[#FAFBFC] border border-slate-200 rounded-lg">
                  <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wide text-slate-500">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                    <span>Situation Avant</span>
                  </div>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {activeTab.before}
                  </p>
                </div>

                <div className="p-5 bg-[#060913] text-white border border-[#2563EB]/40 rounded-lg">
                  <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wide text-[#C8A86B]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#3B82F6] shrink-0" />
                    <span>Transformation Après</span>
                  </div>
                  <p className="mt-2.5 text-sm text-slate-200 leading-relaxed">
                    {activeTab.after}
                  </p>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
};
