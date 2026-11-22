import { site } from './site';

/** Shared interface copy. Contact values remain in site.ts. */
export const sharedContent = {
  "actions": {
    "bookConsultation": "Book a Consultation",
    "learnMore": "Learn more "
  },
  "forms": {
    "fullName": "Full name",
    "email": "Email",
    "confidentialityPlaceholder": "Please do not include confidential or sensitive information."
  },
  "header": {
    "openMenu": "Open menu",
    "closeMenu": "Close menu",
    "ariaLabelDiaganaLawHome": "Diagana Law — Home",
    "altDiaganaLawLogo": "Diagana Law logo",
    "ariaLabelPrimaryNavigation": "Primary Navigation",
    "ariaLabelMobileNavigation": "Mobile Navigation"
  },
  "footer": {
    "altDiaganaLaw": "Diagana Law",
    "textTechnologyLawAIGovernanceCybersecurityTechnology": "Technology Law · AI Governance · Cybersecurity · Technology Contracts · Public Sector Counsel",
    "textSite": "Site",
    "textLegal": "Legal",
    "downloadTermsAndPrivacyPolicyDocx": "Terms and Privacy Policy.docx",
    "labelTermsAndPrivacyPolicy": "Terms and Privacy Policy",
    "labelAttorneyAdvertisingDisclaimer": "Attorney Advertising / Disclaimer",
    "textContact": "Contact",
    "textInformationProvidedOnThisWebsiteIs": "Information provided on this website is for general informational purposes and does not constitute legal advice. Contacting Diagana Law does not create an attorney-client relationship.",
    "text2026DiaganaLawPLLCAllRights": "© 2026 Diagana Law PLLC. All rights reserved.",
    "labelDevelopedByDawitD": "Developed by Dawit d."
  },
  "inquiryForm": {
    "submissionUnavailable": `Online submission is not yet available. Please email ${site.email} or book a consultation. Your message has not been sent.`,
    "textOnlineSubmissionIsNotYetAvailable": "Online submission is not yet available. Please ",
    "labelEmail": "email ",
    "textToGetInTouch": " to get in touch."
  },
  "siteEffects": {
    "ariaLabelBackToTop": "Back to top"
  },
  "layout": {
    "labelSkipToMainContent": "Skip to main content"
  }
} as const;
