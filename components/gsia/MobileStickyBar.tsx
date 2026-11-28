import React from 'react';
import { Phone, ArrowRight } from 'lucide-react';

interface MobileStickyBarProps {
  onDiagnostic: () => void;
}

export const MobileStickyBar: React.FC<MobileStickyBarProps> = ({ onDiagnostic }) => {
  return (
    <div
      className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-[#06080F]/92 backdrop-blur-md border-t border-white/[0.08] px-3 py-2"
      role="region"
      aria-label="Actions rapides"
    >
      <div className="grid grid-cols-2 gap-2.5 max-w-lg mx-auto">
        <a
          href="tel:+33189000000"
          className="inline-flex items-center justify-center gap-2 px-3 py-2.5 text-sm font-semibold text-[#F8FAFC] bg-[#0C111D] border border-white/[0.1] rounded-lg min-h-[44px] whitespace-nowrap"
        >
          <Phone className="w-4 h-4 text-[#C8A86B] shrink-0" />
          <span>Appeler</span>
        </a>

        <button
          type="button"
          onClick={onDiagnostic}
          className="inline-flex items-center justify-center gap-2 px-3 py-2.5 text-sm font-semibold text-white bg-[#3B82F6] hover:bg-[#2563EB] rounded-lg min-h-[44px] whitespace-nowrap"
        >
          <span>Diagnostic</span>
          <ArrowRight className="w-4 h-4 shrink-0" />
        </button>
      </div>
    </div>
  );
};
