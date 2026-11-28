import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { FrenchFlagMicroBadge, GsiaMonogram } from './GsiaBrandMarks';

interface GsiaHeaderProps {
  onNavigateSection: (sectionId: string) => void;
  onOpenTestPage?: () => void;
}

const NAV_ITEMS = [
  { id: 'modele', label: 'Modèle' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'secteurs', label: 'Secteurs' },
  { id: 'contact', label: 'Contact' },
];

export const GsiaHeader: React.FC<GsiaHeaderProps> = ({
  onNavigateSection,
  onOpenTestPage,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (id: string) => {
    setMobileMenuOpen(false);
    onNavigateSection(id);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#06080F]/85 backdrop-blur-md border-b border-white/[0.08]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 sm:gap-6">
        {/* Zone 1 : Logo sobre GSIA PUBLIC + micro-badge tricolore 18x12px + France */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-2.5 min-w-0 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B82F6] rounded"
        >
          <GsiaMonogram />
          <div className="flex items-center gap-2 whitespace-nowrap shrink-0">
            <span className="font-display font-bold text-sm sm:text-base tracking-[0.04em] text-[#F8FAFC]">
              GSIA PUBLIC
            </span>
            <span className="inline-flex items-center gap-1.5 pl-2 border-l border-white/10">
              <FrenchFlagMicroBadge />
              <span className="text-xs font-medium text-[#94A3B8]">France</span>
            </span>
          </div>
        </a>

        {/* Zone 2 : Navigation desktop */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#94A3B8]" aria-label="Navigation principale">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleLinkClick(item.id)}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#F8FAFC] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B82F6]"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3 : Bouton Test + Action principale + menu mobile */}
        <div className="flex items-center gap-2.5 shrink-0">
          {onOpenTestPage && (
            <button
              type="button"
              onClick={onOpenTestPage}
              className="inline-flex items-center justify-center px-3 py-1.5 text-xs font-semibold text-[#C8A86B] bg-[#0C111D] hover:bg-[#151D30] border border-[#C8A86B]/40 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[38px]"
            >
              Test
            </button>
          )}

          <button
            type="button"
            onClick={() => handleLinkClick('contact')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#3B82F6] hover:bg-[#2563EB] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[38px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
          >
            Demander un diagnostic
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-white/[0.08] text-[#F8FAFC] hover:bg-white/[0.05] transition-colors"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-[#06080F] border-t border-white/[0.08] px-4 py-4 space-y-1">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleLinkClick(item.id)}
              className="w-full text-left px-3 py-3 text-base font-medium text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-white/[0.04] rounded-lg transition-colors min-h-[44px]"
            >
              {item.label}
            </button>
          ))}
          <div className="pt-2">
            <button
              type="button"
              onClick={() => handleLinkClick('contact')}
              className="w-full px-4 py-3 text-base font-semibold text-white bg-[#3B82F6] hover:bg-[#2563EB] rounded-lg transition-colors min-h-[48px]"
            >
              Demander un diagnostic
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
