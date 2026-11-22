# Diagana Law — Website Owner’s Guide

**Prepared for:** Diagana Law PLLC\
**Updated:** November 22, 2026\
**Covers:** Project overview, content editing, building, cPanel deployment, and ongoing maintenance.

The normal update process is:

**Edit the content → preview locally → build the website → upload the complete build → check the live site.**

Keep the editable project on your computer or in a private source repository. The hosting account receives the generated website files inside `out/`.

## 1. Project overview

This is a six-page website presenting Diagana Law’s technology-focused legal practice, attorney background, services, community work, and contact options.

| Page | Address | Purpose |
| --- | --- | --- |
| Home | `/` | Introduces the firm, experience, services, and client commitments |
| Attorney | `/attorney/` | Presents the attorney’s biography, education, credentials, and awards |
| Services | `/services/` | Describes eight practice areas, with links to individual service cards |
| Community | `/community/` | Explains estate planning, community education, and reduced-fee consideration |
| Insights | `/insights/` | Displays upcoming article topics with category filters |
| Contact | `/contact/` | Provides contact information, consultation links, and an inquiry form |

The website includes responsive layouts, mobile navigation, entrance and scroll animations, a scroll progress indicator, back-to-top navigation, keyboard focus support, reduced-motion support, downloadable terms/privacy information, and search-engine metadata.

### How the website is built

| Technology | Role |
| --- | --- |
| Next.js and React | Page structure, shared components, and navigation |
| TypeScript | Checks that content and code are used correctly |
| Tailwind CSS and shared CSS | Layout, typography, colors, and responsive styling |
| Framer Motion | Entrance and scroll animations |
| Static export | Produces HTML, CSS, JavaScript, images, and navigation data for hosting |

There is no CMS or administrator editing screen. Text is edited in the supplied content files. There is no database or login system in this project.

The project is already configured with `output: 'export'`, `trailingSlash: true`, and unoptimized images. Its production build can be served as static files. Node.js is needed on the computer that builds it; a running Node.js application is not required on cPanel. This follows the [Next.js static export workflow](https://nextjs.org/docs/app/guides/static-exports).

### Current limitations to resolve before launch

- **Forms do not send messages.** Both forms validate entries and show an explicit message that nothing was sent. A developer must connect a delivery service or separate backend before online submissions can be enabled. Creating a cPanel email account alone does not connect the forms.
- **The booking destination is currently the generic Calendly homepage.** Replace it with the firm’s actual booking URL.
- **The phone number is a placeholder.** Update both its visible label and telephone-link value.
- **Insights are coming-soon cards.** Editing a card does not create a full article page. Publishing full articles requires additional development.
- **External resources require internet access.** Fonts load from Google Fonts, and the Contact page uses a remote background image. Local logo and portrait files are included in the build.

## 2. What is in the project

| Location | Contents | When you should edit it |
| --- | --- | --- |
| `content/` | Page wording, shared contact details, labels, SEO text, and service data | Most text updates |
| `public/` | Images and the downloadable terms/privacy document | Replacing images or documents |
| `app/` | Page layouts, shared styles, and generated crawler routes | Developer-led design or functionality changes |
| `components/` | Reusable navigation, page sections, cards, forms, and animations | Developer-led functionality changes |
| `lib/` | Metadata-building helpers | Usually no client changes needed |
| `package.json` and `package-lock.json` | Build commands and dependency versions | Dependency maintenance |
| `next.config.ts` | Static-export configuration | Hosting architecture changes |
| `out/` | Generated production website | Upload its contents after a successful build |
| `.next/`, `node_modules/`, `*.tsbuildinfo` | Local build, dependency, and cache files | Generated automatically; do not upload |

Keep separate backups of the current editable source and each deployed build.

## 3. Find the text you want to change

All paths below are relative to the project folder.

| File | Editable content |
| --- | --- |
| `content/site.ts` | Firm name, founder, domain, email, phone, booking URL, location, document URL, navigation |
| `content/home.ts` | Homepage headings, introduction, experience labels, promises, and closing invitation |
| `content/attorney.ts` | Attorney biography, credentials, awards, portrait description, and page headings |
| `content/services.ts` | Shared service titles, descriptions, navigation labels, IDs, and optional topic lists |
| `content/services-page.ts` | Services page introduction and closing invitation |
| `content/community.ts` | Community copy, estate-planning topics, process, request labels, and disclaimer |
| `content/insights.ts` | Article-preview cards, filters, coming-soon labels, and page copy |
| `content/contact.ts` | Contact introduction, confidentiality notice, scheduling text, and form options |
| `content/shared.ts` | Repeated buttons, form messages, header/footer copy, accessibility labels, and disclaimer |
| `content/seo.ts` | Search titles, descriptions, and social-image description |
| `content/structured-data.ts` | Structured facts supplied to search engines |
| `content/crawler-overview.ts` | The plain-text overview published at `/llms.txt` |

### Basic editing rules

Use a plain-text code editor. Change the wording inside quotes while preserving property names, brackets, commas, and imports.

For example, in `content/contact.ts`, this existing section:

```ts
"hero": {
  "eyebrow": "Contact",
  "title": "Let's talk.",
  "description": "Tell us briefly about your organization and what you need help with."
},
```

can become:

```ts
"hero": {
  "eyebrow": "Contact",
  "title": "How can we help?",
  "description": "Tell us about your organization and the legal support you need."
},
```

Use ordinary characters such as `&`; do not type `&amp;`. If you need double quotes inside a double-quoted value, escape them:

```ts
"title": "Meet Ndiabou \"Jabu\" Diagana"
```

These fields contain plain text. HTML such as `<strong>` will display literally. A few inline labels intentionally contain a space before or after the words; preserve those spaces around adjacent links.

### Change email, phone, location, or booking details

Open `content/site.ts`. Its shared values feed the pages, header/footer, forms, and relevant metadata.

- Set `email` to the inbox the firm monitors.
- Set `phone.label` to the formatted number visitors should see.
- Set `phone.href` to the same number in international telephone-link form: `tel:` followed by `+`, country code, and digits without spaces.
- Set `bookingUrl` to the complete working booking address, including `https://`.
- Update the city, region, and country under `address` as needed.
- Keep `url` as the intended canonical domain, including `https://` and without a trailing slash.

Changing the domain in this file updates generated canonical URLs and crawler links after rebuilding. Also review editorial text in SEO, biography, and crawler summaries for any outdated location or firm references.

### Update services

Edit `content/services.ts` once to update the homepage cards, detailed Services cards, service navigation chips, and service structured data.

| Field | Meaning |
| --- | --- |
| `id` | Public anchor identifier, such as `privacy-data-governance` |
| `title` | Full service title |
| `label` | Short label used in the Services page navigation |
| `description` | Service description |
| `topics` | Optional list displayed on the detailed service card |

Keep existing IDs stable: other pages and bookmarks may link to them. For example, `/services/#privacy-data-governance` relies on that exact ID. Adding a completely new service also requires a matching icon entry in `components/service-icon.tsx`; ask the developer to handle that small layout update.

### Add or reorder list-based content

The attorney biography, home promises, community topic lists, and insights cards/filters are arrays. Their order controls their display order. Copy an existing entry, retain its structure, and update its values.

For Insights, each current card’s `id` matches a filter ID (`ai`, `public-sector`, or `contracts`). The `all` filter displays every card. Keep card IDs unique in the current implementation; adding multiple articles within one category needs a developer to separate article identity from category filtering. The `icon` value refers to an existing service icon.

### Replace images or the terms document

For replacements using the same filenames:

- Replace `public/assets/logo.png` to change the logo.
- Replace `public/assets/owner.jpg` to change the portrait.
- Replace `public/Terms and Privacy Policy.docx` to update the download.

Keep image proportions similar, and use reasonably compressed files. Update portrait alternative text in `content/home.ts` and `content/attorney.ts` when the subject changes. Review `content/seo.ts` for the social-image description.

If you change a filename or file type, update its references too. For a PDF replacing the Word document, update `site.termsUrl` in `content/site.ts` and the download filename in `content/shared.ts`. Rebuild afterward.

## 4. Set up and preview the website

You need the full source project, a code editor, and Node.js with npm. The project requires Node.js **20.9 or newer**; use a currently supported Node.js release compatible with the project rather than choosing an obsolete version solely because it meets the minimum.

Open a terminal in the project folder—the folder containing `package.json`. Confirm the tools are installed:

```sh
node --version
npm --version
```

Install the recorded dependencies:

```sh
npm ci
```

Run this after obtaining the project for the first time, or when its lockfile changes. Keep `package-lock.json`; it records the dependency versions used by the project.

Start the local preview:

```sh
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). If that port is occupied, use the address printed in the terminal. Saved content changes should appear in the preview. Press **Ctrl+C** in the terminal to stop the server.

This preview is local to your computer; it does not update the public website.

## 5. Check and build a production release

From the project folder, run:

```sh
npm run typecheck
npm run build
```

Proceed only when the commands finish successfully. If a restricted environment reports a Turbopack local-port or process-permission error, use the alternative build command verified for this project:

```sh
npm run build -- --webpack
```

Do not treat that fallback as a fix for content syntax errors. Correct any reported file/line errors first.

The build writes the publishable website into `out/`. The generated folder contains more than HTML: `_next/`, `index.txt`, and `__next...txt` files are part of the working application. Upload **all** generated files, including those navigation-data files.

A shortened example of the output is:

```text
out/
  index.html
  404.html
  _next/
  assets/
  attorney/index.html
  services/index.html
  community/index.html
  insights/index.html
  contact/index.html
  robots.txt
  sitemap.xml
  llms.txt
  Terms and Privacy Policy.docx
  ...additional generated navigation files...
```

Do not edit `out/` to change website copy; the next build replaces it. Always edit the source content and rebuild.

### Preview the production files

If Python is installed, run this from the project folder:

```sh
python3 -m http.server 3100 --directory out
```

On Windows, the equivalent may be:

```powershell
py -m http.server 3100 --directory out
```

Visit [http://localhost:3100](http://localhost:3100), open each page directly, and refresh it. Stop this preview with **Ctrl+C** when finished. Opening `out/index.html` directly as a `file://` URL is not a substitute for a web-server preview.

## 6. Package the release for cPanel

Create a ZIP containing the **contents of `out/`**, so `index.html` sits at the top level of the ZIP. Name each release clearly and retain the previous successful release.

On macOS/Linux, with `zip` installed, this command creates a release archive from the project folder:

```sh
(cd out && zip -r ../diagana-law-deploy.zip .)
```

On Windows PowerShell:

```powershell
Compress-Archive -Path .\out\* -DestinationPath .\diagana-law-deploy.zip
```

If an archive with that name already exists, rename/archive it first or choose a new release filename. The PowerShell command is intended for the generated output; if you later add hidden files locally, confirm that they are included separately.

Alternatively, select everything **inside** `out/` in your file browser and compress those selected items. Inspect the archive before upload: it should contain `index.html`, not an enclosing `out/index.html` path.

Only the built release belongs in the public web folder. Keep the source project, `.git`, `node_modules`, `.next`, local configuration/secrets, and backup archives outside that folder.

## 7. Deploy on cPanel

These steps assume the site is hosted at the root of a domain or subdomain, such as `https://diaganalaw.com/`. The current configuration does not support dropping the site into an arbitrary URL subfolder such as `/law/` without developer changes.

### Confirm the domain and HTTPS

In cPanel, locate the intended domain and confirm its document root. Do not assume every domain uses the primary account’s folder. Ask the hosting provider to confirm DNS and the target directory if unclear. See [cPanel’s Domains documentation](https://docs.cpanel.net/cpanel/domains/domains/).

Confirm the domain has a valid certificate in **SSL/TLS Status**. Depending on the host, AutoSSL may be available or certificate setup may require support. Enable the domain’s **Force HTTPS Redirect** option where available after HTTPS works. See [SSL/TLS Status](https://docs.cpanel.net/cpanel/security/ssl-tls-status/) and [domain settings](https://docs.cpanel.net/cpanel/domains/domains/).

### Upload and extract

1. Back up the currently deployed website and its `.htaccess` before replacing files. Store the backup outside the public document root.
2. Open **File Manager** and navigate to the confirmed document root, commonly `public_html` for the main domain.
3. Choose **Upload**, select the release ZIP, and wait for completion.
4. Return to File Manager, select the ZIP, and choose **Extract** into that document root.
5. Verify that `index.html`, `_next/`, `assets/`, and the page folders are directly inside the document root. If extraction created an extra `out/` folder, move its contents up one level.
6. Delete the uploaded ZIP from the public folder after successful extraction and verification; retain your local release archive.

The upload/extract controls are documented in [cPanel File Manager](https://docs.cpanel.net/cpanel/files/file-manager/).

Do not delete unrelated applications, subdomain directories, `.well-known`, or provider-managed configuration while replacing this website. An old `index.php` or WordPress rewrite rule may take precedence over the static site; have the host remove or adjust only the conflicting settings for this domain.

### Directory routing and optional `.htaccess`

The export supplies separate directory index files, such as `services/index.html`. A server configured to serve `index.html` can open `/services/` directly. Apache’s directory-index and trailing-slash behavior is described in [mod_dir](https://httpd.apache.org/docs/2.4/mod/mod_dir.html).

On an Apache-compatible host that permits these directives, the following can be added to the domain’s `.htaccess`. It is an example for the hosting account, not a file already supplied by this project:

```apache
DirectoryIndex index.html
ErrorDocument 404 /404.html

# Preserve incoming links to the previous HTML website.
RedirectMatch 301 ^/index\.html$ /
RedirectMatch 301 ^/(attorney|services|community|insights|contact)\.html$ /$1/
```

Preserve existing provider/SSL settings and check for conflicting rewrite rules before merging this block. The redirect syntax is documented in [Apache mod_alias](https://httpd.apache.org/docs/2.4/mod/mod_alias.html#redirectmatch); the error-page directive is documented under [ErrorDocument](https://httpd.apache.org/docs/2.4/mod/core.html#errordocument). If your server rejects the directives, restore the prior configuration and ask the host for its equivalent.

Do **not** add a catch-all rule that rewrites every request to the homepage. This export has real page directories and generated data files that must remain independently accessible. The root-domain paths above also need adjustment if a developer later configures subfolder hosting.

## 8. Verify the live deployment

Use the real domain in a fresh browser window and check:

- All six pages load, including when opened directly and refreshed.
- Desktop navigation and the mobile menu work; the menu remains usable in landscape.
- The logo, portrait, styling, and downloadable document appear correctly.
- Service links reach the intended cards, and every Insights filter works.
- Email, telephone, and booking links use the final business details.
- Scroll entrances work when reduced motion is not enabled; the site remains readable when it is enabled.
- The forms continue to show the current honest “not sent” message until a delivery integration is implemented. Do not interpret that as a successful inquiry.
- `/robots.txt`, `/sitemap.xml`, and `/llms.txt` load on the live domain.
- An intentionally nonexistent page returns a not-found response, and old `.html` links redirect if you configured those redirects.
- HTTPS works for the chosen domain and any supported `www` variant.

The source has been tested in Chromium at widths from 320px to 1440px, including mobile landscape and keyboard interactions. Also check the deployed website on an actual phone and your preferred browsers; local tests do not verify the hosting account’s configuration.

## 9. Future updates and rollback

For each update:

1. Back up the source project or commit its current state to your repository.
2. Edit the relevant content file or replace the public asset.
3. Preview, typecheck, and build again.
4. Save a uniquely named release archive.
5. Back up the current deployed release, then upload the complete new build.
6. Recheck the live pages and record the release date.

Keep HTML, JavaScript, CSS, and navigation data from the same build together. Uploading only a changed HTML file can leave the site using incompatible assets. If the host provides an atomic deployment or staging-to-live switch, use it; otherwise publish during a low-traffic period and check immediately afterward. Retain prior hashed assets temporarily if your host uses caching, and have the developer manage cleanup after the new release is stable.

To roll back, restore the previous **complete current-site release** and the matching hosting configuration. Clear relevant hosting/CDN caches after a release or rollback if visitors still receive older files.

## 10. Troubleshooting

| Symptom | What to check |
| --- | --- |
| `npm` is not recognized | Install Node.js/npm, reopen the terminal, and verify their versions |
| `npm ci` fails | Confirm you are in the project folder and have the matching lockfile; check the reported Node/network error |
| Typecheck/build reports a content file | Check the indicated line for a missing comma, quote, bracket, or renamed property |
| Turbopack reports a local-port permission error | Try `npm run build -- --webpack` |
| cPanel still displays the old site | Check the domain’s document root, extra `out/` nesting, old `index.php`, rewrite rules, and caches |
| Homepage works but direct page visits fail | Confirm all page folders were uploaded and the host serves directory `index.html` files |
| Layout is unstyled or navigation fails | Confirm the complete `_next/` directory and generated `.txt` navigation files are present; remove inappropriate catch-all rewrites |
| An image or document is missing | Match the filename, capitalization, and public URL exactly; rebuild after changing source assets |
| cPanel returns 500 after `.htaccess` changes | Restore the previous file and ask the host which directives are supported |
| A content edit does not appear online | Build again, upload the new complete output, and check caches |
| No entrance animation is visible | Check the device’s reduced-motion setting; animations intentionally respect it |
| The form says nothing was sent | This is the current implementation; contact the firm by email until a delivery service is connected |
| Booking opens the Calendly homepage | Replace `site.bookingUrl` with the real scheduling link and rebuild |

## 11. Who maintains what

**The website owner** can update text, review business details, replace same-name images/documents, and approve new releases using this guide.

**The developer** should handle new pages, full articles, form delivery, new service icons, major layout changes, integrations, dependency upgrades, or subfolder hosting.

**The hosting provider** handles account access, DNS guidance, certificates, document roots, server permissions, and any cPanel/Apache configuration restrictions.

Keep access to the domain registrar, cPanel, source repository, and booking account with the firm. The editable source and a recent production release should remain available even if hosting or development providers change.
