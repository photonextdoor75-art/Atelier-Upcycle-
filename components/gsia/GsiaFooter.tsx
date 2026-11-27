import React from 'react';
import { FrenchFlagSvg, GsiaMonogram } from './GsiaBrandMarks';

interface GsiaFooterProps {
  onNavigateSection: (sectionId: string) => void;
}

export const GsiaFooter: React.FC<GsiaFooterProps> = ({ onNavigateSection }) => {
  return (
    <footer className="bg-[#0B192C] text-slate-300 pt-12 pb-24 md:pb-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-white/10">
          <div className="flex items-center gap-3">
            <GsiaMonogram variant="light" />
            <div>
              <div className="flex items-center gap-2">
                <span className="font-serif font-bold text-lg text-white">GSIA Public</span>
                <FrenchFlagSvg className="w-4 h-3" />
              </div>
              <p className="text-xs text-slate-400">
                Gouvernance, Systèmes &amp; IA Souveraine • France
              </p>
            </div>
          </div>

          <nav className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm" aria-label="Pied de page">
            <button
              type="button"
              onClick={() => onNavigateSection('approche')}
              className="hover:text-white transition-colors py-1"
            >
              Pourquoi GSIA Public
            </button>
            <button
              type="button"
              onClick={() => onNavigateSection('poles')}
              className="hover:text-white transition-colors py-1"
            >
              4 Pôles
            </button>
            <button
              type="button"
              onClick={() => onNavigateSection('cas-usage')}
              className="hover:text-white transition-colors py-1"
            >
              Cas d&apos;usage
            </button>
            <button
              type="button"
              onClick={() => onNavigateSection('commande-publique')}
              className="hover:text-white transition-colors py-1"
            >
              Commande publique
            </button>
            <a
              href="mailto:contact@gsia-public.fr"
              className="text-[#B8975A] hover:text-white transition-colors py-1 font-medium"
            >
              contact@gsia-public.fr
            </a>
          </nav>
        </div>

        {/* Mentions légales propres & transparentes */}
        <div className="pt-8 text-xs sm:text-[13px] text-slate-400 leading-relaxed max-w-5xl">
          <p>
            GSIA Public — Gouvernance, Systèmes &amp; IA Souveraine • Direction technique : 18 ans d&apos;expérience • Structure Entrepreneur Individuel (Immatriculation prévue au 01/01/2027) • TVA non applicable, art. 293 B du CGI • Les prestations pluridisciplinaires sont réalisées en collaboration transparente ou en Groupement Momentané d&apos;Entreprises (GME) avec notre réseau d&apos;experts indépendants.
          </p>
        </div>
      </div>
    </footer>
  );
};
