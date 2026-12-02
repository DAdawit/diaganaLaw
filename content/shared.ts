import { site } from './site';

/** Shared interface copy (EN / FR). Contact values remain in site.ts. */
export const sharedContent = {
  actions: {
    bookConsultation: { en: 'Book a Consultation', fr: 'Prendre rendez-vous' },
    learnMore: { en: 'Learn more ', fr: 'En savoir plus ' },
  },
  forms: {
    fullName: { en: 'Full name', fr: 'Nom complet' },
    email: { en: 'Email', fr: 'E-mail' },
    confidentialityPlaceholder: {
      en: 'Please do not include confidential or sensitive information.',
      fr: "Veuillez ne pas inclure d'informations confidentielles ou sensibles.",
    },
  },
  header: {
    openMenu: { en: 'Open menu', fr: 'Ouvrir le menu' },
    closeMenu: { en: 'Close menu', fr: 'Fermer le menu' },
    ariaLabelDiaganaLawHome: { en: 'Diagana Law — Home', fr: 'Diagana Law — Accueil' },
    altDiaganaLawLogo: { en: 'Diagana Law logo', fr: 'Logo Diagana Law' },
    ariaLabelPrimaryNavigation: { en: 'Primary Navigation', fr: 'Navigation principale' },
    ariaLabelMobileNavigation: { en: 'Mobile Navigation', fr: 'Navigation mobile' },
  },
  footer: {
    altDiaganaLaw: { en: 'Diagana Law', fr: 'Diagana Law' },
    textTechnologyLawAIGovernanceCybersecurityTechnology: {
      en: 'Technology Law · AI Governance · Cybersecurity · Technology Contracts · Public Sector Counsel',
      fr: 'Droit des technologies · Gouvernance de l’IA · Cybersécurité · Contrats technologiques · Conseil au secteur public',
    },
    textSite: { en: 'Site', fr: 'Site' },
    textPractice: { en: 'Practice', fr: 'Domaines' },
    textLegal: { en: 'Legal', fr: 'Mentions légales' },
    downloadTermsAndPrivacyPolicyDocx: {
      en: 'Terms and Privacy Policy.docx',
      fr: 'Terms and Privacy Policy.docx',
    },
    labelTermsAndPrivacyPolicy: {
      en: 'Terms and Privacy Policy',
      fr: 'Conditions et politique de confidentialité',
    },
    labelAttorneyAdvertisingDisclaimer: {
      en: 'Attorney Advertising / Disclaimer',
      fr: "Publicité d'avocat / Avertissement",
    },
    textContact: { en: 'Contact', fr: 'Contact' },
    textInformationProvidedOnThisWebsiteIs: {
      en: 'Information provided on this website is for general informational purposes and does not constitute legal advice. Contacting Diagana Law does not create an attorney-client relationship.',
      fr: "Les informations fournies sur ce site sont à titre purement informatif et ne constituent pas un avis juridique. Contacter Diagana Law ne crée pas de relation avocat-client.",
    },
    text2026DiaganaLawPLLCAllRights: {
      en: '© 2026 Diagana Law PLLC. All rights reserved.',
      fr: '© 2026 Diagana Law PLLC. Tous droits réservés.',
    },
    labelDevelopedByDawitD: {
      en: 'Developed by Dawit d.',
      fr: 'Développé par Dawit d.',
    },
  },
  inquiryForm: {
    submissionUnavailable: {
      en: `Online submission is not yet available. Please email ${site.email} or book a consultation. Your message has not been sent.`,
      fr: `L'envoi en ligne n'est pas encore disponible. Veuillez écrire à ${site.email} ou prendre rendez-vous. Votre message n'a pas été envoyé.`,
    },
    textOnlineSubmissionIsNotYetAvailable: {
      en: 'Online submission is not yet available. Please ',
      fr: "L'envoi en ligne n'est pas encore disponible. Veuillez ",
    },
    labelEmail: { en: 'email ', fr: 'écrire à ' },
    textToGetInTouch: { en: ' to get in touch.', fr: ' pour nous contacter.' },
  },
  siteEffects: {
    ariaLabelBackToTop: { en: 'Back to top', fr: 'Haut de page' },
  },
  layout: {
    labelSkipToMainContent: {
      en: 'Skip to main content',
      fr: 'Aller au contenu principal',
    },
  },
} as const;
