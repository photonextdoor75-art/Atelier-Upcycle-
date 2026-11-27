import React, { useState } from 'react';
import { FileText, Check, Copy, MapPin, Landmark } from 'lucide-react';
import { MaskReveal, SpotlightCard } from './MotionPrimitives';

interface GsiaProcurementSectionProps {
  onPrepareQuote: () => void;
}

const PROCUREMENT_CARDS = [
  {
    code: 'art. R. 2122-8',
    title: 'Gré à gré simplifié < 60 000 € HT',
    description:
      "Commande rapide sur simple devis et bon de commande administratif, sans procédure d'appel d'offres lourde pour les entités publiques.",
  },
  {
    code: 'art. R. 2122-9-1',
    title: 'Achats Innovants IA < 100 000 € HT',
    description:
      "Dispositif dédié aux expérimentations et pilotes d'IA souveraine et d'automatisation métier, sécurisé juridiquement pour les acheteurs publics.",
  },
  {
    code: 'Chorus Pro · GME',
    title: 'Facturation 100 % Chorus Pro & Réponse en GME',
    description:
      'Co-traitance DC1/DC2 avec notre cellule d’experts spécialisés ; attestations URSSAF, fiscale et RC Pro prêtes sous 24h.',
  },
  {
    code: 'France & IDF',
    title: 'France entière à distance & Île-de-France sur site',
    description:
      'Déploiement 100 % à distance sur toute la France (IA, Workflows, M365, Sauvegardes) et interventions physiques sur site en Île-de-France (75, 92, 93, 94, 95, 78, 91, 77).',
  },
];

const BUYER_SUMMARY_TEXT = `GSIA Public — Cadre Commande Publique 2026
- Gré à gré simplifié : < 60 000 € HT (art. R. 2122-8 du CCP) sur devis + bon de commande
- Achats innovants IA : < 100 000 € HT (art. R. 2122-9-1 du CCP)
- Facturation : 100 % Chorus Pro | Réponse directe ou en GME (DC1/DC2)
- Zone : France entière à distance · Île-de-France sur site (75, 77, 78, 91, 92, 93, 94, 95)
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
      className="relative py-16 sm:py-24 bg-[#060913] text-white border-b border-white/10 overflow-hidden"
    >
      <div
        className="pointer-events-none absolute top-0 right-1/4 w-[480px] h-[480px] rounded-full opacity-20"
        style={{
          background: 'radial-gradient(circle, rgba(37,99,235,0.4) 0%, rgba(6,9,19,0) 70%)',
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-8 border-b border-white/10">
          <div className="lg:col-span-8">
            <MaskReveal>
              <div className="flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.12em] uppercase text-[#C8A86B]">
                <Landmark className="w-4 h-4 shrink-0" strokeWidth={1.6} />
                <span>Cadre Commande Publique 2026</span>
              </div>
            </MaskReveal>
            <MaskReveal delayMs={60}>
              <h2 className="mt-3 font-display font-bold text-2xl sm:text-3xl lg:text-[2.35rem] text-white leading-[1.15] tracking-tight text-balance">
                Des Modalités d&apos;Achat Public Fluides, Rapides et Conformes.
              </h2>
            </MaskReveal>
            <p className="mt-3 text-base text-slate-300 leading-relaxed max-w-2xl">
              Conçu pour rassurer les acheteurs publics, DGS, secrétaires généraux, intendants et responsables marchés des établissements publics et collectivités.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
            <button
              type="button"
              onClick={onPrepareQuote}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#060913] bg-[#C8A86B] hover:bg-[#D7B97E] rounded-md transition-colors min-h-[48px] whitespace-nowrap"
            >
              <FileText className="w-4 h-4 shrink-0" />
              <span>Préparer un devis Chorus Pro</span>
            </button>

            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium text-slate-200 bg-white/[0.04] border border-white/15 hover:border-[#C8A86B]/70 rounded-md transition-colors min-h-[44px] whitespace-nowrap"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-[#C8A86B] shrink-0" />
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
            <SpotlightCard
              key={card.code}
              variant="dark"
              className="bg-white/[0.03] border border-white/12 hover:border-[#3B82F6]/50 rounded-lg p-6 sm:p-7"
            >
              <div className="flex items-center justify-between gap-4 pb-3 border-b border-white/10">
                <span className="font-mono text-xs font-medium text-[#C8A86B] tabular-nums">
                  {card.code}
                </span>
                {idx === 3 && <MapPin className="w-4 h-4 text-[#3B82F6] shrink-0" strokeWidth={1.6} />}
              </div>
              <h3 className="mt-4 font-display font-bold text-lg sm:text-xl text-white leading-snug">
                {card.title}
              </h3>
              <p className="mt-2.5 text-sm sm:text-[15px] text-slate-300 leading-relaxed">
                {card.description}
              </p>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
};
