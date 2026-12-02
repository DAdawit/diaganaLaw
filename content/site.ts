/** Edit shared firm/contact details here. Placeholder booking/phone values are retained. */
export const site = {
  name: 'Diagana Law PLLC',
  founder: { name: 'Ndiabou “Jabu” Diagana', role: 'Founder & Attorney' },
  url: 'https://diaganalaw.com',
  email: 'hello@diaganalaw.com',
  phone: { label: '(206) 555-0134', href: 'tel:+12065550134' },
  bookingUrl: 'https://calendly.com/',
  address: { city: 'Seattle', region: 'WA', country: 'US' },
  termsUrl: '/Terms%20and%20Privacy%20Policy.docx',
  social: {
    linkedin: 'https://www.linkedin.com/',
    whatsapp: 'https://wa.me/12065550134',
    facebook: 'https://www.facebook.com/',
  },
} as const;

export const emailHref = `mailto:${site.email}`;
export const locationLabel = `${site.address.city}, ${site.address.region}`;
export const navigation = [
  ['/', { en: 'Home', fr: 'Accueil' }],
  ['/attorney', { en: 'Attorney', fr: 'Avocate' }],
  ['/services', { en: 'Services', fr: 'Services' }],
  ['/community', { en: 'Community', fr: 'Communauté' }],
  ['/insights', { en: 'Insights', fr: 'Analyses' }],
  ['/contact', { en: 'Contact', fr: 'Contact' }],
] as const;
