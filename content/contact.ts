/** Editable contact page copy (EN / FR), grouped by page section. Keep property keys stable. */
export const contactContent = {
  hero: {
    eyebrow: { en: 'Contact', fr: 'Contact' },
    title: { en: "Let's talk.", fr: 'Parlons-en.' },
    description: {
      en: 'Tell us briefly about your organization and what you need help with.',
      fr: 'Présentez-nous brièvement votre organisation et vos besoins.',
    },
  },
  confidentiality: {
    textForMattersRequiringAConflictsCheck: {
      en: 'For matters requiring a conflicts check, please initially provide only basic information. Do not submit confidential or sensitive information until an attorney-client relationship has been established.',
      fr: "Pour les dossiers nécessitant une vérification des conflits d'intérêts, veuillez ne fournir initialement que des informations de base. N'envoyez pas d'informations confidentielles ou sensibles avant l'établissement d'une relation avocat-client.",
    },
  },
  contactForm: {
    textScheduleDirectly: { en: 'Schedule Directly', fr: 'Prendre rendez-vous directement' },
    textPickATimeDirectlyFromThe: {
      en: "Pick a time directly from the attorney's calendar — opens in a new tab.",
      fr: "Choisissez un créneau directement dans l'agenda de l'avocate — s'ouvre dans un nouvel onglet.",
    },
    labelOpenCalendly: { en: 'Open Calendly →', fr: 'Ouvrir Calendly →' },
    textOrSendAMessage: { en: 'Or Send a Message', fr: 'Ou envoyer un message' },
    labelOrganizationType: { en: 'Organization type', fr: "Type d'organisation" },
    optionSelectOne: { en: 'Select one', fr: 'Sélectionnez une option' },
    optionTechnologyGrowthCompany: {
      en: 'Technology / Growth Company',
      fr: 'Entreprise technologique / en croissance',
    },
    optionPublicAgencyMunicipality: {
      en: 'Public Agency / Municipality',
      fr: 'Organisme public / Municipalité',
    },
    optionIndividual: { en: 'Individual', fr: 'Particulier' },
    optionOther: { en: 'Other', fr: 'Autre' },
    labelBrieflyWhatDoYouNeedHelp: {
      en: 'Briefly, what do you need help with?',
      fr: "En bref, comment pouvons-nous vous aider ?",
    },
    labelSendMessage: { en: 'Send Message', fr: 'Envoyer le message' },
  },
  closing: {
    title: {
      en: 'Not sure whether your matter fits?',
      fr: 'Vous ne savez pas si votre dossier correspond ?',
    },
    description: {
      en: "Reach out. If the matter falls within Diagana Law's capabilities, we can discuss the appropriate next step.",
      fr: 'Contactez-nous. Si votre demande relève des compétences de Diagana Law, nous définirons ensemble la prochaine étape.',
    },
  },
} as const;
