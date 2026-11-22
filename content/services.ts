export interface Service {
  id: string;
  title: string;
  label: string;
  description: string;
  topics?: readonly string[];
}

/** Shared by the home cards, services page, navigation chips, and structured data. */
export const services: readonly Service[] = [
  {
    "id": "ai-emerging-technology",
    "title": "Artificial Intelligence & Emerging Technology",
    "label": "AI & Emerging Tech",
    "description": "Guidance on the responsible adoption and use of artificial intelligence and other emerging technologies, including AI governance policies, acceptable-use standards, risk assessments, vendor review, procurement considerations, and contractual protections."
  },
  {
    "id": "privacy-data-governance",
    "title": "Privacy & Data Governance",
    "label": "Privacy & Data",
    "description": "Advice regarding the collection, use, sharing, retention, and protection of personal and organizational data, including privacy policies, data governance frameworks, data-sharing arrangements, and compliance considerations."
  },
  {
    "id": "technology-contracts",
    "title": "Technology Contracts & Vendor Agreements",
    "label": "Tech Contracts",
    "description": "Review, negotiation, and drafting of SaaS agreements, software licenses, cloud services agreements, technology procurement contracts, data-processing terms, confidentiality agreements, and other technology-related commercial agreements."
  },
  {
    "id": "cybersecurity-data-risk",
    "title": "Cybersecurity & Data Risk",
    "label": "Cybersecurity",
    "description": "Legal guidance related to cybersecurity governance, contractual allocation of security responsibilities, incident-response planning, breach-related obligations, vendor security requirements, and organizational risk management."
  },
  {
    "id": "public-sector-technology",
    "title": "Public-Sector Technology & Data",
    "label": "Public-Sector Tech",
    "description": "Counsel to municipalities and other public entities navigating technology procurement, AI implementation, cybersecurity, data-sharing arrangements, public records considerations, privacy obligations, and the intersection between innovation and government transparency requirements."
  },
  {
    "id": "technology-policies-governance",
    "title": "Technology Policies & Governance",
    "label": "Policies & Governance",
    "description": "Development and review of internal policies addressing artificial intelligence, acceptable technology use, privacy, information governance, records management, cybersecurity, and employee use of emerging technologies."
  },
  {
    "id": "outside-technology-counsel",
    "title": "Outside Technology Counsel",
    "label": "Outside Tech Counsel",
    "description": "Flexible, ongoing legal support serving as your organization's dedicated outside technology counsel for day-to-day operations and strategic initiatives."
  },
  {
    "id": "municipal-operations",
    "title": "Municipal Operations",
    "label": "Municipal Operations",
    "description": "Land use, code enforcement, real property, franchises, interlocal agreements, regulatory compliance, Public Records Act, and Open Public Meeting Act.",
    "topics": [
      "Land use",
      "Code enforcement",
      "Real property",
      "Franchises",
      "Interlocal agreements",
      "Regulatory compliance",
      "Public Records Act",
      "Open Public Meeting Act"
    ]
  }
];
