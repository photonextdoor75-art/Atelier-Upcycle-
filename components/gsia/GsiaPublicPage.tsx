import React, { useState, useCallback } from 'react';
import { GsiaHeader } from './GsiaHeader';
import { GsiaHero } from './GsiaHero';
import { GsiaWhySection } from './GsiaWhySection';
import { GsiaPolesSection, NeedOption } from './GsiaPolesSection';
import { GsiaUseCasesSection } from './GsiaUseCasesSection';
import { GsiaProcurementSection } from './GsiaProcurementSection';
import { GsiaMethodAndFormSection, OrganizationType } from './GsiaMethodAndFormSection';
import { GsiaFooter } from './GsiaFooter';
import { MobileStickyBar } from './MobileStickyBar';

export const GsiaPublicPage: React.FC = () => {
  const [preselectedOrg, setPreselectedOrg] = useState<OrganizationType | undefined>(undefined);
  const [preselectedNeed, setPreselectedNeed] = useState<NeedOption | undefined>(undefined);

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectNeedAndScroll = useCallback(
    (need: NeedOption) => {
      setPreselectedNeed(need);
      scrollToSection('diagnostic');
    },
    [scrollToSection]
  );

  const handlePrepareQuote = useCallback(() => {
    setPreselectedOrg('Mairie / Collectivité territoriale');
    setPreselectedNeed('IA Souveraine & Workflows Mairie');
    scrollToSection('diagnostic');
  }, [scrollToSection]);

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#F8F9FB] text-[#0B192C] font-sans">
      <GsiaHeader onNavigateSection={scrollToSection} />
      <main>
        <GsiaHero onNavigateSection={scrollToSection} />
        <GsiaWhySection />
        <GsiaPolesSection onSelectNeedAndScroll={handleSelectNeedAndScroll} />
        <GsiaUseCasesSection />
        <GsiaProcurementSection onPrepareQuote={handlePrepareQuote} />
        <GsiaMethodAndFormSection
          preselectedOrg={preselectedOrg}
          preselectedNeed={preselectedNeed}
        />
      </main>
      <GsiaFooter onNavigateSection={scrollToSection} />
      <MobileStickyBar onRequestAudit={handlePrepareQuote} />
    </div>
  );
};
