import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ArrowLeft,
  Menu,
  X,
  Eye,
  Layers,
  CheckCircle2,
  Phone,
  Mail,
  Send,
  UserCheck,
  Network,
  ShieldCheck,
} from 'lucide-react';
import { FrenchFlagMicroBadge, GsiaMonogram } from './GsiaBrandMarks';
import { IsometricWorldsCanvas, IsometricWorldId } from './IsometricWorldsCanvas';
import { ScrollProgressBar, AnimatedCounter, SpotlightCard } from './MotionPrimitives';

interface IsometricGsiaPageProps {
  onBackToMain: () => void;
}

interface WorldDefinition {
  id: IsometricWorldId;
  code: string;
  shortTitle: string;
  fullTitle: string;
  whatYouSee: string;
  whatWeDeploy: string;
  concreteBenefit: string;
}

const WORLDS: WorldDefinition[] = [
  {
    id: 0,
    code: '01',
    shortTitle: 'IA Souveraine & Gouvernance',
    fullTitle: '01. IA Souveraine & Gouvernance',
    whatYouSee:
      'Vos dossiers quittent le bâtiment public sur un circuit fermé, traversent le cœur IA souverain et reviennent transformés en fiches validées — aucune donnée ne sort de l’îlot.',
    whatWeDeploy:
      'Assistants documentaires RAG privés sur vos arrêtés, délibérations et procédures, hébergés en France/UE (compatibles Mistral & API Albert), conformes AI Act & RGPD.',
    concreteBenefit:
      'Réponses sourcées en 3 secondes pour vos agents, zéro Shadow AI sur des outils américains et zéro ré-entraînement externe.',
  },
  {
    id: 1,
    code: '02',
    shortTitle: 'Workflows Simplifiés',
    fullTitle: '02. Workflows Simplifiés',
    whatYouSee:
      'Des blocs désordonnés avancent sur le rail, passent sous le faisceau du portique doré et ressortent parfaitement triés vers 3 terminaux dédiés.',
    whatWeDeploy:
      'Automatisation en 2 clics du tri des demandes entrantes, synthèses de conseils municipaux ou réunions et extraction automatique de pièces.',
    concreteBenefit:
      'Des heures économisées chaque semaine pour les secrétaires de mairie et équipes administratives non techniques.',
  },
  {
    id: 2,
    code: '03',
    shortTitle: 'Migration Cloud & M365',
    fullTitle: '03. Migration Cloud & M365',
    whatYouSee:
      'Les capsules de messagerie quittent l’ancien serveur local, franchissent le portail de sécurité doré Entra ID et rejoignent le campus Cloud sans interruption.',
    whatWeDeploy:
      'Cloisonnement strict des droits Entra ID / SharePoint (« AI-Ready »), sécurisation MFA/DMARC et migration sans coupure vers Microsoft 365, La Suite territoriale ou Zimbra.',
    concreteBenefit:
      'Sortie définitive des adresses vulnérables (@orange / @gmail), zéro perte de messages et droits d’accès prêts pour l’IA.',
  },
  {
    id: 3,
    code: '04',
    shortTitle: 'Data Center, Backups & Support IDF',
    fullTitle: '04. Data Center, Backups & Support IDF',
    whatYouSee:
      'Des impulsions émeraude alimentent en continu le coffre-fort immuable pendant que la navette d’intervention terrain boucle entre le Data Center et vos bureaux.',
    whatWeDeploy:
      'Sauvegardes externalisées immuables 3-2-1 anti-ransomware (M365, NAS, serveurs), PRA testé, support N2/N3 assisté par IA et interventions physiques en Île-de-France.',
    concreteBenefit:
      'Continuité d’activité garantie face aux cyberattaques et réactivité terrain immédiate en Île-de-France.',
  },
];

const HERO_METRICS = [
  { target: 18, suffix: '+', label: "ans d'expérience" },
  { target: 60, suffix: ' k€', label: 'HT Gré à gré' },
  { target: 100, suffix: ' k€', label: 'HT Achats Innovants' },
  { target: 100, suffix: ' %', label: 'Hébergé France/UE' },
];

const MODEL_CARDS = [
  {
    icon: UserCheck,
    title: '1. Un Pilote Senior Unique (18 ans)',
    description:
      'Un interlocuteur technique unique du diagnostic initial au maintien opérationnel, sans commercial intermédiaire.',
  },
  {
    icon: Network,
    title: "2. Une Cellule d'Experts Mobilisable (Direct ou GME)",
    description:
      'Réseau agile de spécialistes activés à la demande selon vos enjeux, en direct ou en Groupement Momentané d’Entreprises.',
  },
  {
    icon: ShieldCheck,
    title: '3. Zéro Fuite US (AI Act & RGPD 2026)',
    description:
      'Infrastructure souveraine hébergée en France/UE et workflows pensés pour des agents non techniques.',
  },
];

type SectorKey = 'ep' | 'mairies' | 'entreprises';

const SECTOR_TABS: Array<{
  key: SectorKey;
  label: string;
  description: string;
  highlights: string[];
}> = [
  {
    key: 'ep',
    label: 'Établissements Publics, OPCO & Santé',
    description:
      'Infogérance SI, reprise de sauvegardes PRA, gouvernance Microsoft 365 / Entra ID, assistants IA souverains sur procédures internes et renfort N2/N3 d’équipes IT sollicitées.',
    highlights: ['Renfort N2/N3 réactif', 'RAG privé sur procédures internes', 'Reprise PRA & Entra ID'],
  },
  {
    key: 'mairies',
    label: 'Mairies & Collectivités de proximité',
    description:
      'Accompagnement rassurant et sans jargon : sortie des adresses @orange/@gmail vers La Suite territoriale ou M365, assistant IA privé sur arrêtés municipaux et synthèses de conseils.',
    highlights: ['Zéro jargon technique', 'Arrêtés retrouvés en 3 secondes', 'Gré à gré < 60 k€ HT'],
  },
  {
    key: 'entreprises',
    label: 'Entreprises & Cabinets régulés',
    description:
      'Suppression du Shadow AI sur des outils grand public, cloisonnement strict Microsoft 365, automatisation administrative, sauvegardes immuables et interventions terrain sous 24h en IDF.',
    highlights: ['Éradication du Shadow AI', 'Cloisonnement confidentiel M365', 'Intervention IDF sous 24h'],
  },
];

const EASE = [0.16, 1, 0.3, 1] as const;

export const IsometricGsiaPage: React.FC<IsometricGsiaPageProps> = ({ onBackToMain }) => {
  const [activeWorld, setActiveWorld] = useState<IsometricWorldId>(0);
  const [activeSector, setActiveSector] = useState<SectorKey>('ep');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Contact form state
  const [formSector, setFormSector] = useState('Établissements Publics, OPCO & Santé');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const scrollTo = useCallback((id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const currentWorldData = WORLDS[activeWorld];
  const currentSectorData = SECTOR_TABS.find((s) => s.key === activeSector) || SECTOR_TABS[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError('Merci de renseigner une adresse email professionnelle valide.');
      return;
    }
    if (phone.trim() && phone.trim().replace(/[\s.\-+()]/g, '').length < 8) {
      setFormError('Merci de vérifier le format du numéro de téléphone.');
      return;
    }
    if (!message.trim()) {
      setFormError('Précisez brièvement votre besoin.');
      return;
    }
    setSubmitted(true);
  };

  const mailtoHref = () => {
    const subject = encodeURIComponent(`[GSIA Public] Diagnostic — ${formSector}`);
    const body = encodeURIComponent(
      `Organisation : ${formSector}\nEmail : ${email}\nTéléphone : ${phone || 'Non précisé'}\n\nBesoin :\n${message}`
    );
    return `mailto:contact@gsia-public.fr?subject=${subject}&body=${body}`;
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#080C16] text-[#F8FAFC] font-sans">
      <ScrollProgressBar />

      {/* Header minimaliste */}
      <header className="sticky top-0 z-40 bg-[#080C16]/85 backdrop-blur-md border-b border-white/[0.08]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0 shrink-0">
            <a
              href="#iso-top"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center gap-2.5 shrink-0"
            >
              <GsiaMonogram />
              <span className="font-display font-bold text-sm sm:text-base tracking-[0.04em] text-[#F8FAFC] whitespace-nowrap">
                GSIA PUBLIC
              </span>
            </a>
            <span className="hidden sm:inline-flex items-center gap-1.5 pl-2.5 border-l border-white/10 whitespace-nowrap shrink-0">
              <FrenchFlagMicroBadge />
              <span className="text-xs text-[#94A3B8]">
                France <span className="hidden lg:inline">• 18 ans d&apos;expérience</span>
              </span>
            </span>
          </div>

          {/* 3 liens max */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#94A3B8]" aria-label="Navigation">
            <button
              type="button"
              onClick={() => scrollTo('iso-mondes')}
              className="hover:text-[#F8FAFC] transition-colors whitespace-nowrap shrink-0"
            >
              4 Mondes
            </button>
            <button
              type="button"
              onClick={() => scrollTo('iso-modele')}
              className="hover:text-[#F8FAFC] transition-colors whitespace-nowrap shrink-0"
            >
              Modèle &amp; Secteurs
            </button>
            <button
              type="button"
              onClick={() => scrollTo('iso-contact')}
              className="hover:text-[#F8FAFC] transition-colors whitespace-nowrap shrink-0"
            >
              Contact
            </button>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onBackToMain}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#94A3B8] hover:text-[#F8FAFC] border border-white/[0.08] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[38px]"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Site principal</span>
            </button>

            <button
              type="button"
              onClick={() => scrollTo('iso-contact')}
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#3B82F6] hover:bg-[#2563EB] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[38px]"
            >
              Diagnostic
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((p) => !p)}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-white/[0.08] text-[#F8FAFC]"
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-[#080C16] border-t border-white/[0.08] px-4 py-3 space-y-1">
            <button
              type="button"
              onClick={() => scrollTo('iso-mondes')}
              className="w-full text-left px-3 py-2.5 text-base text-[#94A3B8] hover:text-[#F8FAFC] rounded-lg"
            >
              4 Mondes
            </button>
            <button
              type="button"
              onClick={() => scrollTo('iso-modele')}
              className="w-full text-left px-3 py-2.5 text-base text-[#94A3B8] hover:text-[#F8FAFC] rounded-lg"
            >
              Modèle &amp; Secteurs
            </button>
            <button
              type="button"
              onClick={() => scrollTo('iso-contact')}
              className="w-full text-left px-3 py-2.5 text-base text-[#94A3B8] hover:text-[#F8FAFC] rounded-lg"
            >
              Contact
            </button>
          </div>
        )}
      </header>

      <main>
        {/* SECTION 1 — HERO + DÉMONSTRATEUR ISOMÉTRIQUE IMMÉDIAT */}
        <section
          id="iso-top"
          className="relative bg-gradient-to-b from-[#080C16] via-[#0A1020] to-[#080C16] border-b border-white/[0.08] pt-8 pb-10 sm:pt-12 sm:pb-12"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
              {/* Gauche : message court */}
              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0F1524] border border-white/[0.08] mb-5">
                  <FrenchFlagMicroBadge />
                  <span className="font-mono text-[11px] tracking-[0.08em] text-[#C8A86B]">
                    DIORAMA ARCHITECTURAL 3D • FRANCE
                  </span>
                </div>

                <div className="overflow-hidden">
                  <motion.h1
                    initial={{ y: '100%', opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.65, ease: EASE }}
                    className="font-display font-bold text-[2rem] sm:text-[2.75rem] lg:text-[3.15rem] leading-[1.08] tracking-tight text-[#F8FAFC] text-balance"
                  >
                    L&apos;Ingénierie Publique &amp; PME, Rendue Visible et Souveraine.
                  </motion.h1>
                </div>

                <p className="mt-5 text-base sm:text-lg text-[#94A3B8] leading-relaxed">
                  IA souveraine, workflows automatisés, Cloud Microsoft 365 et sauvegardes 3-2-1 — pilotés par un directeur technique (18 ans d&apos;expérience) et son collectif d&apos;experts.
                </p>

                <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <button
                    type="button"
                    onClick={() => scrollTo('iso-mondes')}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#3B82F6] hover:bg-[#2563EB] rounded-lg transition-colors min-h-[48px] whitespace-nowrap"
                  >
                    <span>Explorer nos 4 mondes</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollTo('iso-contact')}
                    className="inline-flex items-center justify-center px-6 py-3.5 text-sm sm:text-base font-semibold text-[#F8FAFC] bg-[#0F1524] hover:bg-[#162038] border border-white/[0.1] rounded-lg transition-colors min-h-[48px] whitespace-nowrap"
                  >
                    Demander un diagnostic
                  </button>
                </div>
              </div>

              {/* Droite : Monde Isométrique interactif en direct */}
              <div className="lg:col-span-6">
                <div className="relative h-[300px] sm:h-[360px] lg:h-[420px] rounded-2xl bg-[#0F1524]/70 border border-white/[0.08] overflow-hidden">
                  <IsometricWorldsCanvas activeWorld={activeWorld} />

                  {/* Barre discrète de sélection rapide + légende */}
                  <div className="absolute bottom-3 inset-x-3 flex items-center justify-between gap-2 pointer-events-none">
                    <span className="px-2.5 py-1 rounded-md bg-[#080C16]/85 border border-white/[0.08] font-mono text-[11px] text-[#C8A86B]">
                      Monde {currentWorldData.code} · Glisser pour pivoter
                    </span>
                    <div className="flex items-center gap-1 pointer-events-auto bg-[#080C16]/85 border border-white/[0.08] rounded-md p-1">
                      {WORLDS.map((w) => (
                        <button
                          key={w.id}
                          type="button"
                          onClick={() => setActiveWorld(w.id)}
                          className={`px-2 py-1 rounded font-mono text-[11px] font-semibold transition-colors ${
                            activeWorld === w.id
                              ? 'bg-[#3B82F6] text-white'
                              : 'text-[#94A3B8] hover:text-white'
                          }`}
                          aria-label={`Afficher monde ${w.code}`}
                        >
                          {w.code}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 1 seule barre de 4 repères en bas du Hero */}
            <div className="mt-8 sm:mt-10 grid grid-cols-2 lg:grid-cols-4 bg-[#0F1524]/90 backdrop-blur-md border border-white/[0.08] rounded-xl divide-y lg:divide-y-0 divide-x divide-white/[0.08]">
              {HERO_METRICS.map((m) => (
                <div key={m.label} className="px-5 py-4">
                  <div className="font-mono text-xl sm:text-2xl font-semibold text-[#F8FAFC]">
                    <AnimatedCounter target={m.target} suffix={m.suffix} />
                  </div>
                  <p className="mt-1 text-xs sm:text-sm text-[#94A3B8]">{m.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 2 — EXPLORATEUR DES 4 MONDES (LIEN DIRECT 3D ↔ OFFRE COMMERCIALE) */}
        <section id="iso-mondes" className="py-16 sm:py-24 bg-[#080C16] border-b border-white/[0.08]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-10">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#3B82F6]">
                Explorateur Interactif
              </p>
              <h2 className="mt-2 font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[#F8FAFC] tracking-tight">
                4 Mondes Isométriques pour Visualiser Notre Ingénierie.
              </h2>
            </div>

            {/* 4 grands sélecteurs numérotés */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
              {WORLDS.map((w) => {
                const isActive = activeWorld === w.id;
                return (
                  <button
                    key={w.id}
                    type="button"
                    onClick={() => setActiveWorld(w.id)}
                    className={`text-left px-4 py-3.5 rounded-xl border transition-all min-h-[60px] ${
                      isActive
                        ? 'bg-[#0F1524] border-[#3B82F6]/60 text-[#F8FAFC]'
                        : 'bg-[#0F1524]/40 border-white/[0.08] text-[#94A3B8] hover:border-white/20 hover:text-[#F8FAFC]'
                    }`}
                  >
                    <span
                      className={`block font-mono text-xs font-semibold ${
                        isActive ? 'text-[#C8A86B]' : 'text-slate-500'
                      }`}
                    >
                      {w.code}
                    </span>
                    <span className="block mt-0.5 font-display font-semibold text-sm">
                      {w.shortTitle}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Scène 3D synchronisée + panneau descriptif 3 points */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-6 h-[290px] sm:h-[360px] lg:h-auto lg:min-h-[380px] rounded-xl bg-[#0F1524]/80 border border-white/[0.08] overflow-hidden relative">
                <IsometricWorldsCanvas activeWorld={activeWorld} />
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#080C16]/85 border border-white/[0.08] font-mono text-[11px] text-[#10B981]">
                  {currentWorldData.fullTitle}
                </div>
              </div>

              <div className="lg:col-span-6 flex">
                <SpotlightCard className="w-full bg-[#0F1524]/95 border border-white/[0.08] rounded-xl p-6 sm:p-8 flex flex-col justify-between">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentWorldData.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25, ease: EASE }}
                      className="space-y-5"
                    >
                      <h3 className="font-display font-bold text-xl sm:text-2xl text-[#F8FAFC] pb-4 border-b border-white/[0.08]">
                        {currentWorldData.fullTitle}
                      </h3>

                      <div className="space-y-4">
                        <div className="flex items-start gap-3">
                          <Eye className="w-5 h-5 text-[#C8A86B] mt-0.5 shrink-0" strokeWidth={1.6} />
                          <div>
                            <p className="font-mono text-xs uppercase tracking-wider text-[#C8A86B]">
                              Ce que vous voyez
                            </p>
                            <p className="mt-1 text-sm text-[#94A3B8] leading-relaxed">
                              {currentWorldData.whatYouSee}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <Layers className="w-5 h-5 text-[#3B82F6] mt-0.5 shrink-0" strokeWidth={1.6} />
                          <div>
                            <p className="font-mono text-xs uppercase tracking-wider text-[#3B82F6]">
                              Ce qu&apos;on déploie
                            </p>
                            <p className="mt-1 text-sm text-[#94A3B8] leading-relaxed">
                              {currentWorldData.whatWeDeploy}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <CheckCircle2 className="w-5 h-5 text-[#10B981] mt-0.5 shrink-0" strokeWidth={1.6} />
                          <div>
                            <p className="font-mono text-xs uppercase tracking-wider text-[#10B981]">
                              Le bénéfice concret
                            </p>
                            <p className="mt-1 text-sm text-[#F8FAFC] leading-relaxed">
                              {currentWorldData.concreteBenefit}
                            </p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </SpotlightCard>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3 — NOTRE MODÈLE & SECTEURS + COMMANDE PUBLIQUE */}
        <section id="iso-modele" className="py-16 sm:py-24 bg-[#080C16] border-b border-white/[0.08]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            {/* 3 cartes modèle sans dilution */}
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#C8A86B]">
                Modèle &amp; Engagements
              </p>
              <h2 className="mt-2 font-display font-bold text-2xl sm:text-3xl text-[#F8FAFC] tracking-tight mb-8">
                Un Modèle Direct, Sans Dilution ni Surcoût.
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {MODEL_CARDS.map((card) => {
                  const Icon = card.icon;
                  return (
                    <SpotlightCard
                      key={card.title}
                      className="bg-[#0F1524]/90 border border-white/[0.08] rounded-xl p-6"
                    >
                      <div className="w-10 h-10 rounded-lg bg-[#080C16] border border-white/[0.08] flex items-center justify-center text-[#3B82F6] mb-4">
                        <Icon className="w-5 h-5" strokeWidth={1.6} />
                      </div>
                      <h3 className="font-display font-semibold text-base sm:text-lg text-[#F8FAFC]">
                        {card.title}
                      </h3>
                      <p className="mt-2 text-sm text-[#94A3B8] leading-relaxed">
                        {card.description}
                      </p>
                    </SpotlightCard>
                  );
                })}
              </div>
            </div>

            {/* Sélecteur à 3 onglets fluides + ruban Commande Publique */}
            <div className="space-y-4">
              <div
                className="flex flex-col sm:inline-flex sm:flex-row p-1 bg-[#0F1524] border border-white/[0.08] rounded-xl gap-1 w-full sm:w-auto"
                role="tablist"
              >
                {SECTOR_TABS.map((tab) => {
                  const isActive = tab.key === activeSector;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveSector(tab.key)}
                      className={`relative px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-lg transition-colors min-h-[42px] whitespace-nowrap text-left sm:text-center ${
                        isActive ? 'text-white' : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="isoSectorPill"
                          transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                          className="absolute inset-0 rounded-lg bg-[#3B82F6]"
                          aria-hidden="true"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="bg-[#0F1524]/90 border border-white/[0.08] rounded-xl p-6 sm:p-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentSectorData.key}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: EASE }}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
                  >
                    <div className="lg:col-span-8">
                      <h3 className="font-display font-bold text-xl text-[#F8FAFC]">
                        {currentSectorData.label}
                      </h3>
                      <p className="mt-2.5 text-sm sm:text-base text-[#94A3B8] leading-relaxed">
                        {currentSectorData.description}
                      </p>
                    </div>
                    <div className="lg:col-span-4 space-y-2 border-t lg:border-t-0 lg:border-l border-white/[0.08] pt-4 lg:pt-0 lg:pl-6">
                      {currentSectorData.highlights.map((h) => (
                        <div key={h} className="flex items-center gap-2 text-sm text-[#F8FAFC]">
                          <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="px-5 py-4 bg-[#0F1524] border border-[#C8A86B]/25 rounded-xl">
                <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                  <span className="font-mono font-semibold text-[#C8A86B] mr-2">
                    Prêt pour la Commande Publique :
                  </span>
                  Chorus Pro • Gré à gré &lt; 60 k€ • Achats Innovants &lt; 100 k€ • Co-traitance GME • Distance France entière &amp; Sur site IDF
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4 — CONTACT & FOOTER SOBRE */}
        <section id="iso-contact" className="py-16 sm:py-24 bg-[#080C16]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5">
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#3B82F6]">
                  Contact Direct
                </p>
                <h2 className="mt-2 font-display font-bold text-2xl sm:text-3xl text-[#F8FAFC] tracking-tight">
                  Planifier un Diagnostic Technique.
                </h2>
                <p className="mt-3 text-base text-[#94A3B8] leading-relaxed">
                  Échange direct avec notre direction technique sous 24h ouvrées.
                </p>
                <div className="mt-6 space-y-3 pt-5 border-t border-white/[0.08]">
                  <a
                    href="mailto:contact@gsia-public.fr"
                    className="flex items-center gap-3 text-base font-medium text-[#F8FAFC] hover:text-[#3B82F6] transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#3B82F6] shrink-0" />
                    <span>contact@gsia-public.fr</span>
                  </a>
                  <a
                    href="tel:+33189000000"
                    className="flex items-center gap-3 text-base font-medium text-[#F8FAFC] hover:text-[#3B82F6] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#C8A86B] shrink-0" />
                    <span className="font-mono tabular-nums">01 89 00 00 00</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="bg-[#0F1524] border border-white/[0.08] rounded-xl p-6 sm:p-8">
                  {submitted ? (
                    <div className="py-3 space-y-4">
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="w-6 h-6 text-[#10B981] shrink-0 mt-0.5" />
                        <div>
                          <h3 className="font-display font-bold text-xl text-[#F8FAFC]">
                            Demande préparée
                          </h3>
                          <p className="mt-1 text-sm text-[#94A3B8]">
                            Transmettez votre demande directement à{' '}
                            <span className="text-[#C8A86B]">contact@gsia-public.fr</span>.
                          </p>
                        </div>
                      </div>
                      <div className="flex flex-col sm:flex-row gap-3">
                        <a
                          href={mailtoHref()}
                          className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#3B82F6] hover:bg-[#2563EB] rounded-lg min-h-[48px]"
                        >
                          <Send className="w-4 h-4" />
                          <span>Ouvrir la messagerie</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => setSubmitted(false)}
                          className="px-5 py-3 text-sm font-medium text-[#94A3B8] border border-white/[0.1] rounded-lg min-h-[48px]"
                        >
                          Modifier
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                      <div>
                        <label htmlFor="iso-sector" className="block text-xs uppercase tracking-wider text-[#94A3B8] mb-2">
                          Organisation
                        </label>
                        <select
                          id="iso-sector"
                          value={formSector}
                          onChange={(e) => setFormSector(e.target.value)}
                          className="w-full min-h-[48px] px-3.5 py-2.5 text-base text-[#F8FAFC] bg-[#080C16] border border-white/[0.1] rounded-lg focus:outline-none focus:border-[#3B82F6]"
                        >
                          <option value="Établissements Publics, OPCO & Santé">Établissements Publics, OPCO &amp; Santé</option>
                          <option value="Mairies & Collectivités de proximité">Mairies &amp; Collectivités de proximité</option>
                          <option value="Entreprises & Cabinets régulés">Entreprises &amp; Cabinets régulés</option>
                          <option value="Partenaire / Demande GME">Partenaire / Demande GME</option>
                        </select>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="iso-email" className="block text-xs uppercase tracking-wider text-[#94A3B8] mb-2">
                            Email
                          </label>
                          <input
                            id="iso-email"
                            type="email"
                            inputMode="email"
                            placeholder="contact@organisation.fr"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full min-h-[48px] px-3.5 py-2.5 text-base text-[#F8FAFC] bg-[#080C16] border border-white/[0.1] rounded-lg placeholder:text-slate-600 focus:outline-none focus:border-[#3B82F6]"
                          />
                        </div>
                        <div>
                          <label htmlFor="iso-phone" className="block text-xs uppercase tracking-wider text-[#94A3B8] mb-2">
                            Téléphone
                          </label>
                          <input
                            id="iso-phone"
                            type="tel"
                            inputMode="tel"
                            placeholder="01 23 45 67 89"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            className="w-full min-h-[48px] px-3.5 py-2.5 text-base text-[#F8FAFC] bg-[#080C16] border border-white/[0.1] rounded-lg placeholder:text-slate-600 focus:outline-none focus:border-[#3B82F6]"
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="iso-msg" className="block text-xs uppercase tracking-wider text-[#94A3B8] mb-2">
                          Besoin prioritaire
                        </label>
                        <textarea
                          id="iso-msg"
                          rows={3}
                          placeholder="IA souveraine, workflows, migration M365, sauvegardes 3-2-1..."
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          className="w-full px-3.5 py-3 text-base text-[#F8FAFC] bg-[#080C16] border border-white/[0.1] rounded-lg placeholder:text-slate-600 focus:outline-none focus:border-[#3B82F6]"
                        />
                      </div>

                      {formError && (
                        <p role="alert" className="text-sm text-red-400">
                          {formError}
                        </p>
                      )}

                      <button
                        type="submit"
                        className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-semibold text-white bg-[#3B82F6] hover:bg-[#2563EB] rounded-lg min-h-[50px]"
                      >
                        <span>Demander un diagnostic</span>
                        <Send className="w-4 h-4" />
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer sobre 2 lignes */}
      <footer className="bg-[#080C16] border-t border-white/[0.08] pt-8 pb-24 md:pb-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-xs text-[#94A3B8] leading-relaxed space-y-1.5">
          <p className="text-[#F8FAFC]/90 font-medium">
            GSIA Public — Gouvernance, Systèmes &amp; IA Souveraine • Direction technique : 18 ans d&apos;expérience • Entrepreneur Individuel
          </p>
          <p>
            TVA non applicable, art. 293 B du CGI • Prestations pluridisciplinaires en collaboration ou GME avec notre réseau d&apos;experts.
          </p>
        </div>
      </footer>

      {/* Barre d'action mobile fixe */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-[#080C16]/92 backdrop-blur-md border-t border-white/[0.08] px-3 py-2">
        <div className="grid grid-cols-2 gap-2.5 max-w-lg mx-auto">
          <a
            href="tel:+33189000000"
            className="inline-flex items-center justify-center gap-2 px-3 py-2.5 text-sm font-semibold text-[#F8FAFC] bg-[#0F1524] border border-white/[0.1] rounded-lg min-h-[44px]"
          >
            <Phone className="w-4 h-4 text-[#C8A86B]" />
            <span>Appeler</span>
          </a>
          <button
            type="button"
            onClick={() => scrollTo('iso-contact')}
            className="inline-flex items-center justify-center gap-2 px-3 py-2.5 text-sm font-semibold text-white bg-[#3B82F6] rounded-lg min-h-[44px]"
          >
            <span>Diagnostic</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
