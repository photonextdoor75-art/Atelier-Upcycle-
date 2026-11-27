import React, { useState, useEffect } from 'react';
import { Mail, Phone, CheckCircle2, Send } from 'lucide-react';
import type { NeedOption } from './GsiaModelAndPolesSection';
import type { OrganizationType } from './GsiaSectorsSection';
import { MaskReveal } from './MotionPrimitives';

interface GsiaMethodAndFormSectionProps {
  preselectedOrg?: OrganizationType;
  preselectedNeed?: NeedOption;
}

const METHOD_STEPS = [
  {
    step: '01',
    title: 'Audit Gouvernance & Workflows (48h)',
    detail:
      "Cartographie pragmatique de vos droits Microsoft 365 / Entra ID, messageries, sauvegardes et tâches répétitives.",
  },
  {
    step: '02',
    title: 'Pilote concret en 15 jours (zéro coupure)',
    detail:
      'Déploiement ciblé sur un premier service ou un premier workflow IA souverain, sans interrompre votre activité.',
  },
  {
    step: '03',
    title: 'Prise en main simple par les équipes',
    detail:
      'Accompagnement terrain et fiches pratiques en 2 clics pour les agents publics, cadres et collaborateurs.',
  },
  {
    step: '04',
    title: 'Maintien en Condition Opérationnelle & Support',
    detail:
      'Surveillance continue, tests PRA documentés et assistance N2/N3 réactive (distance France & site IDF).',
  },
];

const ORGANIZATION_OPTIONS: OrganizationType[] = [
  'Établissement public / OPCO / Santé / Éducation',
  'Mairie / Collectivité territoriale / Syndicat',
  'Entreprise / Cabinet / Acteur régulé',
  'Partenaire (Demande GME)',
];

const NEED_OPTIONS: NeedOption[] = [
  'IA Souveraine & Workflows Métiers',
  'Migration Messagerie / Microsoft 365 & Azure',
  'Sauvegardes 3-2-1 / Hébergement & PRA',
  'Support N2/N3 & Infogérance',
];

export const GsiaMethodAndFormSection: React.FC<GsiaMethodAndFormSectionProps> = ({
  preselectedOrg,
  preselectedNeed,
}) => {
  const [organizationType, setOrganizationType] = useState<OrganizationType>(
    preselectedOrg || 'Établissement public / OPCO / Santé / Éducation'
  );
  const [priorityNeed, setPriorityNeed] = useState<NeedOption>(
    preselectedNeed || 'IA Souveraine & Workflows Métiers'
  );
  const [agentCount, setAgentCount] = useState<string>('10 à 50 postes / agents');
  const [contactPhone, setContactPhone] = useState<string>('');
  const [contactEmail, setContactEmail] = useState<string>('');
  const [message, setMessage] = useState<string>('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<boolean>(false);

  useEffect(() => {
    if (preselectedOrg) setOrganizationType(preselectedOrg);
  }, [preselectedOrg]);

  useEffect(() => {
    if (preselectedNeed) setPriorityNeed(preselectedNeed);
  }, [preselectedNeed]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const trimmedEmail = contactEmail.trim();
    const trimmedPhone = contactPhone.trim();

    if (!trimmedEmail && !trimmedPhone) {
      setFormError('Merci de renseigner un email ou un numéro de téléphone pour être recontacté.');
      return;
    }

    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError("Le format de l'adresse email semble invalide.");
      return;
    }

    if (trimmedPhone && trimmedPhone.replace(/[\s.\-+()]/g, '').length < 8) {
      setFormError('Merci de vérifier votre numéro de téléphone.');
      return;
    }

    setSubmitted(true);
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(`[GSIA Public] Diagnostic — ${organizationType}`);
    const body = encodeURIComponent(
      `Organisation : ${organizationType}\nBesoin prioritaire : ${priorityNeed}\nEffectif : ${agentCount}\nTéléphone : ${contactPhone || 'Non précisé'}\nEmail : ${contactEmail || 'Non précisé'}\n\nContexte :\n${message || 'Demande de cadrage initial / devis.'}`
    );
    return `mailto:contact@gsia-public.fr?subject=${subject}&body=${body}`;
  };

  return (
    <section id="diagnostic" className="py-16 sm:py-24 bg-[#FAFBFC] text-[#060913]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Colonne gauche : Méthode + Contact direct */}
          <div className="lg:col-span-5">
            <MaskReveal>
              <p className="font-mono text-xs font-semibold tracking-[0.12em] uppercase text-[#2563EB]">
                Méthode d&apos;Intervention
              </p>
            </MaskReveal>
            <MaskReveal delayMs={60}>
              <h2 className="mt-3 font-display font-bold text-2xl sm:text-3xl text-[#060913] leading-[1.15] tracking-tight text-balance">
                Un Déploiement Maîtrisé en 4 Étapes, Sans Rupture de Service.
              </h2>
            </MaskReveal>

            <ol className="mt-8 space-y-4">
              {METHOD_STEPS.map((item) => (
                <li
                  key={item.step}
                  className="bg-white border border-slate-200 rounded-lg p-5 flex items-start gap-4"
                >
                  <span className="font-mono text-sm font-semibold text-[#2563EB] tabular-nums pt-0.5 shrink-0">
                    {item.step}.
                  </span>
                  <div>
                    <h3 className="font-display font-bold text-base text-[#060913]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            {/* Ligne directe */}
            <div className="mt-8 bg-[#060913] text-white rounded-lg p-6 border border-white/10">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#C8A86B]">
                Contact Direct Pilotage Senior
              </p>
              <div className="mt-4 space-y-3">
                <a
                  href="mailto:contact@gsia-public.fr"
                  className="flex items-center gap-3 text-base font-semibold text-white hover:text-[#3B82F6] transition-colors py-1"
                >
                  <Mail className="w-4 h-4 text-[#3B82F6] shrink-0" />
                  <span>contact@gsia-public.fr</span>
                </a>
                <a
                  href="tel:+33189000000"
                  className="flex items-center gap-3 text-base font-semibold text-white hover:text-[#3B82F6] transition-colors py-1"
                >
                  <Phone className="w-4 h-4 text-[#3B82F6] shrink-0" />
                  <span className="tabular-nums">01 89 00 00 00</span>
                </a>
              </div>
              <p className="mt-3 text-xs text-slate-400">
                Réponse sous 24h ouvrées · Devis compatible Chorus Pro, bon de commande et GME.
              </p>
            </div>
          </div>

          {/* Colonne droite : Formulaire qualifiant tactile */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 lg:p-10">
              <div className="pb-5 border-b border-slate-100">
                <p className="font-mono text-xs font-semibold tracking-[0.12em] uppercase text-[#C8A86B]">
                  Cadrage &amp; Devis Rapide
                </p>
                <h3 className="mt-2 font-display font-bold text-xl sm:text-2xl text-[#060913]">
                  Lancer un Diagnostic IA Souveraine ou Infrastructure SI
                </h3>
                <p className="mt-2 text-sm text-slate-600">
                  Qualifiez votre besoin en moins d&apos;une minute pour échanger directement avec votre interlocuteur technique senior.
                </p>
              </div>

              {submitted ? (
                <div className="mt-6 p-6 bg-[#FAFBFC] border border-[#2563EB]/30 rounded-lg">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-[#2563EB] shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-display font-bold text-lg text-[#060913]">
                        Demande préparée avec succès
                      </h4>
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                        Votre fiche de cadrage (<strong className="text-[#060913]">{organizationType}</strong> —{' '}
                        <strong className="text-[#060913]">{priorityNeed}</strong>, {agentCount}) est prête.
                      </p>
                      <div className="mt-4 p-4 bg-white border border-slate-200 rounded text-sm text-slate-700 space-y-1">
                        <p>
                          <span className="font-medium text-slate-500">Organisation :</span> {organizationType}
                        </p>
                        <p>
                          <span className="font-medium text-slate-500">Besoin :</span> {priorityNeed}
                        </p>
                        <p>
                          <span className="font-medium text-slate-500">Effectif :</span> {agentCount}
                        </p>
                        {contactEmail && (
                          <p>
                            <span className="font-medium text-slate-500">Email :</span> {contactEmail}
                          </p>
                        )}
                        {contactPhone && (
                          <p>
                            <span className="font-medium text-slate-500">Téléphone :</span> {contactPhone}
                          </p>
                        )}
                      </div>

                      <div className="mt-5 flex flex-col sm:flex-row gap-3">
                        <a
                          href={buildMailtoHref()}
                          className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-md transition-colors min-h-[48px]"
                        >
                          <Send className="w-4 h-4 shrink-0" />
                          <span>Transmettre via votre messagerie</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => setSubmitted(false)}
                          className="inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-[#060913] bg-white border border-slate-300 hover:border-[#060913] rounded-md transition-colors min-h-[48px]"
                        >
                          Modifier la demande
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
                  <div>
                    <label
                      htmlFor="org-type"
                      className="block text-sm font-semibold text-[#060913] mb-2"
                    >
                      Type d&apos;organisation
                    </label>
                    <select
                      id="org-type"
                      value={organizationType}
                      onChange={(e) => setOrganizationType(e.target.value as OrganizationType)}
                      className="w-full min-h-[48px] px-3.5 py-2.5 text-base text-[#060913] bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
                    >
                      {ORGANIZATION_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="priority-need"
                      className="block text-sm font-semibold text-[#060913] mb-2"
                    >
                      Besoin prioritaire
                    </label>
                    <select
                      id="priority-need"
                      value={priorityNeed}
                      onChange={(e) => setPriorityNeed(e.target.value as NeedOption)}
                      className="w-full min-h-[48px] px-3.5 py-2.5 text-base text-[#060913] bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
                    >
                      {NEED_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="agent-count"
                      className="block text-sm font-semibold text-[#060913] mb-2"
                    >
                      Nombre de postes / agents
                    </label>
                    <select
                      id="agent-count"
                      value={agentCount}
                      onChange={(e) => setAgentCount(e.target.value)}
                      className="w-full min-h-[48px] px-3.5 py-2.5 text-base text-[#060913] bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
                    >
                      <option value="1 à 9 postes / agents">1 à 9 postes / agents</option>
                      <option value="10 à 50 postes / agents">10 à 50 postes / agents</option>
                      <option value="51 à 200 postes / agents">51 à 200 postes / agents</option>
                      <option value="Plus de 200 postes / agents">Plus de 200 postes / agents</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-sm font-semibold text-[#060913] mb-2"
                      >
                        Téléphone
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        inputMode="tel"
                        placeholder="01 23 45 67 89"
                        value={contactPhone}
                        onChange={(e) => setContactPhone(e.target.value)}
                        className="w-full min-h-[48px] px-3.5 py-2.5 text-base text-[#060913] bg-white border border-slate-300 rounded-md placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-semibold text-[#060913] mb-2"
                      >
                        Email professionnel / institutionnel
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        inputMode="email"
                        placeholder="direction@organisation.fr"
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        className="w-full min-h-[48px] px-3.5 py-2.5 text-base text-[#060913] bg-white border border-slate-300 rounded-md placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="project-message"
                      className="block text-sm font-semibold text-[#060913] mb-2"
                    >
                      Contexte et objectifs
                    </label>
                    <textarea
                      id="project-message"
                      rows={4}
                      placeholder="Ex. : déploiement d'un assistant RAG souverain sur corpus interne, sécurisation Entra ID / Microsoft 365, reprise de sauvegardes 3-2-1, sortie d'adresses @orange.fr..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full px-3.5 py-3 text-base text-[#060913] bg-white border border-slate-300 rounded-md placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
                    />
                  </div>

                  {formError && (
                    <div
                      role="alert"
                      className="p-3.5 bg-red-50 border border-red-200 rounded-md text-sm font-medium text-red-800"
                    >
                      {formError}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-md transition-colors min-h-[52px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                  >
                    <span>Demander mon diagnostic / devis</span>
                    <Send className="w-4 h-4 shrink-0" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
