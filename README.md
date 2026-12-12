# Digital Core · Naveenkumar P

An engineering portfolio built with the Next.js App Router, TypeScript, React Three Fiber, Three.js and GSAP. The project exports static HTML for each case study and the homepage.

## Local development

Use Node 22 LTS and npm. Run `npm ci`, then `npm run dev`. Open http://localhost:3000. Run `npm run lint`, `npm run typecheck` and `npm run build` before publishing. The production site is generated in `out/`.

## Content updates

Edit the named exports in `data/portfolio.ts`. To add a case study, add a project with a unique URL-safe slug and its supported details. The route and sitemap use this collection. Add original images to `public/media/` and use root-relative paths. Update the profile photograph and résumé paths in the profile entry. Use a searchable PDF. Add a certificate to the certificates collection and supply its image and verification link where available. Review CONTENT_REVIEW.md before changing disputed entries.

## Hosting

See DEPLOYMENT.md for public hosting, Docker and custom domains. Set NEXT_PUBLIC_SITE_URL before building for a different origin.

## V3 reference-based edition

This edition adapts MIT-licensed technical code from the original Giats repository. See reference/NOTICE.md and reference/LICENSE. The V2 Flux source is preserved as a prior release and Git backup branch. The current package contains the V3 implementation and its original visual assets.

### V5 contact form activation
Create a Formspree account and form, verify naveenkumar.p2024aids@sece.ac.in as the recipient, copy the public form endpoint, and set NEXT_PUBLIC_FORMSPREE_ENDPOINT in .env.local before building. Enable provider spam filtering and confirm the email field is used for Reply-To. Run npm run build and publish the out directory. Submit an authorized test and check receipt in the inbox. Without an endpoint the form explicitly reports that delivery is not configured and never claims success.
