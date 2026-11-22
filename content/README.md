# Editing website content

Update text in these TypeScript files. Page components control layout; content files control wording. Keep property names intact and change the quoted values. Use plain text (`&`, not `&amp;`); React safely escapes it. Save the file to see changes in the local preview, then rebuild before deployment.

| File | What to edit |
| --- | --- |
| `site.ts` | Contact details, booking URL, production domain, legal document link, navigation labels |
| `home.ts` | Hero copy, firm introduction, focus-area headings, promises, closing invitation |
| `attorney.ts` | Biography, education, awards, portrait description, closing invitation |
| `services.ts` | Shared service catalog, descriptions, short labels, stable IDs, municipal topics |
| `services-page.ts` | Services page hero and closing invitation |
| `community.ts` | Estate-planning introduction, services/topics, process, request copy, disclaimer |
| `insights.ts` | Hero, topic filters, article cards, coming-soon labels, closing invitation |
| `contact.ts` | Contact introduction, confidentiality notice, scheduling copy, form options |
| `shared.ts` | Repeated buttons and form labels, form status message, header/footer, accessibility text |
| `seo.ts` | Search titles, descriptions, social-image description |
| `structured-data.ts` | Search-engine facts; shared service/contact facts are imported automatically |
| `crawler-overview.ts` | Plain-text overview at `/llms.txt` |

For example, edit `contactContent.hero.title` in `contact.ts` to change “Let's talk.” All booking buttons use `sharedContent.actions.bookConsultation`; their destination comes from `site.bookingUrl`.

The attorney biography, home promises, community topic lists, and insights filters/articles are arrays. You can add, remove, or reorder those entries without editing page components. An insight's `id` must match a filter's `id`; `all` is reserved for the complete list. Insight icons use existing service IDs. Service IDs also form public anchor links: keep them stable when updating a service title.

Long text can be kept on one line. Escape double quotes inside double-quoted values as `\"`, or use a template string where appropriate. Some labels contain intentional spaces around inline links; preserve those spaces. Text is plain text, so HTML tags will display literally.

`structured-data.ts`, `seo.ts`, and `crawler-overview.ts` describe content for search engines and crawlers. Review their editorial summaries when making substantive changes to biography or practice claims. Shared contact details and the service list already update automatically.

Run `npm run typecheck` and `npm run build` after editing. In environments where Turbopack cannot access its required local port, use `npm run build -- --webpack`.
