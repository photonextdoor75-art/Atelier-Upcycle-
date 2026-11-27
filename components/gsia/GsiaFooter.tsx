import React from 'react';
import { FrenchFlagSvg, GsiaMonogram } from './GsiaBrandMarks';

interface GsiaFooterProps {
  onNavigateSection: (sectionId: string) => void;
}

export const GsiaFooter: React.FC<GsiaFooterProps> = ({ onNavigateSection }) => {
  return (
    <footer className="bg-[#060913] text-slate-300 pt-12 pb-24 md:pb-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-white/10">
          <div className="flex items-center gap-3">
            <GsiaMonogram variant="dark" />
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display font-bold text-lg text-white">GSIA Public</span>
                <FrenchFlagSvg className="w-4 h-3" />
              </div>
              <p className="text-xs text-slate-400">
                Ingénierie &amp; IA Souveraine • France • 18 ans d&apos;expérience
              </p>
            </div>
          </div>

          <nav className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm" aria-label="Pied de page">
            <button
              type="button"
              onClick={() => onNavigateSection('approche')}
              className="hover:text-white transition-colors py-1"
            >
              Modèle collectif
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
              onClick={() => onNavigateSection('accompagnement')}
              className="hover:text-white transition-colors py-1"
            >
              Accompagnement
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
              className="text-[#C8A86B] hover:text-white transition-colors py-1 font-medium"
            >
              contact@gsia-public.fr
            </a>
          </nav>
        </div>

        {/* Mentions légales transparentes sans faux SIRET */}
        <div className="pt-8 text-xs sm:text-[13px] text-slate-400 leading-relaxed max-w-5xl">
          <p>
            Entrepreneur Individuel — GSIA Public (Gouvernance, Systèmes &amp; IA Souveraine) • Direction technique : 18 ans d&apos;expérience • Immatriculation prévue au 01/01/2027 • TVA non applicable, art. 293 B du CGI • Les prestations pluridisciplinaires sont réalisées en collaboration transparente avec notre réseau d&apos;experts indépendants ou en Groupement Momentané d&apos;Entreprises (GME).
          </p>
        </div>
      </div>
    </footer>
  );
};
