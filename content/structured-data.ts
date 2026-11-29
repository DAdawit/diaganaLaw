import { site } from './site';
import { services } from './services';

const postalAddress = {
  '@type': 'PostalAddress',
  addressLocality: site.address.city,
  addressRegion: site.address.region,
  addressCountry: site.address.country,
};

export const attorneySchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "name": site.founder.name,
  "jobTitle": site.founder.role,
  "image": `${site.url}/assets/owner.jpg`,
  "url": `${site.url}/attorney/`,
  "description": "Attorney Ndiabou “Jabu” Diagana’s practice reflects a career built across law, technology, business, and public service.",
  "worksFor": {
    "@type": "LegalService",
    "name": site.name
  },
  "alumniOf": [
    {
      "@type": "CollegeOrUniversity",
      "name": "University of Washington School of Law"
    },
    {
      "@type": "CollegeOrUniversity",
      "name": "Texas A&M University"
    },
    {
      "@type": "CollegeOrUniversity",
      "name": "Franklin University"
    }
  ],
  "knowsAbout": [
    "Technology Law",
    "Privacy Law",
    "Cybersecurity",
    "Municipal Law",
    "Business Strategy"
  ],
  "award": "Public Service & Leadership Award (WSBA 2024)",
  "hasCredential": [
    {
      "@type": "EducationalOccupationalCredential",
      "credentialCategory": "Juris Doctor"
    },
    {
      "@type": "EducationalOccupationalCredential",
      "credentialCategory": "Master of Business Administration"
    },
    {
      "@type": "EducationalOccupationalCredential",
      "name": "CIPP/US"
    },
    {
      "@type": "EducationalOccupationalCredential",
      "name": "CIPP/E"
    }
  ]
};

export const communitySchema = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  "name": `${site.name} - Community Services`,
  "url": `${site.url}/community/`,
  "description": "Reduced-fee estate planning services for individuals and families, including immigrant and internationally connected families. Trust, Wills, Powers of Attorney.",
  "makesOffer": {
    "@type": "Offer",
    "name": "Reduced-Fee Estate Planning",
    "description": "Estate planning services offered at reduced rates to increase access to legal counsel."
  }
};

export const contactSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "url": `${site.url}/contact/`,
  "name": "Contact Diagana Law",
  "description": `Book a consultation with ${site.name}.`,
  "mainEntity": {
    "@type": "LegalService",
    "name": site.name,
    "email": site.email,
    "address": postalAddress
  }
};

export const insightsSchema = {
  "@context": "https://schema.org",
  "@type": "Blog",
  "name": "Diagana Law Insights",
  "url": `${site.url}/insights/`,
  "description": "Upcoming articles on AI governance, privacy, cybersecurity, technology contracts, and public-sector legal risk.",
  "publisher": {
    "@type": "LegalService",
    "name": site.name,
    "url": `${site.url}/`
  }
};

export const homeSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LegalService",
      "@id": `${site.url}/#organization`,
      "name": site.name,
      "url": `${site.url}/`,
      "logo": `${site.url}/assets/logo.png`,
      "image": `${site.url}/assets/owner.jpg`,
      "description": "Technology & Privacy Law Practice. Practical, strategic advice for growing companies and public agencies navigating emerging technologies and regulatory risk.",
      "address": postalAddress,
      "founder": {
        "@type": "Person",
        "name": site.founder.name,
        "jobTitle": site.founder.role
      },
      "email": site.email,
      "areaServed": "Washington State"
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      "url": `${site.url}/`,
      "name": site.name
    }
  ]
};

export const servicesSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  itemListElement: services.map((service, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: service.title.en,
  })),
};
