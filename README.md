# Diagana Law

For client editing, build, and cPanel deployment instructions, see [CLIENT-GUIDE.md](CLIENT-GUIDE.md).

Next.js App Router project with React, TypeScript, and locally compiled Tailwind CSS. The existing six-page site's content, branding, assets, and interactions have been migrated into React components.

## Development

Use Node.js 20.9 or newer and npm.

```sh
npm ci
npm run dev
```

Open http://localhost:3000.

```sh
npm run typecheck
npm run build
```

## Structure

- `app/`: Home, Attorney, Services, Community, Insights, and Contact routes, metadata, shared layout, and styles.
- `components/`: Shared navigation/footer, service cards/icons, form feedback, and animation/filter effects.
- `content/`: Shared firm configuration, service catalog, and structured data.
- `public/`: Images and the downloadable terms/privacy document.
- `next.config.ts`: Static export configuration with directory-based URLs and unoptimized images.

Next.js serves the current site from `app/` and `public/`. Legacy HTML, CSS, JavaScript, and duplicate assets have been removed from the working tree.

Tailwind 3 preserves the original CDN site's utility styling and typography plugin. Fonts continue to load from Google Fonts in the browser; builds do not require fetching fonts.

## Existing content and integration limitations

Contact and community forms have no delivery service configured. The migrated forms retain entered data and explicitly report that no message was sent. Connect a server-side delivery service before enabling online submissions. The existing Calendly link, phone number, and coming-soon articles remain as supplied and should be replaced with final details before launch.

Run `npm run build` and deploy the generated `out/` directory to your static host. Set the hosting build command to `npm run build` and the publish directory to `out`. Pages export as directories (for example, `out/attorney/index.html`) so direct visits work on hosts supporting directory index files. No Node.js server is required; `next start` is not used for static exports.

For a local preview, run `python3 -m http.server 3000 --directory out` after building.

Next.js server redirects are unavailable in a static export. Configure redirects from legacy URLs such as `/attorney.html` to `/attorney/` in your hosting provider if needed. This configuration does not publish the site.

## SEO and crawler discovery

Page titles and descriptions are editable in `content/seo.ts`; `lib/seo.ts` builds metadata and canonical URLs. The production domain is `https://diaganalaw.com`; update `content/site.ts` if the domain changes. Metadata, structured data, sitemap, robots, and llms.txt use that shared value.

The static build includes:

- `out/sitemap.xml`: All six canonical page URLs, generated from the SEO page list.
- `out/robots.txt`: Allows all crawlers to access public content and points to the sitemap. This includes search and AI crawlers, including training crawlers; it does not selectively exclude any crawler.
- `out/llms.txt`: A supplementary plain-text overview and links for AI tools. This is not a guarantee that a provider will read or index the site.

After deployment, verify these files are publicly accessible and submit `https://diaganalaw.com/sitemap.xml` in Google Search Console and Bing Webmaster Tools. Hosting-level bot blocking or authentication can still prevent discovery. Keep the site summary current when content changes. Placeholder phone numbers are omitted from structured data; replace the visible placeholder contact details before launch.

## Content maintenance

- `content/site.ts`: firm identity, production URL, email, phone, location, booking link, terms document, and shared navigation. Edit contact details here once; pages, header/footer, forms, and structured data use these values.
- `content/services.ts`: the eight services, stable anchor IDs, short navigation labels, descriptions, and optional topic lists. Home cards, service detail cards, navigation chips, and service JSON-LD all use this catalog. Keep IDs stable to preserve existing deep links.
- `content/structured-data.ts`: readable structured data composed from the shared site and service modules; `components/json-ld.tsx` serializes it safely.
- `components/service-cards.tsx` and `service-icon.tsx`: shared service presentation and icons. Add a matching icon when adding a new service ID.
- `content/seo.ts`: page titles and search/social descriptions; `content/crawler-overview.ts`: crawler overview. Metadata and route components render these values.
- `content/home.ts`, `attorney.ts`, `services-page.ts`, `community.ts`, `insights.ts`, and `contact.ts`: page-specific copy grouped by section.
- `content/shared.ts`: shared buttons, form labels/messages, accessibility labels, header/footer copy, and disclaimer.
- `app/**/page.tsx`: section composition and styling; editable text comes from content modules.

See `content/README.md` for editing examples and collection guidance.


## Animation

`components/site-motion.tsx` wraps each route and owns Framer Motion hero entrances, viewport reveals, staggered cards, and scroll progress. After hydration, scroll targets wait at zero opacity and a 36px offset until they enter the viewport, then reveal over 0.85 seconds. Cards are observed individually; tall parent sections do not hide their card grids. Targets animate once per route visit. Route changes, streamed content, keyboard focus, and cleanup are handled explicitly.

Reduced-motion preferences intentionally disable entrances. Content remains visible without JavaScript and when printed. Existing `hero-in`, `reveal`, and `reveal-stagger` classes mark targets; hover styling stays in `app/globals.css` and navigation/filter behavior stays in `components/site-effects.tsx`.

Preview the live app with `npm run dev` at http://localhost:3000. If Turbopack cannot bind its build-time port in a restricted environment, `npm run build -- --webpack` produces the same static export with webpack.

## Audit and verification

The November 22, 2026 audit consolidated repeated page heroes and consultation sections, removed unused diagram CSS and hidden SVG markup, and consolidated founder/address structured data. TypeScript now rejects unused imports, locals, and parameters.

Responsive checks cover all six pages at 320, 390, 768, 1024, and 1440 pixels, plus the mobile menu at 667 × 375. Interaction checks cover navigation, keyboard focus and the skip link, insight filters, both forms, service anchors, back-to-top, disclaimer navigation, document download, reduced motion, and content without JavaScript. Testing uses desktop Chromium with emulated mobile viewports; it is not physical iOS/Android testing.

Forms still have no delivery backend and explicitly report that nothing was sent. The generic booking URL and placeholder telephone number require real business details before launch. External fonts and the remote contact background image depend on third-party availability.
