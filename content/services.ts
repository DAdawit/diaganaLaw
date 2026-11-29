import type { Localized } from '@/lib/i18n';

export interface Service {
  id: string;
  title: Localized<string>;
  label: Localized<string>;
  description: Localized<string>;
  topics?: Localized<readonly string[]>;
}

/** Shared by the home cards, services page, navigation chips, and structured data. */
export const services: readonly Service[] = [
  {
    id: 'ai-emerging-technology',
    title: {
      en: 'Artificial Intelligence & Emerging Technology',
      fr: 'Intelligence artificielle et technologies émergentes',
    },
    label: {
      en: 'AI & Emerging Tech',
      fr: 'IA et tech. émergentes',
    },
    description: {
      en: 'Guidance on the responsible adoption and use of artificial intelligence and other emerging technologies, including AI governance policies, acceptable-use standards, risk assessments, vendor review, procurement considerations, and contractual protections.',
      fr: "Conseils sur l'adoption et l'utilisation responsables de l'intelligence artificielle et d'autres technologies émergentes, incluant les politiques de gouvernance de l'IA, les normes d'utilisation acceptable, les analyses de risques, l'évaluation des fournisseurs, les marchés publics et les protections contractuelles.",
    },
  },
  {
    id: 'privacy-data-governance',
    title: {
      en: 'Privacy & Data Governance',
      fr: 'Confidentialité et gouvernance des données',
    },
    label: {
      en: 'Privacy & Data',
      fr: 'Confidentialité et données',
    },
    description: {
      en: 'Advice regarding the collection, use, sharing, retention, and protection of personal and organizational data, including privacy policies, data governance frameworks, data-sharing arrangements, and compliance considerations.',
      fr: "Conseils relatifs à la collecte, l'utilisation, le partage, la conservation et la protection des données personnelles et organisationnelles, incluant les politiques de confidentialité, les cadres de gouvernance, les accords de partage de données et la conformité.",
    },
  },
  {
    id: 'technology-contracts',
    title: {
      en: 'Technology Contracts & Vendor Agreements',
      fr: 'Contrats technologiques et accords fournisseurs',
    },
    label: {
      en: 'Tech Contracts',
      fr: 'Contrats tech.',
    },
    description: {
      en: 'Review, negotiation, and drafting of SaaS agreements, software licenses, cloud services agreements, technology procurement contracts, data-processing terms, confidentiality agreements, and other technology-related commercial agreements.',
      fr: "Révision, négociation et rédaction de contrats SaaS, licences logicielles, contrats de services cloud, marchés d'acquisition technologique, clauses de traitement des données, accords de confidentialité et autres contrats commerciaux technologiques.",
    },
  },
  {
    id: 'cybersecurity-data-risk',
    title: {
      en: 'Cybersecurity & Data Risk',
      fr: 'Cybersécurité et risques liés aux données',
    },
    label: {
      en: 'Cybersecurity',
      fr: 'Cybersécurité',
    },
    description: {
      en: 'Legal guidance related to cybersecurity governance, contractual allocation of security responsibilities, incident-response planning, breach-related obligations, vendor security requirements, and organizational risk management.',
      fr: 'Conseils juridiques en matière de gouvernance de la cybersécurité, répartition contractuelle des responsabilités de sécurité, planification de réponse aux incidents, obligations en cas de violation, exigences de sécurité des fournisseurs et gestion des risques.',
    },
  },
  {
    id: 'public-sector-technology',
    title: {
      en: 'Public-Sector Technology & Data',
      fr: 'Technologies et données du secteur public',
    },
    label: {
      en: 'Public-Sector Tech',
      fr: 'Tech. secteur public',
    },
    description: {
      en: 'Counsel to municipalities and other public entities navigating technology procurement, AI implementation, cybersecurity, data-sharing arrangements, public records considerations, privacy obligations, and the intersection between innovation and government transparency requirements.',
      fr: "Conseil aux municipalités et entités publiques pour les marchés technologiques, le déploiement de l'IA, la cybersécurité, le partage de données, l'accès aux archives publiques, la protection de la vie privée et l'équilibre entre innovation et transparence gouvernementale.",
    },
  },
  {
    id: 'technology-policies-governance',
    title: {
      en: 'Technology Policies & Governance',
      fr: 'Politiques technologiques et gouvernance',
    },
    label: {
      en: 'Policies & Governance',
      fr: 'Politiques et gouvernance',
    },
    description: {
      en: 'Development and review of internal policies addressing artificial intelligence, acceptable technology use, privacy, information governance, records management, cybersecurity, and employee use of emerging technologies.',
      fr: "Élaboration et révision de politiques internes portant sur l'intelligence artificielle, l'utilisation acceptable des technologies, la confidentialité, la gouvernance de l'information, la gestion des archives, la cybersécurité et l'usage des technologies émergentes par le personnel.",
    },
  },
  {
    id: 'outside-technology-counsel',
    title: {
      en: 'Outside Technology Counsel',
      fr: 'Conseil juridique externe en technologies',
    },
    label: {
      en: 'Outside Tech Counsel',
      fr: 'Conseil tech. externe',
    },
    description: {
      en: "Flexible, ongoing legal support serving as your organization's dedicated outside technology counsel for day-to-day operations and strategic initiatives.",
      fr: 'Un accompagnement juridique souple et continu agissant comme votre conseil externe dédié aux technologies pour vos opérations quotidiennes et vos projets stratégiques.',
    },
  },
  {
    id: 'municipal-operations',
    title: {
      en: 'Municipal Operations',
      fr: 'Opérations municipales',
    },
    label: {
      en: 'Municipal Operations',
      fr: 'Opérations municipales',
    },
    description: {
      en: 'Land use, code enforcement, real property, franchises, interlocal agreements, regulatory compliance, Public Records Act, and Open Public Meeting Act.',
      fr: "Aménagement du territoire, application des règlements, biens immobiliers, franchises, accords intercommunaux, conformité réglementaire, accès aux documents publics et réunions publiques ouvertes.",
    },
    topics: {
      en: [
        'Land use',
        'Code enforcement',
        'Real property',
        'Franchises',
        'Interlocal agreements',
        'Regulatory compliance',
        'Public Records Act',
        'Open Public Meeting Act',
      ],
      fr: [
        'Aménagement du territoire',
        'Application des règlements',
        'Biens immobiliers',
        'Franchises',
        'Accords intercommunaux',
        'Conformité réglementaire',
        'Public Records Act (archives publiques)',
        'Open Public Meeting Act (réunions ouvertes)',
      ],
    },
  },
];
