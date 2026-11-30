# ÉVERA — Luxury Wedding Planning & Decoration HTML Template

ÉVERA is a static template for wedding planners, decorators, and event studios. It brings together an editorial website, a consultation flow, and two demonstration dashboards for studio operations and client planning.

## Project metadata

| Item | Details |
| --- | --- |
| Version | 1.0.0, initial handover |
| Template type | Static, multi-page HTML |
| Website pages | 14, plus a separate documentation page |
| Layout | Responsive, with two homepage designs |
| Display preferences | Light and Dark Mode, with LTR and RTL in both |
| Dashboards | Admin and Client previews with fictional browser data |
| Runtime | HTML, CSS, browser JavaScript, and local assets |

## Overview

Use ÉVERA as the frontend for a wedding planning, styling, destination celebration, event management, or private consultation business. The public pages present the studio, services, packages, and Journal. The dashboard previews demonstrate how studio and client workflows can be connected in a future production deployment.

## Key features

- Classic Editorial and Bespoke Wedding Atelier homepages, with gallery, service, and review interactions.
- Services, package comparisons, a consultation customizer, and a searchable Wedding Journal.
- Responsive components, locally hosted typography, and persistent theme and direction preferences.
- Admin demo for weddings, clients, bookings, vendors, content, invoices, analytics, and messaging.
- Client demo for a wedding countdown, checklist, timeline, guests, budgets, installments, documents, and planner conversation.
- Local account forms with registration, sign-in, recovery, and provider demonstrations.
- Editorial 404 template and an invitation-style Coming Soon page with an optional fixed launch date.

## Technology stack

| Technology | Use | Version |
| --- | --- | --- |
| HTML | Semantic pages and native controls | HTML5 |
| CSS | Grid, Flexbox, custom properties, responsive and logical layout | CSS3 and modern CSS features |
| JavaScript | Site behavior, documentation search, and local dashboard records | Browser JavaScript |
| Chart.js | Admin and Client charts | 4.5.1, vendored UMD |
| Lucide and Feather-derived paths | Interface SVG icons | Embedded paths, package version unspecified |
| Tabler Icons | Public footer social SVGs | Embedded paths, package version unspecified |
| Cormorant Garamond and Jost | Locally hosted WOFF2 typography | Font build versions unspecified in the notices |

The static preview works without a package manager, build process, or database.

## Complete page list

| Page | File | Purpose | Preview |
| --- | --- | --- | --- |
| Home Page 1 | `index.html` | Classic editorial homepage with a cinematic hero, service showcases, a gallery lightbox, and testimonials. | [Preview](index.html) |
| Home Page 2 | `pages/homepage2.html` | Atelier homepage with a service selector, celebration themes, featured work, and package previews. | [Preview](pages/homepage2.html) |
| About Us | `pages/about.html` | Studio story, principles, sample team and milestones, approach, and a consultation invitation. | [Preview](pages/about.html) |
| Services | `pages/services.html` | Service catalogue, destination selector, anchored service details, and expandable FAQs. | [Preview](pages/services.html) |
| Packages | `pages/packages.html` | Essential, Signature, and Prestige tiers, comparison filters, enhancements, and an inquiry customizer. | [Preview](pages/packages.html) |
| Blog | `pages/blog.html` | Wedding Journal with sample stories, category filters, search, pagination, and a newsletter demo. | [Preview](pages/blog.html) |
| Blog Details | `pages/blog-details.html` | Loads an article by slug, with related stories and recovery for an unknown slug. | [Preview](pages/blog-details.html) |
| Contact Us | `pages/contact.html` | Consultation inquiry with package preferences, form validation, consent, and configurable map links. | [Preview](pages/contact.html) |
| Login | `pages/login.html` | Demo sign-in, password visibility and recovery, provider dialogs, and dashboard preview links. | [Preview](pages/login.html) |
| Register | `pages/register.html` | Demo account form with password strength guidance, confirmation, and policy dialogs. | [Preview](pages/register.html) |
| Admin Dashboard | `pages/admin-dashboard.html` | Demo studio operations, analytics, invoices, and locally saved management records. | [Demo preview](pages/admin-dashboard.html) |
| Client Dashboard | `pages/client-dashboard.html` | Demo wedding workspace with a checklist, guest list, budget, timeline, and planner conversation. | [Demo preview](pages/client-dashboard.html) |
| 404 | `pages/404.html` | Editorial error template with recovery links and a safe homepage fallback. | [Preview](pages/404.html) |
| Coming Soon | `pages/coming-soon.html` | Invitation-style announcement with an optional fixed-date countdown and feature labels. | [Preview](pages/coming-soon.html) |

## Project structure

```text
evera/
├── index.html
├── README.md
├── documentation/
│   └── index.html
├── pages/
│   ├── homepage2.html
│   ├── about.html
│   ├── services.html
│   ├── packages.html
│   ├── blog.html
│   ├── blog-details.html
│   ├── contact.html
│   ├── login.html
│   ├── register.html
│   ├── admin-dashboard.html
│   ├── client-dashboard.html
│   ├── 404.html
│   └── coming-soon.html
└── assets/
    ├── css/
    │   ├── style.css
    │   ├── dark-mode.css
    │   ├── rtl-mode.css
    │   ├── cormorant-garamond.woff2
    │   ├── cormorant-garamond-italic.woff2
    │   ├── jost.woff2
    │   └── font-licenses.txt
    ├── images/
    │   ├── evera-logo.svg
    │   ├── auth-google-mark.png
    │   ├── auth-apple-mark.png
    │   └── … page-specific wedding WebP assets
    └── js/
        ├── main.js
        ├── dashboard.js
        └── vendor/
            ├── chart.umd.min.js
            └── chart-license.md
```

Keep the listed paths together. The checkout currently has no sitemap, robots file, or host-specific deployment configuration.

## Getting started

1. Extract the project and open the folder containing `index.html` in VS Code or another editor.
2. Serve the folder with VS Code Live Server or another static server. If Python is installed, this command is an option.

   ```bash
   python -m http.server 8000
   ```

3. For the Python example, open `http://localhost:8000/` and `http://localhost:8000/documentation/`. If you use another server, use its reported origin.
4. Keep the two dashboard previews on the same protocol, host, and port to try shared demo records.

## Customization

| Change | Where to edit |
| --- | --- |
| Logo and studio name | `assets/images/evera-logo.svg`, HTML brand references, titles, metadata, and documentation |
| Brand palette and type | Root CSS tokens and `@font-face` in `assets/css/style.css`, then check dark overrides |
| Photographs | `assets/images/` and page `src`, `srcset`, dimensions, and alternative text |
| Header and footer | Matching markup across the eight public HTML files. Preserve dropdown IDs, relative paths, and mobile controls |
| Services and packages | `pages/services.html`, `pages/packages.html`, and allowlisted inquiry choices in `main.js` |
| Journal stories | The `journalArticles` array in `assets/js/main.js`. Keep public slugs unique |
| Contact and social details | `pages/contact.html` and the public footers. Replace demo text, social placeholders, and policy copy with verified content |
| Dashboard data | `seed()` and client `initialState()` in `assets/js/dashboard.js`. Preserve related identifiers and reset the affected demo through Settings to view seed edits |

## Global CSS system

- [style.css](assets/css/style.css) contains fonts, tokens, layout and typography, reusable buttons, forms, navigation, and scoped page styles.
- [dark-mode.css](assets/css/dark-mode.css) changes semantic colors and selected components under `[data-theme="dark"]`.
- [rtl-mode.css](assets/css/rtl-mode.css) mirrors layout and directional icons while preserving the reading order of English copy and values.

Global tokens affect the entire template. Use a page-scoped override for a change to one layout.

## JavaScript functionality

- [main.js](assets/js/main.js) applies shared preferences and manages public navigation, carousels, gallery, package and service controls, Journal routing, validation, the launch countdown, and documentation interactions.
- [dashboard.js](assets/js/dashboard.js) initializes dashboard modules, local records, search, charts, tables, calendars, dialogs, notifications, messaging, and exports. Dashboard changes stay in the preview environment and do not publish changes to the public HTML or Journal.

## Admin Dashboard

The studio workspace covers Overview, Wedding Management, Client Management, Bookings, Vendors, Services, Packages, Decor, Payments & Invoices, Gallery, Blog, Messages, Reports & Analytics, and Settings. Review a wedding calendar, filter sample records, print a demo invoice, or export CSV data. Fictional records persist under `evera-admin-demo-v1`. [Open Admin demo](pages/admin-dashboard.html)

## Client Dashboard

The Wedding Suite includes My Wedding, Checklist, Timeline, Vendors, Decor & Themes, Guest List, Budget, Payments, Documents, Messages, Notifications, Profile, and Settings. The wedding date, ceremony, client timezone, and studio records come from the scoped demo wedding. Clients can edit personal records and send local requests. The scope is `CL-001` and `W-001`, and personal data uses `evera-client-demo-v1`. [Open Client demo](pages/client-dashboard.html)

## Dark Mode and RTL

The theme control sets the root `data-theme` and stores the selected value in `evera-theme`. With no saved choice, it follows the system color scheme. The direction control sets root `dir` and stores `evera-direction`. Preferences apply across pages on the same origin. To localize the site, provide translated text and set the correct language independently.

## Authentication and backend integration

| Area | Current status | Production requirement |
| --- | --- | --- |
| Authentication and providers | Login, registration, reset, Google, and Apple interactions are demos | Secure identity, hashed passwords where applicable, verified email, expiring reset tokens, protected sessions, OAuth configuration, and server-side roles |
| Payments | Sample invoices, recorded receipts, and installment display | Secure gateway, validated callbacks, server reconciliation, and authorized invoice access |
| Messaging and bookings | Browser-only demo threads and records | Durable storage, authenticated messaging, and server-authorized operations |
| Documents | Local previews and generated sample downloads | Private storage, validated uploads, and per-document authorization |
| Consultation | Local validation with an empty `data-contact-endpoint` | HTTPS endpoint, multipart POST, 2xx response, consent, validation, and CORS for a different origin |
| Newsletter and notifications | Journal email validation demo. Coming Soon has no signup | Configure the chosen mailing and consent workflow before collecting addresses |
| Maps and external calendar | Empty HTTPS map attributes. The internal demo calendar has no external sync | Set verified embed and directions URLs and connect a calendar provider if needed |

Browser data and client filtering are for preview. Production APIs and dashboard routes must enforce access on the server.

## Deployment

1. Publish the folder structure to a static host, preserving `assets/`, `pages/`, `documentation/`, and the root `index.html`. Include `README.md` if its documentation link will be served.
2. Configure the intended host and HTTPS. Replace placeholders in business content, policy copy, structured data, and Open Graph images.
3. Configure the host to return **HTTP 404** with the [error template](pages/404.html). Insert a base element before relative assets in the deployed error document. Use `/pages/` at the site root or the real prefix followed by `/pages/` for a subdirectory.
4. Set a real time with seconds and a UTC offset or `Z` in `data-launch-at` to start the [Coming Soon countdown](pages/coming-soon.html). The handover value is empty.
5. Verify assets, navigation, preferences, dashboard routes, consultation behavior, and a deeply nested missing URL on the deployed host. Add a sitemap, robots policy, and canonical URLs after the domain is known.

See the [hosting guide](documentation/index.html#hosting-deployment) and [custom 404 guide](documentation/index.html#custom-404) for provider references and relative path examples.

## Browser compatibility

Documentation checks ran in Chrome 158.0.8127.37 across 11 viewport widths from 320px through 1920px, in both themes and both directions. Edge 158.0.4370.45 passed a tablet check for the drawer, search, and preference controls. Chrome also verified the native guide links and troubleshooting disclosures with JavaScript disabled.

Current Firefox and Safari are intended targets and remain to be verified. Test your production content and integrations in the browsers and assistive technologies you support.

## Accessibility and performance

The template uses visible focus, labeled controls, semantic headings, alternative text, reduced-motion preferences, and readable chart summaries. The accessibility target is WCAG 2.1 AA, with a formal audit to be done for the production implementation. Locally hosted fonts, WebP variants, reserved image dimensions, lazy loading, and deferred dashboard scripts support efficient loading.

Suggested production targets are Lighthouse Performance 90 or higher, LCP at most 2.5 seconds, CLS at most 0.1, and INP at most 200ms. These are targets for measurement. [WCAG 2.1](https://www.w3.org/TR/WCAG21/) · [Core Web Vitals](https://web.dev/articles/vitals)

## Documentation

[Complete Documentation](documentation/index.html) covers installation and the full page directory, brand customization, responsive layouts, dashboards and charts, integrations, deployment, accessibility, and troubleshooting. It includes search, code and color copy controls, and a mobile guide drawer.

## Credits

| Resource | Use and license |
| --- | --- |
| Cormorant Garamond and Jost | Local heading and body fonts under SIL OFL 1.1. [Bundled font notices](assets/css/font-licenses.txt) |
| Lucide and Feather-derived paths | Local interface SVGs. Preserve Lucide ISC and Feather MIT notices in [style.css](assets/css/style.css). [Upstream license](https://lucide.dev/license) |
| Tabler Icons | Public footer social marks under MIT. [Upstream license](https://github.com/tabler/tabler-icons/blob/main/LICENSE) |
| Chart.js 4.5.1 | Dashboard chart bundle under MIT. [Bundled license](assets/js/vendor/chart-license.md) |
| Google and Apple marks | Local account demo assets. Review [Google Identity branding](https://developers.google.com/identity/branding-guidelines) and [Sign in with Apple guidance](https://developer.apple.com/design/human-interface-guidelines/sign-in-with-apple). |
| Wedding photography | The 404 entrance and Coming Soon reception images were generated with ImageGen. Verify provenance and commercial permissions for the wider collection and any replacement images. |

## License

The checkout contains license notices for bundled third-party resources. The template owner must issue the template’s own distribution license. Commercial redistribution rights for imagery and provider marks require separate verification.

## Changelog

**1.0.0 · Initial handover.** Two homepage designs, 14 template pages, two demonstration dashboards, shared theme and direction controls, and the documentation and README. A publication date has not been assigned.

## Support

A verified support contact must be added before distribution. When reporting an issue, include the page, browser and version, device or viewport, steps, expected result, actual result, and a screenshot or first relevant console error when helpful.

## Important notes

- This package is a frontend template. Use fictional data in account and dashboard demos.
- Real identity, bookings, payments, messaging, and private files require production services and server-side permissions.
- Verify production configuration, business details, policies, and asset permissions before launch.
