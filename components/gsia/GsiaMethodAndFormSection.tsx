import React, { useState, useEffect } from 'react';
import { Mail, Phone, CheckCircle2, Send } from 'lucide-react';
import type { NeedOption } from './GsiaPolesSection';

export type OrganizationType =
  | 'Mairie / Collectivité territoriale'
  | 'Établissement scolaire / Public'
  | 'PME / Cabinet / Association'
  | 'Partenaire (Demande GME)';

interface GsiaMethodAndFormSectionProps {
  preselectedOrg?: OrganizationType;
  preselectedNeed?: NeedOption;
}

const METHOD_STEPS = [
  {
    step: '01',
    title: 'Audit Gouvernance & Workflows (48h)',
    detail:
      "État des lieux pragmatique de vos messageries, droits d'accès, sauvegardes et tâches répétitives des agents.",
  },
  {
    step: '02',
    title: 'Pilote concret en 15 jours (zéro coupure)',
    detail:
      'Déploiement ciblé sur un premier service ou un premier workflow IA souverain, sans interrompre le travail municipal.',
  },
  {
    step: '03',
    title: 'Formation simple des agents',
    detail:
      'Accompagnement terrain et fiches pratiques en 2 clics pour les secrétaires de mairie et cadres administratifs.',
  },
  {
    step: '04',
    title: 'Maintien en Condition Opérationnelle & Support',
    detail:
      'Surveillance continue, tests de restauration documentés et assistance N2/N3 réactive (distance France & site IDF).',
  },
];

const ORGANIZATION_OPTIONS: OrganizationType[] = [
  'Mairie / Collectivité territoriale',
  'Établissement scolaire / Public',
  'PME / Cabinet / Association',
  'Partenaire (Demande GME)',
];

const NEED_OPTIONS: NeedOption[] = [
  'IA Souveraine & Workflows Mairie',
  'Migration Messagerie / Microsoft 365',
  'Sauvegardes 3-2-1 / Hébergement',
  'Support & Infogérance',
];

export const GsiaMethodAndFormSection: React.FC<GsiaMethodAndFormSectionProps> = ({
  preselectedOrg,
  preselectedNeed,
}) => {
  const [organizationType, setOrganizationType] = useState<OrganizationType>(
    preselectedOrg || 'Mairie / Collectivité territoriale'
  );
  const [priorityNeed, setPriorityNeed] = useState<NeedOption>(
    preselectedNeed || 'IA Souveraine & Workflows Mairie'
  );
  const [agentCount, setAgentCount] = useState<string>('10 à 35 postes / agents');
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
      setFormError('Le format de l’adresse email semble invalide.');
      return;
    }

    if (trimmedPhone && trimmedPhone.replace(/[\s.\-+()]/g, '').length < 8) {
      setFormError('Merci de vérifier votre numéro de téléphone.');
      return;
    }

    setSubmitted(true);
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(`[GSIA Public] Demande de diagnostic — ${organizationType}`);
    const body = encodeURIComponent(
      `Organisation : ${organizationType}\nBesoin prioritaire : ${priorityNeed}\nNombre de postes / agents : ${agentCount}\nTéléphone : ${contactPhone || 'Non précisé'}\nEmail : ${contactEmail || 'Non précisé'}\n\nMessage :\n${message || 'Demande de cadrage initial / devis.'}`
    );
    return `mailto:contact@gsia-public.fr?subject=${subject}&body=${body}`;
  };

  return (
    <section id="diagnostic" className="py-14 sm:py-20 bg-[#F8F9FB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Colonne gauche : Méthode en 4 étapes + Coordonnées directes */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#000091]">
              Méthode d&apos;Intervention
            </p>
            <h2 className="mt-3 font-serif font-bold text-2xl sm:text-3xl text-[#0B192C] leading-snug text-balance">
              Un Déploiement Maîtrisé en 4 Étapes, Sans Rupture de Service.
            </h2>

            <ol className="mt-8 space-y-5">
              {METHOD_STEPS.map((item) => (
                <li
                  key={item.step}
                  className="bg-white border border-[#E2E8F0] rounded-lg p-5 flex items-start gap-4"
                >
                  <span className="font-mono text-sm font-semibold text-[#000091] tabular-nums pt-0.5 shrink-0">
                    {item.step}.
                  </span>
                  <div>
                    <h3 className="font-serif font-bold text-base text-[#0B192C]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            {/* Ligne directe institutionnelle */}
            <div className="mt-8 bg-white border border-[#E2E8F0] rounded-lg p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#B8975A]">
                Contact Direct Direction Technique
              </p>
              <div className="mt-4 space-y-3">
                <a
                  href="mailto:contact@gsia-public.fr"
                  className="flex items-center gap-3 text-base font-semibold text-[#0B192C] hover:text-[#000091] transition-colors py-1"
                >
                  <Mail className="w-4 h-4 text-[#000091] shrink-0" />
                  <span>contact@gsia-public.fr</span>
                </a>
                <a
                  href="tel:+33189000000"
                  className="flex items-center gap-3 text-base font-semibold text-[#0B192C] hover:text-[#000091] transition-colors py-1"
                >
                  <Phone className="w-4 h-4 text-[#000091] shrink-0" />
                  <span className="tabular-nums">01 89 00 00 00</span>
                </a>
              </div>
              <p className="mt-3 text-xs text-slate-500">
                Réponse sous 24h ouvrées · Devis compatible Chorus Pro &amp; bon de commande.
              </p>
            </div>
          </div>

          {/* Colonne droite : Formulaire qualifiant tactile */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-[#E2E8F0] rounded-lg p-6 sm:p-8 lg:p-10">
              <div className="pb-5 border-b border-slate-100">
                <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#B8975A]">
                  Cadrage &amp; Devis Gratuit
                </p>
                <h3 className="mt-2 font-serif font-bold text-xl sm:text-2xl text-[#0B192C]">
                  Demander un Diagnostic Mairie, Collectivité ou Cabinet
                </h3>
                <p className="mt-2 text-sm text-slate-600">
                  Précisez votre contexte en moins d&apos;une minute pour obtenir un premier échange technique ou un devis cadré.
                </p>
              </div>

              {submitted ? (
                <div className="mt-6 p-6 bg-[#F8F9FB] border border-[#000091]/30 rounded-lg">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-[#000091] shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-serif font-bold text-lg text-[#0B192C]">
                        Demande préparée avec succès
                      </h4>
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                        Votre fiche de cadrage (<strong className="text-[#0B192C]">{organizationType}</strong> —{' '}
                        <strong className="text-[#0B192C]">{priorityNeed}</strong>, {agentCount}) est prête.
                      </p>
                      <div className="mt-4 p-4 bg-white border border-[#E2E8F0] rounded text-sm text-slate-700 space-y-1">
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
                          className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#000091] hover:bg-[#000072] rounded-md transition-colors min-h-[48px]"
                        >
                          <Send className="w-4 h-4 shrink-0" />
                          <span>Transmettre via votre messagerie</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => setSubmitted(false)}
                          className="inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-[#0B192C] bg-white border border-slate-300 hover:border-[#0B192C] rounded-md transition-colors min-h-[48px]"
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
                      className="block text-sm font-semibold text-[#0B192C] mb-2"
                    >
                      Type d&apos;organisation
                    </label>
                    <select
                      id="org-type"
                      value={organizationType}
                      onChange={(e) => setOrganizationType(e.target.value as OrganizationType)}
                      className="w-full min-h-[48px] px-3.5 py-2.5 text-base text-[#0B192C] bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#000091] focus:ring-1 focus:ring-[#000091]"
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
                      className="block text-sm font-semibold text-[#0B192C] mb-2"
                    >
                      Besoin prioritaire
                    </label>
                    <select
                      id="priority-need"
                      value={priorityNeed}
                      onChange={(e) => setPriorityNeed(e.target.value as NeedOption)}
                      className="w-full min-h-[48px] px-3.5 py-2.5 text-base text-[#0B192C] bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#000091] focus:ring-1 focus:ring-[#000091]"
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
                      className="block text-sm font-semibold text-[#0B192C] mb-2"
                    >
                      Nombre de postes / agents
                    </label>
                    <select
                      id="agent-count"
                      value={agentCount}
                      onChange={(e) => setAgentCount(e.target.value)}
                      className="w-full min-h-[48px] px-3.5 py-2.5 text-base text-[#0B192C] bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#000091] focus:ring-1 focus:ring-[#000091]"
                    >
                      <option value="1 à 9 postes / agents">1 à 9 postes / agents</option>
                      <option value="10 à 35 postes / agents">10 à 35 postes / agents</option>
                      <option value="36 à 100 postes / agents">36 à 100 postes / agents</option>
                      <option value="Plus de 100 postes / agents">Plus de 100 postes / agents</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-sm font-semibold text-[#0B192C] mb-2"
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
                        className="w-full min-h-[48px] px-3.5 py-2.5 text-base text-[#0B192C] bg-white border border-slate-300 rounded-md placeholder:text-slate-400 focus:outline-none focus:border-[#000091] focus:ring-1 focus:ring-[#000091]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-semibold text-[#0B192C] mb-2"
                      >
                        Email professionnel / mairie
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        inputMode="email"
                        placeholder="dgs@mairie-exemple.fr"
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        className="w-full min-h-[48px] px-3.5 py-2.5 text-base text-[#0B192C] bg-white border border-slate-300 rounded-md placeholder:text-slate-400 focus:outline-none focus:border-[#000091] focus:ring-1 focus:ring-[#000091]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="project-message"
                      className="block text-sm font-semibold text-[#0B192C] mb-2"
                    >
                      Contexte et échéance souhaitée
                    </label>
                    <textarea
                      id="project-message"
                      rows={4}
                      placeholder="Ex. : sortie d'adresses @orange.fr, mise en place d'un assistant IA sur nos arrêtés et délibérations, sécurisation des sauvegardes..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full px-3.5 py-3 text-base text-[#0B192C] bg-white border border-slate-300 rounded-md placeholder:text-slate-400 focus:outline-none focus:border-[#000091] focus:ring-1 focus:ring-[#000091]"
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
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-semibold text-white bg-[#000091] hover:bg-[#000072] rounded-md transition-colors min-h-[52px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#000091]"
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
