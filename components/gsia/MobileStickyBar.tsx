import React from 'react';
import { Phone, ArrowRight } from 'lucide-react';

interface MobileStickyBarProps {
  onLaunchProject: () => void;
}

export const MobileStickyBar: React.FC<MobileStickyBarProps> = ({ onLaunchProject }) => {
  return (
    <div
      className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-[#060913]/92 backdrop-blur-md border-t border-white/15 px-3 py-2"
      role="region"
      aria-label="Actions rapides"
    >
      <div className="grid grid-cols-2 gap-2.5 max-w-lg mx-auto">
        <a
          href="tel:+33189000000"
          className="inline-flex items-center justify-center gap-2 px-3 py-2.5 text-sm font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/20 rounded-md min-h-[44px] whitespace-nowrap"
        >
          <Phone className="w-4 h-4 text-[#C8A86B] shrink-0" />
          <span>Appeler</span>
        </a>

        <button
          type="button"
          onClick={onLaunchProject}
          className="inline-flex items-center justify-center gap-2 px-3 py-2.5 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-md min-h-[44px] whitespace-nowrap"
        >
          <span>Lancer un projet</span>
          <ArrowRight className="w-4 h-4 shrink-0" />
        </button>
      </div>
    </div>
  );
};
