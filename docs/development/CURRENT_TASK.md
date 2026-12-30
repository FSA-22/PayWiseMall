# PayWise Mall — Current Engineering Task

**Status:** Home, Products, About, Blog listing, shared frontend Button and Card systems, and header corrections implemented; Blog uses the supplied desktop screenshot with image assets outstanding

**Last updated:** 29 December 2026

## Objective

Implement public pages against their approved designs without redesigning the product or replacing the existing Next.js architecture. Home, Products, About, and the Blog listing are implemented; supplied screenshot assets and other data/integration constraints remain documented below.

## Completed

- Implemented against Figma’s `Landing Page` desktop frame (`1110:12146`, approximately 1444 × 6507) and `Landing Page Mobile` frame (`2644:65534`, 390 × 5297).
- Refined the hero, vendor promotion, About, vendor showcase, testimonials, app promotion, FAQ, newsletter, and footer for responsive layout and accessibility.
- Added Home metadata, canonical URL, Open Graph, Twitter Card, and robots metadata using the shared site URL.
- Added transparent WebP derivatives for the three Home illustrations while preserving their SVG sources. Source-to-WebP sizes are approximately 5.46 MB → 119 KB, 372 KB → 115 KB, and 526 KB → 57 KB.
- Replaced unsupported vendor figures and nonfunctional newsletter, vendor-registration, app-store, and social actions with clear unavailable states.
- Preserved local vendor favorites and existing routes/components where they work.
- Implemented `/products` from the screenshot’s section structure with responsive mobile/tablet behaviour.
- Added Products page metadata, canonical and social metadata, semantic sections, category browsing, and explicit sample-content notice.
- Did not publish screenshot-specific sample products, prices, stock, brands, or promotions as real marketplace data.
- Refactored Products into reusable sections, product/category/brand/promotion cards, typed sample catalogue data, and interactive local search/category/price sorting.
- Sample product, brand, availability, rating, sold-count, and campaign fields are visibly identified as demo content; no purchase or payment actions are provided.
- Repaired and completed the shared Tailwind theme tokens: added a full gray scale, semantic light/dark surface and status colors, typography and microcopy sizes, and complete palette mappings while preserving the PayWise brand swatches.
- Established `frontend/src/components/ui/button.tsx` as the single shared action/link button implementation with typed variants (`primary`, `secondary`, `outline`, `ghost`, `destructive`, `link`), five sizes, semantic color schemes, responsive width options, icon support, and accessible loading/disabled states. Migrated button-style navigation and existing button controls to it, and removed the obsolete global `btn*` utilities and unused `IconButton`.
- Established `frontend/src/components/ui/card.tsx` as the composable Card foundation with token-based surfaces, vertical/horizontal layouts, spacing/padding and overflow controls, CardHeader/Title/Description/Action/Media/Content/Footer slots, CardBadge tones, and an accessible CardProgress indicator. Migrated ProductCard, PromotionCard, BrandCard, VendorCard, BlogArticleCard, the About contact panel, and MarketplaceHighlights. Reused one semantic color mapping for product/category/promotion preview surfaces; category choices remain standard Buttons and the decorative testimonial frame remains specialized.
- Corrected header navigation targets and semantics; changed the location selector lookalike to a static display, made the mobile drawer token-backed and keyboard-accessible, and wired header search into the existing demo-only Products filters. Unavailable cart, vendor registration, and app downloads remain explicitly unavailable.
- The old drawer already had `bg-white`, but on the light page it blended into the surrounding white surface without a border or shadow. The outside-click scrim was also only 56.8px tall: `h-full` on a fixed element nested under the fixed, `backdrop-blur` header resolved to the header height. It now uses `h-dvh` so the scrim covers the viewport and receives outside clicks below the header.
- Did not add TopSellingCard or SavingsCard: current product collections already compose ProductCard, and there is no approved savings-card design/data flow to present.
- Fixed the Next font-variable collision by assigning distinct Inter and JetBrains Mono variables; Inter remains the selected UI font because local Aeonik assets are unavailable.
- Migrated public Home and Products components away from raw hex colors and repeated custom pixel font sizes to shared theme utilities, and added reduced-motion handling for the shake utility.
- Implemented `/about` as modular page sections for the hero, platform story, services, brands, vendor story, verified platform highlights, contact, and newsletter.
- Added About page canonical, Open Graph, Twitter, description, and indexing metadata. The service selector is an accessible keyboard-operable tab list.
- Replaced screenshot filler copy and unsupported business metrics with facts confirmed in the product overview and engineering constitution. Contact and newsletter controls remain visibly unavailable because no submission service or official contact details are present.
- Reused the existing vendor-promotion photograph for the vendor story. Marked unavailable About photography, brand logos, service-panel image, and newsletter illustration as pending instead of extracting them from the screenshot or substituting unrelated artwork.
- Implemented `/blog` as a modular, responsive listing from the user-provided `Blog.png` desktop screenshot; no separate mobile screenshot or Figma node inspection was available for this page.
- Added typed editorial preview data, reusable article cards, featured topics, accessible local search/category filters, and useful marketplace-grounded copy in place of screenshot filler text.
- Added Blog canonical, Open Graph, Twitter, description, and robots metadata. Article-detail routes, author/date/engagement claims, and unavailable newsletter submission are not invented or represented as functional.
- Blog header, featured/list thumbnails, and newsletter illustration are labeled placeholders pending source assets.

## Verified public-page inventory

- Home: implemented in this task.
- Products: Figma `Products – Hi-Fi page` (`2276:47640`) implemented using the verified screenshot; real catalogue and campaign data remain unavailable.
- About Us: `/about` implemented from the user-provided desktop screenshot for Figma node `2276:47685`; mobile/tablet behaviour is a responsive adaptation because no mobile screenshot was supplied. Figma MCP metadata access was blocked by the Starter-plan tool-call limit, so the node's Figma structure and assets could not be retrieved.
- Blog: `/blog` implements the user-provided desktop screenshot structure with responsive adaptation; the separate mobile design and original image assets remain unverified/unavailable.
- The complete inventory of public designs (including product details and vendor information/registration) was not verified. Figma MCP requests reached the Starter-plan tool-call limit before further inspection.

Next public-page order: product details, then blog articles and vendor information/registration when their Figma designs and required data/flows have been verified.

## Open constraints and known differences

- The mobile Home design shows product cards and prices, whereas the current page has the existing vendor showcase. No verified product catalogue contract is available, so product details and prices have not been fabricated.
- Products catalogue, prices, stock, brands, and campaign content are mock previews only because no verified catalogue or campaign data source exists. They must be replaced with approved data before the page is presented as live inventory.
- The About screenshot's four hero photos, service detail image, eight brand logos, and newsletter mailbox illustration were not supplied as separate assets; clearly labelled placeholders remain until the approved assets are attached. The existing local vendor-promotion image is used for the vendor story.
- Official About contact details and working contact/newsletter submission services are unavailable, so those controls remain disabled and are not represented as functional.
- The About mobile design frame was not provided, and the Figma MCP could not be used because its Starter-plan tool-call limit was reached. Mobile behaviour is an adaptation of the supplied desktop screenshot and established design tokens, not a verified mobile-frame match.
- The Product page uses the shared design tokens in `frontend/src/app/globals.css`; Figma photography and other product imagery are not present in the local asset library, so product and campaign visuals currently use icons.
- The Blog screenshot's header photo, two featured-topic thumbnails, article thumbnails, and newsletter mailbox illustration were not supplied as separate files. The listing uses clearly labeled placeholders; provide the approved original assets to complete visual matching. Blog copy is presented as editorial previews, and no article detail routes currently exist.
- Aeonik is used in Figma, but no local Aeonik font assets were found; Inter remains the global font until an approved Aeonik font asset is available.
- Vendor registration, newsletter submission, and app-store/social destinations have no working route/service in this repository and are visibly unavailable.
- `NEXT_PUBLIC_SITE_URL` currently falls back to the user-approved placeholder `https://paywisemall.example`. Configure the production origin before deployment.
- Tablet behaviour is responsive adaptation because no tablet Home frame was verified.

## Verification recorded

- `npm.cmd run lint -- .` (from `frontend`) — passed.
- `.\node_modules\.bin\tsc.cmd --noEmit` (from `frontend`) — passed.
- `npm.cmd run build` (from `frontend`) — passed; 17 static pages generated.
- Home browser visual inspection at mobile (390px viewport) and desktop (1440px viewport) — no horizontal overflow observed; page content and images rendered. The dev browser reported blocked HMR websocket requests because `127.0.0.1` is not in Next.js `allowedDevOrigins`; this did not block page rendering.
- Products refactor: targeted ESLint, frontend TypeScript check, and production build passed on 23 December 2026; the final category-label lookup adjustment subsequently passed targeted ESLint and TypeScript checks.
- Products browser check: mobile (390px), tablet (768px), and desktop (1440px) had no horizontal overflow; sample category filter reduced results to 5 and searching “camera” reduced them to 1.
- Shared theme update: frontend ESLint, TypeScript check, and production build passed; Home and Products rendered at 390px, 768px, and 1440px with no horizontal overflow.
- About page: frontend ESLint, TypeScript check, and production build passed; browser checks at 390px, 768px, and 1440px reported no horizontal overflow. The service tab changed selection using ArrowRight; page metadata and the story image rendered.
- Blog page: `npm.cmd run lint`, `.\node_modules\.bin\tsc.cmd --noEmit`, and `npm.cmd run build` passed; the production build generated 17 static routes. Browser checks at 390px, 768px, and 1440px reported no horizontal overflow. Searching “digital storefront” returned the matching preview; selecting “Savings” returned the savings-goal preview.
- Shared Card system: full frontend ESLint, TypeScript check, and production build passed. Browser checks on `/products` at 390px, 768px, and 1440px found no horizontal overflow; a temporary preview verified simple, media/badge, progress, footer/action, horizontal-layout, and light/dark surface behavior. CardProgress exposed its label and 25/100 values; the temporary route was removed after verification.
- Header corrections (29 December 2026): full frontend ESLint, TypeScript check, and production build passed. Browser checks verified the drawer's computed opaque background, focus trap, Escape focus restoration, close-on-navigation, close-button dismissal, and outside-scrim dismissal. The scrim measured 390×844px at a 390×844px viewport. Header search navigated to `/products?search=camera` and displayed one matching sample listing. At 390px, 768px, and 1440px, document `scrollWidth` equalled `clientWidth`.
- The production build now renders `/products` dynamically to read its `search` query parameter; other inspected public routes remained buildable. The build also updated the generated Next.js type references in `frontend/next-env.d.ts`.
- Next.js warned that it ignored `C:\Users\DELL\package-lock.json`, which is outside the repository.

## Next task

Continue with product details or blog articles only after their designs and required data are verified. Request the Blog source images before replacing its labeled placeholders. Do not proceed with authentication or dashboard routes.
