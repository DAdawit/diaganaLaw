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
} as const;

export const emailHref = `mailto:${site.email}`;
export const locationLabel = `${site.address.city}, ${site.address.region}`;
export const navigation = [
  ['/', 'Home'], ['/attorney', 'Attorney'], ['/services', 'Services'],
  ['/community', 'Community'], ['/insights', 'Insights'], ['/contact', 'Contact'],
] as const;
