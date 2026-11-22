import { site } from './site';
import { services } from './services';

/** Plain-text overview served at /llms.txt. */
export const crawlerOverview = `# ${site.name}

> A Seattle, Washington law practice advising technology companies and public agencies on technology law, AI governance, privacy, cybersecurity, technology contracts, and related legal risk.

Founder: Ndiabou “Jabu” Diagana. The attorney's background spans law, technology, business, and government. The firm also offers reduced-fee estate planning and community services in Washington.

## Official pages

- [Home](${site.url}/): Firm overview and practice focus.
- [Attorney](${site.url}/attorney/): Attorney biography, education, credentials, and experience.
- [Services](${site.url}/services/): ${services.map(service => service.title).join('; ')}.
- [Community](${site.url}/community/): Reduced-fee estate planning and community services.
- [Insights](${site.url}/insights/): Upcoming article topics. The listed articles are currently marked Coming Soon.
- [Contact](${site.url}/contact/): Contact and consultation information. Online forms do not currently deliver messages.

## Additional resources

- [Sitemap](${site.url}/sitemap.xml)
- [Terms and Privacy Policy](${site.url}${site.termsUrl})

Website information is general information, not legal advice. Contacting the firm does not create an attorney-client relationship.
`;
