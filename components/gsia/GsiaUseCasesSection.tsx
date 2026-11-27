import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, AlertTriangle } from 'lucide-react';

interface UseCase {
  id: string;
  category: string;
  title: string;
  subtitle: string;
  before: string;
  after: string;
}

const USE_CASES: UseCase[] = [
  {
    id: 'mairie',
    category: 'Mairies',
    title: 'Mairie & Syndicat (< 3 500 hab.)',
    subtitle: 'Secrétariat de mairie & état civil',
    before:
      'Adresses @orange.fr, comptes rendus tapés à la main et recherche longue dans les archives PDF.',
    after:
      "Messagerie souveraine + assistant privé retrouvant n'importe quel arrêté municipal en 3 secondes + sauvegarde automatique.",
  },
  {
    id: 'epci',
    category: 'Intercommunalités',
    title: 'Intercommunalité, CCAS & Établissement Scolaire',
    subtitle: 'Renfort DSI, continuité & sécurité',
    before:
      'Technicien isolé ou absence de DSI face aux menaces cyber et tickets quotidiens.',
    after:
      'Renfort N2/N3 réactif, PRA testé et durcissement Entra ID / M365.',
  },
  {
    id: 'cabinets',
    category: 'Cabinets & PME',
    title: 'Cabinets & Entreprises (Paris & IDF)',
    subtitle: 'Confidentialité & réactivité terrain',
    before:
      'Données exposées sur des IA grand public et Wi-Fi/réseau instable.',
    after:
      'IA privée sur documents internes, automatisation administrative et intervention terrain sous 24h.',
  },
];

const FILTERS = ['Tous', 'Mairies', 'Intercommunalités', 'Cabinets & PME'];

export const GsiaUseCasesSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('Tous');

  const visibleCases =
    activeFilter === 'Tous'
      ? USE_CASES
      : USE_CASES.filter((c) => c.category === activeFilter);

  return (
    <section id="cas-usage" className="py-14 sm:py-20 bg-white border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#B8975A]">
              Retours Terrain &amp; Transformations
            </p>
            <h2 className="mt-3 font-serif font-bold text-2xl sm:text-3xl lg:text-[2.1rem] text-[#0B192C] leading-snug text-balance">
              Cas d&apos;Usage Concrets en Mairie &amp; Cabinet.
            </h2>
          </div>

          {/* Filtres interactifs sobres */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F8F9FB] border border-[#E2E8F0] rounded-md self-start lg:self-auto">
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded transition-colors whitespace-nowrap shrink-0 min-h-[40px] ${
                    isActive
                      ? 'bg-[#0B192C] text-white'
                      : 'text-slate-600 hover:text-[#0B192C]'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {visibleCases.map((item) => (
            <article
              key={item.id}
              className="bg-[#F8F9FB] border border-[#E2E8F0] rounded-lg p-6 flex flex-col justify-between"
            >
              <div>
                <p className="text-xs font-medium text-slate-500">
                  {item.category} <span aria-hidden="true">·</span> {item.subtitle}
                </p>
                <h3 className="mt-2 font-serif font-bold text-lg sm:text-xl text-[#0B192C] leading-snug">
                  {item.title}
                </h3>

                {/* Avant */}
                <div className="mt-5 p-4 bg-white border border-[#E2E8F0] rounded-md">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 uppercase tracking-wide">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                    <span>Situation Avant</span>
                  </div>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {item.before}
                  </p>
                </div>

                {/* Flèche de transition */}
                <div className="flex items-center justify-center my-2.5 text-[#B8975A]" aria-hidden="true">
                  <ArrowRight className="w-4 h-4 rotate-90" />
                </div>

                {/* Après */}
                <div className="p-4 bg-white border border-[#000091]/25 rounded-md">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#000091] uppercase tracking-wide">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#000091] shrink-0" />
                    <span>Résultat Après</span>
                  </div>
                  <p className="mt-2 text-sm font-medium text-[#0B192C] leading-relaxed">
                    {item.after}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
