/** Editable insights page copy, grouped by page section. Keep property keys stable. */
export const insightsContent = {
  "hero": {
    "eyebrow": "Insights & Analysis",
    "title": "Perspectives on law, technology, and governance.",
    "description": "Substantive articles and practical guidance on AI governance, privacy, cybersecurity, complex technology contracts, and public-sector innovation."
  },
  "articles": {
    "labelSubstantiveArticle": "Substantive Article",
    "labelComingSoon": "Coming Soon",
    "filters": [
      {
        "id": "all",
        "label": "All Topics"
      },
      {
        "id": "ai",
        "label": "AI Governance"
      },
      {
        "id": "public-sector",
        "label": "Public-Sector Tech"
      },
      {
        "id": "contracts",
        "label": "Tech Contracts & Data Risk"
      }
    ],
    "items": [
      {
        "id": "ai",
        "icon": "ai-emerging-technology",
        "category": "AI Governance",
        "title": "Building Practical AI Governance Policies for Growing Organizations",
        "description": "How organizations can establish workable acceptable-use standards, vendor evaluation frameworks, and risk controls for generative AI without stalling operational innovation."
      },
      {
        "id": "public-sector",
        "icon": "public-sector-technology",
        "category": "Public-Sector Technology",
        "title": "Navigating AI Procurement, Public Records, and Transparency in Local Government",
        "description": "Key legal and operational considerations for municipalities adopting emerging technologies while upholding Washington Public Records Act and open government obligations."
      },
      {
        "id": "contracts",
        "icon": "cybersecurity-data-risk",
        "category": "Technology Contracts & Data Risk",
        "title": "Allocating Cybersecurity and Data Privacy Risk in SaaS & Cloud Agreements",
        "description": "A practical look at data-processing terms, security exhibits, breach notification obligations, and limitation-of-liability clauses in modern vendor negotiations."
      }
    ]
  },
  "consultation": {
    "title": "Have a specific technology or privacy question?",
    "description": "Schedule a consultation to discuss your organization's legal, regulatory, or contracting needs."
  }
} as const;
