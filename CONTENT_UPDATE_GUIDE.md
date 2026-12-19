# Content update guide — Digital Core V6
All collections are centralized in `data/portfolio.ts`. No CMS is required.

## Projects
Append a new Project object to projects, using a unique slug (also the route), title, subtitle, category, summary, problem, solution, method, features, stack, image, imageAlt, year and repo (null if unknown). Optional: demo, completionDate, images, featured, order. Example: copy the existing notes-to-mind-map entry and replace its values with verified details. Set featured: true and order: 1 to prioritize it. Change featuredLimits.projects to change the homepage limit. All projects appear on /projects/ and static case study routes are generated from projects.

## Certificates
Append a Certificate to certificates: unique id, title, issuer, category, date, image, verify (null if unavailable), optional pdf, featured, order. Example: existing dsa certificate. Set featured: true and order as desired. The homepage uses featuredLimits.certificates; /certifications/ lists all. Image should be the certificate or a preview of its PDF; PDF links are optional. Images are contained, not cropped.

## Achievements
Append an Achievement to achievements: unique id, title, date, summary, category, image, certificate (empty string if absent); optional location, photos, featured, order. For multiple photos add photos: ["/media/event-front.webp", "/media/event-team.webp"]. The first is the gallery cover; the preview supports next/previous, swipe and zoom. Set featured and order; adjust featuredLimits.achievements if needed.

## Media and deployment
Place assets in public/media/ and reference /media/filename.webp or .pdf. Use unique names, preserve certificate aspect ratios, optimize large photos, and provide descriptive project alt text. Do not invent links or details.
Run npm ci, npm run dev, npm run typecheck, npm run lint, npm run build. The static export is out/. Publish the generated output using the existing hosting workflow. Keep NEXT_PUBLIC_FORMSPREE_ENDPOINT in .env.production (public endpoint, not a secret). Never force-push.

## V7.1 developer identity
Edit `data/developer.ts` for coding platforms, social destinations, quick links and documented architecture nodes. Add local SVG or official image under `public/brands/`. Counts follow the existing `data/portfolio.ts` arrays. GitHub uses the public REST API with a one-hour session cache; it gracefully reports unavailable data. No fabricated contribution counts are shown.

## V7.2 portrait and compact profile dock
- Edit `heroPortrait.src` in `data/developer.ts` to change only the hero portrait; it defaults to `profile.image` in `data/portfolio.ts`. Store your replacement in `public/media/` (a high-resolution square portrait is ideal).
- Edit `codingProfiles` in `data/developer.ts` to change profile URLs, names or icon assets. Six profiles currently appear in the compact dock; social communication links live separately in `socialProfiles`.
- Hero technology logos are defined in `components/HeroIdentity.tsx`.
- The GitHub activity feed and large developer counters were intentionally removed, so no live data is requested for them.

## Project live-demo links
In `data/portfolio.ts`, set a project's optional `demo` field to its deployed HTTPS URL. The homepage featured card, All Projects archive and case study display the link automatically. Remove the field to hide the button everywhere. To add or remove projects, edit the projects array and rebuild. Resume preview artwork is `public/media/resume-preview.webp`; regenerate it whenever the original résumé PDF changes.
