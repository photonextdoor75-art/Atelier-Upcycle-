import React, { useState, useEffect } from 'react';
import { Mail, Phone, Send, CheckCircle2 } from 'lucide-react';
import type { SectorOption } from './GsiaSectorsSection';
import { SpotlightCard } from './MotionPrimitives';

interface GsiaContactSectionProps {
  preselectedSector?: SectorOption;
  preselectedContext?: string;
}

const SECTOR_CHOICES: SectorOption[] = [
  'Établissements Publics, OPCO & Santé',
  'Mairies & Collectivités de Proximité',
  'Entreprises & Cabinets Régulés',
  'Partenaire / Demande GME',
];

export const GsiaContactSection: React.FC<GsiaContactSectionProps> = ({
  preselectedSector,
  preselectedContext,
}) => {
  const [sector, setSector] = useState<SectorOption>(
    preselectedSector || 'Établissements Publics, OPCO & Santé'
  );
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [needSummary, setNeedSummary] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedSector) setSector(preselectedSector);
  }, [preselectedSector]);

  useEffect(() => {
    if (preselectedContext) {
      setNeedSummary(`Cadrage souhaité : ${preselectedContext}`);
    }
  }, [preselectedContext]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();

    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Merci de renseigner une adresse email professionnelle valide.');
      return;
    }

    if (trimmedPhone && trimmedPhone.replace(/[\s.\-+()]/g, '').length < 8) {
      setError('Merci de vérifier le format du numéro de téléphone.');
      return;
    }

    if (!needSummary.trim()) {
      setError('Précisez votre besoin en quelques mots.');
      return;
    }

    setSubmitted(true);
  };

  const mailtoHref = () => {
    const subject = encodeURIComponent(`[GSIA Public] Diagnostic — ${sector}`);
    const body = encodeURIComponent(
      `Secteur : ${sector}\nEmail : ${email}\nTéléphone : ${phone || 'Non précisé'}\n\nBesoin :\n${needSummary}`
    );
    return `mailto:contact@gsia-public.fr?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="py-20 sm:py-24 bg-[#06080F]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Colonne gauche : Contact direct sobre */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-medium tracking-[0.12em] uppercase text-[#C8A86B]">
              Contact Direct
            </p>
            <h2 className="mt-2 font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[#F8FAFC] tracking-tight">
              Démarrer un Diagnostic.
            </h2>
            <p className="mt-4 text-base text-[#94A3B8] leading-relaxed">
              Échange direct avec votre pilote technique senior sous 24h ouvrées. Devis compatible Chorus Pro et co-traitance GME.
            </p>

            <div className="mt-8 space-y-3 pt-6 border-t border-white/[0.08]">
              <a
                href="mailto:contact@gsia-public.fr"
                className="flex items-center gap-3 text-base font-medium text-[#F8FAFC] hover:text-[#3B82F6] transition-colors py-1"
              >
                <Mail className="w-4 h-4 text-[#3B82F6] shrink-0" />
                <span>contact@gsia-public.fr</span>
              </a>
              <a
                href="tel:+33189000000"
                className="flex items-center gap-3 text-base font-medium text-[#F8FAFC] hover:text-[#3B82F6] transition-colors py-1"
              >
                <Phone className="w-4 h-4 text-[#C8A86B] shrink-0" />
                <span className="font-mono tabular-nums">01 89 00 00 00</span>
              </a>
            </div>
          </div>

          {/* Colonne droite : Formulaire épuré (choix secteur + 3 champs) */}
          <div className="lg:col-span-7">
            <SpotlightCard className="p-6 sm:p-8">
              {submitted ? (
                <div className="py-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-[#3B82F6] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-display font-bold text-xl text-[#F8FAFC]">
                        Demande prête à être transmise
                      </h3>
                      <p className="mt-2 text-sm text-[#94A3B8] leading-relaxed">
                        Votre demande pour <span className="text-[#F8FAFC] font-medium">{sector}</span> est préparée. Cliquez ci-dessous pour ouvrir votre messagerie vers{' '}
                        <span className="text-[#C8A86B]">contact@gsia-public.fr</span>.
                      </p>
                      <div className="mt-6 flex flex-col sm:flex-row gap-3">
                        <a
                          href={mailtoHref()}
                          className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#3B82F6] hover:bg-[#2563EB] rounded-lg transition-colors min-h-[48px]"
                        >
                          <Send className="w-4 h-4 shrink-0" />
                          <span>Envoyer via ma messagerie</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => setSubmitted(false)}
                          className="inline-flex items-center justify-center px-5 py-3 text-sm font-medium text-[#94A3B8] hover:text-[#F8FAFC] border border-white/[0.1] rounded-lg transition-colors min-h-[48px]"
                        >
                          Modifier
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <div>
                    <label htmlFor="sector-select" className="block text-xs font-medium uppercase tracking-wider text-[#94A3B8] mb-2">
                      Secteur
                    </label>
                    <select
                      id="sector-select"
                      value={sector}
                      onChange={(e) => setSector(e.target.value as SectorOption)}
                      className="w-full min-h-[48px] px-3.5 py-2.5 text-base text-[#F8FAFC] bg-[#06080F] border border-white/[0.1] rounded-lg focus:outline-none focus:border-[#3B82F6]"
                    >
                      {SECTOR_CHOICES.map((opt) => (
                        <option key={opt} value={opt} className="bg-[#0C111D] text-[#F8FAFC]">
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-medium uppercase tracking-wider text-[#94A3B8] mb-2">
                        Email professionnel
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        inputMode="email"
                        placeholder="direction@organisation.fr"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full min-h-[48px] px-3.5 py-2.5 text-base text-[#F8FAFC] bg-[#06080F] border border-white/[0.1] rounded-lg placeholder:text-slate-600 focus:outline-none focus:border-[#3B82F6]"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-phone" className="block text-xs font-medium uppercase tracking-wider text-[#94A3B8] mb-2">
                        Téléphone (optionnel)
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        inputMode="tel"
                        placeholder="01 23 45 67 89"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full min-h-[48px] px-3.5 py-2.5 text-base text-[#F8FAFC] bg-[#06080F] border border-white/[0.1] rounded-lg placeholder:text-slate-600 focus:outline-none focus:border-[#3B82F6]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="need-summary" className="block text-xs font-medium uppercase tracking-wider text-[#94A3B8] mb-2">
                      Votre besoin en 2 lignes
                    </label>
                    <textarea
                      id="need-summary"
                      rows={3}
                      placeholder="Ex. : assistant IA souverain sur nos documents internes, migration M365, sauvegardes 3-2-1..."
                      value={needSummary}
                      onChange={(e) => setNeedSummary(e.target.value)}
                      className="w-full px-3.5 py-3 text-base text-[#F8FAFC] bg-[#06080F] border border-white/[0.1] rounded-lg placeholder:text-slate-600 focus:outline-none focus:border-[#3B82F6]"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-sm font-medium text-red-400">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-semibold text-white bg-[#3B82F6] hover:bg-[#2563EB] rounded-lg transition-colors min-h-[50px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
                  >
                    <span>Demander un diagnostic</span>
                    <Send className="w-4 h-4 shrink-0" />
                  </button>
                </form>
              )}
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
};
