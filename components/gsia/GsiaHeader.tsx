import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { FrenchFlagSvg, GsiaMonogram } from './GsiaBrandMarks';

interface GsiaHeaderProps {
  onNavigateSection: (sectionId: string) => void;
}

const NAV_ITEMS = [
  { id: 'approche', label: 'Approche' },
  { id: 'poles', label: '4 Pôles' },
  { id: 'cas-usage', label: "Cas d'usage" },
  { id: 'commande-publique', label: 'Commande publique' },
];

export const GsiaHeader: React.FC<GsiaHeaderProps> = ({ onNavigateSection }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (id: string) => {
    setMobileMenuOpen(false);
    onNavigateSection(id);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      {/* Micro-filet tricolore souverain */}
      <div className="grid grid-cols-3 h-[3px] w-full" aria-hidden="true">
        <div className="bg-[#000091]" />
        <div className="bg-white" />
        <div className="bg-[#E1000F]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1 : Marque + petit drapeau français discret */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-2.5 min-w-0 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#000091] rounded"
        >
          <GsiaMonogram variant="dark" />
          <div className="flex items-center gap-2 whitespace-nowrap shrink-0">
            <span className="font-serif font-bold text-base sm:text-lg tracking-tight text-[#0B192C]">
              GSIA Public
            </span>
            <span className="h-3.5 w-px bg-slate-200 hidden sm:inline-block" aria-hidden="true" />
            <FrenchFlagSvg className="w-4 h-3 sm:w-5 sm:h-3.5" />
            <span className="hidden xl:inline-block text-xs font-medium text-slate-600">
              Ingénierie &amp; IA Souveraine • France
            </span>
          </div>
        </a>

        {/* Zone 2 : Navigation desktop concise */}
        <nav className="hidden md:flex items-center gap-5 lg:gap-7 text-sm font-medium text-slate-600" aria-label="Navigation principale">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleLinkClick(item.id)}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#000091] transition-colors border-b border-transparent hover:border-[#000091] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#000091]"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3 : Action principale + menu mobile */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('diagnostic')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs lg:text-sm font-semibold text-white bg-[#000091] hover:bg-[#000072] rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#000091]"
          >
            Demander un diagnostic
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-slate-200 text-[#0B192C] hover:bg-slate-50 transition-colors"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Menu mobile sobre */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-1">
          <div className="flex items-center gap-2 pb-3 mb-2 border-b border-slate-100 text-xs font-medium text-slate-600">
            <FrenchFlagSvg className="w-4 h-3" />
            <span>Ingénierie &amp; IA Souveraine • France</span>
          </div>
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleLinkClick(item.id)}
              className="w-full text-left px-3 py-3 text-base font-medium text-[#0B192C] hover:bg-slate-50 rounded-md transition-colors min-h-[44px]"
            >
              {item.label}
            </button>
          ))}
          <div className="pt-2">
            <button
              type="button"
              onClick={() => handleLinkClick('diagnostic')}
              className="w-full px-4 py-3 text-base font-semibold text-white bg-[#000091] hover:bg-[#000072] rounded-md transition-colors min-h-[48px]"
            >
              Demander un diagnostic mairie
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
