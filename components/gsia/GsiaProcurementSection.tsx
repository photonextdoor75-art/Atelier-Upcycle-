import React, { useState } from 'react';
import { FileText, Check, Copy, MapPin, Landmark } from 'lucide-react';

interface GsiaProcurementSectionProps {
  onPrepareQuote: () => void;
}

const PROCUREMENT_CARDS = [
  {
    code: 'art. R. 2122-8',
    title: "Gré à gré simplifié jusqu'à 60 000 € HT",
    description:
      "Commande rapide sur simple devis et bon de commande administratif, sans procédure d'appel d'offres lourde.",
  },
  {
    code: 'art. R. 2122-9-1',
    title: "Dispositif Achats Innovants jusqu'à 100 000 € HT",
    description:
      "Idéal pour déployer un premier pilote d'IA souveraine et d'automatisation métier en mairie dans un cadre juridique sécurisé.",
  },
  {
    code: 'Chorus Pro · GME',
    title: 'Facturation 100 % Chorus Pro & Réponse en GME',
    description:
      'Co-traitance DC1/DC2 avec notre cellule d’experts, attestations URSSAF, fiscale et RC Pro prêtes sous 24h.',
  },
  {
    code: 'France & IDF',
    title: "Zone d'intervention nationale & proximité IDF",
    description:
      'France entière (100 % à distance sur IA, Workflows, M365, Sauvegardes) & Sur site en Île-de-France (75, 92, 93, 94, 95, 78, 91, 77).',
  },
];

const BUYER_SUMMARY_TEXT = `GSIA Public — Fiche Synthèse Acheteur Public (2026)
- Gré à gré simplifié : jusqu'à 60 000 € HT (art. R. 2122-8 du CCP) sur devis + bon de commande
- Achats innovants : jusqu'à 100 000 € HT (art. R. 2122-9-1 du CCP) pour pilote IA souveraine
- Facturation : 100 % Chorus Pro | Réponse directe ou en GME (DC1/DC2)
- Zone : France entière à distance · Sur site en Île-de-France (75, 77, 78, 91, 92, 93, 94, 95)
- Contact marchés publics : contact@gsia-public.fr`;

export const GsiaProcurementSection: React.FC<GsiaProcurementSectionProps> = ({ onPrepareQuote }) => {
  const [copied, setCopied] = useState(false);

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(BUYER_SUMMARY_TEXT);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="commande-publique"
      className="py-14 sm:py-20 bg-[#0B192C] text-white border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-8 border-b border-[#B8975A]/30">
          <div className="lg:col-span-8">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.12em] uppercase text-[#B8975A]">
              <Landmark className="w-4 h-4 shrink-0" strokeWidth={1.5} />
              <span>Espace Commande Publique &amp; Acheteurs Publics</span>
            </div>
            <h2 className="mt-3 font-serif font-bold text-2xl sm:text-3xl lg:text-[2.1rem] text-white leading-snug text-balance">
              Un Cadre Contractuel Conforme aux Règles de la Commande Publique 2026.
            </h2>
            <p className="mt-3 text-base text-slate-300 leading-relaxed max-w-2xl">
              Conçu pour faciliter l&apos;instruction par les DGS, secrétaires généraux, intendants et responsables des marchés publics.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
            <button
              type="button"
              onClick={onPrepareQuote}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#0B192C] bg-[#B8975A] hover:bg-[#C9A86A] rounded-md transition-colors min-h-[48px] whitespace-nowrap"
            >
              <FileText className="w-4 h-4 shrink-0" />
              <span>Préparer un devis Chorus Pro</span>
            </button>

            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium text-slate-200 border border-white/20 hover:border-[#B8975A] rounded-md transition-colors min-h-[44px] whitespace-nowrap"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-[#B8975A] shrink-0" />
                  <span>Fiche acheteur copiée</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 shrink-0" />
                  <span>Copier la fiche synthétique acheteur</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROCUREMENT_CARDS.map((card, idx) => (
            <div
              key={card.code}
              className="bg-white/[0.04] border border-white/12 rounded-lg p-6 hover:border-[#B8975A]/60 transition-colors"
            >
              <div className="flex items-center justify-between gap-4 pb-3 border-b border-white/10">
                <span className="font-mono text-xs font-medium text-[#B8975A] tabular-nums">
                  {card.code}
                </span>
                {idx === 3 && <MapPin className="w-4 h-4 text-[#B8975A] shrink-0" strokeWidth={1.5} />}
              </div>
              <h3 className="mt-4 font-serif font-bold text-lg text-white leading-snug">
                {card.title}
              </h3>
              <p className="mt-2.5 text-sm sm:text-[15px] text-slate-300 leading-relaxed">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
