/** Editable insights page copy (EN / FR), grouped by page section. Keep property keys stable. */
export const insightsContent = {
  hero: {
    eyebrow: { en: 'Insights & Analysis', fr: 'Analyses et réflexions' },
    title: {
      en: 'Perspectives on law, technology, and governance.',
      fr: 'Perspectives sur le droit, la technologie et la gouvernance.',
    },
    description: {
      en: 'Substantive articles and practical guidance on AI governance, privacy, cybersecurity, complex technology contracts, and public-sector innovation.',
      fr: "Articles de fond et conseils pratiques sur la gouvernance de l'IA, la confidentialité, la cybersécurité, les contrats technologiques complexes et l'innovation dans le secteur public.",
    },
  },
  articles: {
    labelSubstantiveArticle: { en: 'Substantive Article', fr: 'Article de fond' },
    labelComingSoon: { en: 'Coming Soon', fr: 'À paraître' },
    labelReadArticle: { en: 'Read article ', fr: "Lire l'article " },
    labelBackToInsights: { en: '← Back to Insights', fr: '← Retour aux analyses' },
    filters: [
      { id: 'all', label: { en: 'All Topics', fr: 'Tous les sujets' } },
      { id: 'ai', label: { en: 'AI Governance', fr: "Gouvernance de l'IA" } },
      { id: 'public-sector', label: { en: 'Public-Sector Tech', fr: 'Tech. secteur public' } },
      { id: 'contracts', label: { en: 'Tech Contracts & Data Risk', fr: 'Contrats tech. et risques' } },
    ],
    items: [
      {
        slug: 'building-practical-ai-governance-policies',
        id: 'ai',
        icon: 'ai-emerging-technology',
        category: { en: 'AI Governance', fr: "Gouvernance de l'IA" },
        title: {
          en: 'Building Practical AI Governance Policies for Growing Organizations',
          fr: "Élaborer des politiques pratiques de gouvernance de l'IA pour les organisations en croissance",
        },
        description: {
          en: 'How organizations can establish workable acceptable-use standards, vendor evaluation frameworks, and risk controls for generative AI without stalling operational innovation.',
          fr: "Comment les organisations peuvent établir des normes d'utilisation acceptable, des cadres d'évaluation des fournisseurs et des contrôles de risques pour l'IA générative sans freiner l'innovation.",
        },
        content: {
          en: [
            'Generative AI tools are entering workplaces faster than most organizations can update their internal policies. Waiting for a perfect, exhaustive framework often leaves teams using unapproved tools without guidance.',
            'A practical AI governance policy does not need to be complicated. Start by defining which tools are approved, what types of confidential or personal data may never be entered into public models, and who must review high-risk use cases before deployment.',
            'Pair internal guidelines with a lightweight vendor review checklist so your organization evaluates data retention, model training rights, and security commitments before signing new AI software agreements.',
          ],
          fr: [
            "Les outils d'IA générative arrivent sur le lieu de travail plus vite que la plupart des organisations ne peuvent mettre à jour leurs politiques internes. Attendre un cadre parfait et exhaustif laisse souvent les équipes utiliser des outils non approuvés sans repères.",
            "Une politique pratique de gouvernance de l'IA n'a pas besoin d'être complexe. Commencez par définir quels outils sont autorisés, quels types de données confidentielles ou personnelles ne doivent jamais être saisis dans des modèles publics, et qui doit examiner les cas d'usage à haut risque avant leur déploiement.",
            "Associez ces directives internes à une grille légère d'évaluation des fournisseurs afin d'examiner la conservation des données, les droits d'entraînement des modèles et les engagements de sécurité avant de signer de nouveaux contrats logiciels d'IA.",
          ],
        },
      },
      {
        slug: 'navigating-ai-procurement-public-records',
        id: 'public-sector',
        icon: 'public-sector-technology',
        category: { en: 'Public-Sector Technology', fr: 'Technologies du secteur public' },
        title: {
          en: 'Navigating AI Procurement, Public Records, and Transparency in Local Government',
          fr: "Acquisitions d'IA, archives publiques et transparence dans les administrations locales",
        },
        description: {
          en: 'Key legal and operational considerations for municipalities adopting emerging technologies while upholding Washington Public Records Act and open government obligations.',
          fr: "Considérations juridiques et opérationnelles clés pour les municipalités adoptant des technologies émergentes tout en respectant les lois sur les archives publiques et la transparence.",
        },
        content: {
          en: [
            'Municipalities and public agencies face unique legal obligations when adopting AI-enabled software. Beyond standard vendor terms, public entities must consider how records generated or processed by new tools are retained and produced under public records laws.',
            'Before procuring an AI solution, agencies should confirm where data is stored, whether prompts and outputs are logged as public records, and whether the vendor can support timely record searches and exports.',
            'Clear procurement standards help local governments modernize public services while maintaining transparency, accountability, and resident trust.',
          ],
          fr: [
            "Les municipalités et les organismes publics sont soumis à des obligations juridiques particulières lorsqu'ils adoptent des logiciels intégrant l'IA. Au-delà des clauses contractuelles classiques, les entités publiques doivent déterminer comment les documents générés ou traités par ces nouveaux outils sont conservés et communiqués en vertu des lois sur les archives publiques.",
            "Avant d'acquérir une solution d'IA, les administrations doivent vérifier où les données sont hébergées, si les requêtes et résultats sont archivés en tant que documents publics, et si le fournisseur peut assurer des recherches et exports rapides.",
            'Des critères clairs de commande publique permettent aux collectivités locales de moderniser les services publics tout en préservant la transparence, la responsabilité et la confiance des citoyens.',
          ],
        },
      },
      {
        slug: 'allocating-cybersecurity-data-privacy-risk',
        id: 'contracts',
        icon: 'cybersecurity-data-risk',
        category: { en: 'Technology Contracts & Data Risk', fr: 'Contrats technologiques et risques' },
        title: {
          en: 'Allocating Cybersecurity and Data Privacy Risk in SaaS & Cloud Agreements',
          fr: 'Répartir les risques de cybersécurité et de confidentialité dans les contrats SaaS et Cloud',
        },
        description: {
          en: 'A practical look at data-processing terms, security exhibits, breach notification obligations, and limitation-of-liability clauses in modern vendor negotiations.',
          fr: 'Un examen pratique des clauses de traitement des données, annexes de sécurité, obligations de notification en cas de violation et limitations de responsabilité.',
        },
        content: {
          en: [
            'Standard SaaS templates often shift significant cybersecurity and data-loss risk onto the customer. Even when a vendor promises strong security in marketing materials, the written contract controls what happens if an incident occurs.',
            'Key provisions to review include the data-processing addendum, minimum security standards, breach notification timelines, and whether limitation-of-liability caps include appropriate carve-outs for data breaches and confidentiality obligations.',
            'Addressing these terms early in vendor negotiations prevents costly disputes and protects both your organization and your customers.',
          ],
          fr: [
            "Les modèles standards de contrats SaaS transfèrent souvent une part importante des risques de cybersécurité et de perte de données vers le client. Même lorsqu'un fournisseur promet une sécurité élevée dans sa documentation commerciale, c'est le contrat écrit qui s'applique en cas d'incident.",
            'Parmi les clauses essentielles à examiner figurent l’avenant relatif au traitement des données (DPA), les normes minimales de sécurité, les délais de notification en cas de violation et l’existence d’exceptions adaptées aux plafonds de responsabilité pour les atteintes aux données et à la confidentialité.',
            "Traiter ces points dès le début des négociations évite des litiges coûteux et protège à la fois votre organisation et vos clients.",
          ],
        },
      },
    ],
  },
  consultation: {
    title: {
      en: 'Have a specific technology or privacy question?',
      fr: 'Une question précise sur la technologie ou la confidentialité ?',
    },
    description: {
      en: "Schedule a consultation to discuss your organization's legal, regulatory, or contracting needs.",
      fr: 'Planifiez une consultation pour discuter des besoins juridiques, réglementaires ou contractuels de votre organisation.',
    },
  },
} as const;
