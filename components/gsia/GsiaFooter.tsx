import React from 'react';

export const GsiaFooter: React.FC = () => {
  return (
    <footer className="bg-[#06080F] border-t border-white/[0.08] pt-8 pb-24 md:pb-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-xs text-[#94A3B8] leading-relaxed space-y-1.5">
        <p className="text-[#F8FAFC]/90 font-medium">
          GSIA Public — Gouvernance, Systèmes &amp; IA Souveraine <span className="text-[#C8A86B] mx-1">•</span> Direction technique (18 ans d&apos;expérience) <span className="text-[#C8A86B] mx-1">•</span> Structure Entrepreneur Individuel
        </p>
        <p>
          TVA non applicable, art. 293 B du CGI <span className="text-[#C8A86B] mx-1">•</span> Collaboration transparente et GME avec notre réseau d&apos;experts indépendants.
        </p>
      </div>
    </footer>
  );
};
