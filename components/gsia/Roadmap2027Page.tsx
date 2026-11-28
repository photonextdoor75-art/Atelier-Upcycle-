import React, { useState } from 'react';
import { Lock, ArrowLeft, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { GsiaMonogram } from './GsiaBrandMarks';

interface Roadmap2027PageProps {
  onBackHome: () => void;
}

const ROADMAP_MILESTONES = [
  {
    quarter: 'T1 2027',
    title: 'Immatriculation & Structuration Administrative',
    status: 'Jalons préparatoires',
    items: [
      'Activation officielle Entrepreneur Individuel au 01/01/2027 et référencement Chorus Pro.',
      'Consolidation des conventions de co-traitance GME (DC1/DC2) avec le réseau d’experts.',
      'Publication des kits d’audit Gouvernance IA & M365 pour marchés < 60 k€ HT.',
    ],
  },
  {
    quarter: 'T2 2027',
    title: 'Déploiement Plateforme RAG Souveraine',
    status: 'Architecture produit',
    items: [
      'Connecteurs natifs SharePoint / M365 et messageries souveraines (La Suite territoriale / Zimbra).',
      'Templates Workflows 2-clics dédiés aux arrêtés municipaux, conseils et procédures OPCO.',
      'Hébergement souverain France/UE compatible Mistral & API Albert.',
    ],
  },
  {
    quarter: 'T3–T4 2027',
    title: 'Industrialisation & Couverture Nationale',
    status: 'Déploiement continu',
    items: [
      'Extension de la cellule support N2/N3 assistée par IA et interventions terrain Île-de-France.',
      'Généralisation des tests PRA et sauvegardes immuables 3-2-1 sous contrat annuel.',
      'Développement des expérimentations Achats Innovants IA (< 100 k€ HT).',
    ],
  },
];

export const Roadmap2027Page: React.FC<Roadmap2027PageProps> = ({ onBackHome }) => {
  const [password, setPassword] = useState('');
  const [unlocked, setUnlocked] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'Future.2027') {
      setUnlocked(true);
      setError(null);
    } else {
      setError('Mot de passe incorrect.');
    }
  };

  return (
    <div className="min-h-screen bg-[#06080F] text-[#F8FAFC] flex flex-col">
      <header className="border-b border-white/[0.08] px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between max-w-6xl w-full mx-auto">
        <div className="flex items-center gap-2.5">
          <GsiaMonogram />
          <span className="font-display font-bold text-sm sm:text-base tracking-wide">
            GSIA PUBLIC · ROADMAP 2027
          </span>
        </div>
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#94A3B8] hover:text-[#F8FAFC] transition-colors py-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Retour au site</span>
        </button>
      </header>

      <main className="flex-grow flex items-center justify-center px-4 py-12">
        {!unlocked ? (
          <div className="w-full max-w-md bg-[#0C111D] border border-white/[0.08] rounded-xl p-6 sm:p-8">
            <div className="w-11 h-11 rounded-lg bg-[#06080F] border border-white/[0.1] flex items-center justify-center text-[#C8A86B] mb-5">
              <Lock className="w-5 h-5" />
            </div>
            <h1 className="font-display font-bold text-2xl text-[#F8FAFC]">
              Accès Privé Roadmap 2027
            </h1>
            <p className="mt-2 text-sm text-[#94A3B8]">
              Cet espace stratégique est réservé à la direction technique et aux partenaires.
            </p>

            <form onSubmit={handleUnlock} className="mt-6 space-y-4">
              <div>
                <label htmlFor="roadmap-password" className="block text-xs font-medium uppercase tracking-wider text-[#94A3B8] mb-2">
                  Mot de passe
                </label>
                <input
                  id="roadmap-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Entrez le mot de passe"
                  className="w-full min-h-[48px] px-3.5 py-2.5 text-base text-[#F8FAFC] bg-[#06080F] border border-white/[0.1] rounded-lg focus:outline-none focus:border-[#3B82F6]"
                />
              </div>
              {error && <p className="text-sm text-red-400">{error}</p>}
              <button
                type="submit"
                className="w-full min-h-[48px] px-5 py-3 text-sm font-semibold text-white bg-[#3B82F6] hover:bg-[#2563EB] rounded-lg transition-colors"
              >
                Déverrouiller
              </button>
            </form>
          </div>
        ) : (
          <div className="w-full max-w-5xl space-y-8">
            <div className="flex items-center gap-3 pb-6 border-b border-white/[0.08]">
              <ShieldCheck className="w-6 h-6 text-[#C8A86B]" />
              <div>
                <p className="font-mono text-xs text-[#C8A86B] uppercase tracking-wider">
                  Document interne confidentiel
                </p>
                <h1 className="font-display font-bold text-2xl sm:text-3xl text-[#F8FAFC]">
                  Feuille de Route Stratégique GSIA Public 2027
                </h1>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {ROADMAP_MILESTONES.map((m) => (
                <div
                  key={m.quarter}
                  className="bg-[#0C111D] border border-white/[0.08] rounded-xl p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between pb-3 border-b border-white/[0.06]">
                      <span className="font-mono text-xs font-semibold text-[#3B82F6]">
                        {m.quarter}
                      </span>
                      <span className="text-xs text-[#C8A86B]">{m.status}</span>
                    </div>
                    <h2 className="mt-4 font-display font-bold text-lg text-[#F8FAFC]">
                      {m.title}
                    </h2>
                    <ul className="mt-4 space-y-2.5">
                      {m.items.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm text-[#94A3B8]">
                          <CheckCircle2 className="w-4 h-4 text-[#3B82F6] mt-0.5 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
