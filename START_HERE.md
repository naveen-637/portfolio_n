# Naveenkumar P — Final portfolio
Source snapshot: published Site version 30 (commit 27880296dd6b00a724eb0e73e93469ebb32168b3).
Live preview: https://naveenkumar-digital-core.mukeshs20.chatgpt.site/
GitHub: https://github.com/naveen-637/portfolio_n

This ZIP contains the complete application source, dependency lockfile, original media, résumé, certificate images, shaders, configurations and documentation. The ChatGPT-specific hosting identity was omitted for portability. Generated build files, installed dependencies, Git metadata and private local settings are not needed and are excluded.

## 1. Run on Windows
Install Node.js 22 LTS and Git if not already installed. Open PowerShell in the extracted Naveenkumar_Portfolio folder:
```powershell
npm ci
if (!(Test-Path .env.local)) { Copy-Item .env.example .env.local }
npm run dev
```
Visit http://localhost:3000. Stop the dev server with Ctrl+C.
```powershell
npm run typecheck
npm run lint
npm run build
```
The production static export is generated in out/.

## 2. Synchronize existing GitHub repository safely
The connector had read-only permission. Sign in to GitHub as an account with push access. Work from a fresh clone so your existing local edits cannot be lost. Set the first path to the actual extracted ZIP directory.
```powershell
$source = "$env:USERPROFILE\Downloads\Naveenkumar_Portfolio"
Set-Location "$env:USERPROFILE\Downloads"
git clone https://github.com/naveen-637/portfolio_n.git portfolio-final-sync
Set-Location portfolio-final-sync
git switch -c final-portfolio-update
# Only in this fresh clone: stage removal of obsolete tracked files.
# The existing history is retained; the next copy restores the current source.
git rm -r -- .
robocopy "$source" . /E /XD node_modules .next out .git
# Robocopy codes 0–7 are nonfatal; stop on code 8 or higher.
if ($LASTEXITCODE -ge 8) { throw "File copy failed" }
git add -A
git status
git diff --cached --stat
```
Review the changed files (including obsolete routes) before committing. The public form endpoint is already in .env.example; configure it in Vercel as noted below. .env.production is intentionally ignored by Git. Do not force-add private settings.
```powershell
git commit -m "Finalize Naveenkumar portfolio and deployment"
git push -u origin final-portfolio-update
```
Open https://github.com/naveen-637/portfolio_n/pulls, create a pull request from final-portfolio-update into main, review and merge. No force push. Keep the clone for future updates.

## 3. Connect GitHub to Vercel
Use your personal Vercel account. Open https://vercel.com/new, import naveen-637/portfolio_n, choose the Next.js preset, root directory (repository root), Node.js 22, install command npm ci, build command npm run build. The static export is out/; set output directory out if overriding the detected output. Add NEXT_PUBLIC_FORMSPREE_ENDPOINT=https://formspree.io/f/xoewjzbe in Environment Variables. Deploy the main branch. Copy the permanent production domain from the project’s Domains settings. Set NEXT_PUBLIC_SITE_URL to that exact HTTPS origin (no trailing slash) and redeploy to update metadata, sitemap and sharing image URLs. The website can use a free Vercel Hobby plan if eligible for personal, non-commercial use.

## 4. Confirm the email destination
In your Formspree account, open form xoewjzbe and confirm the notification recipient is naveenkumar060307@gmail.com. Complete the service's verification if required. Send a clearly labeled test through the newly deployed website, verify the confirmation, and check your inbox/spam. The public endpoint is configured, but a successful UI response alone does not prove mail reached your Gmail account.

## 5. Update after sending the placement link
Share the stable production domain (not a per-deployment or preview URL). Keep the same Vercel project and production domain. For future changes, edit data/portfolio.ts and data/developer.ts, add assets to public/media/, and follow CONTENT_UPDATE_GUIDE.md. Use a branch and preview deployment for big changes. Merge the approved changes to main, which triggers a new production deployment at the same domain. You can roll back to the preceding successful deployment from Vercel or revert the Git commit. Do not delete the project or change the domain after sharing.

Before sending to placements, open the production link in an incognito window, confirm no login required, test desktop and actual phone navigation, projects, certificate preview, résumé preview/download, social links and a real Formspree message. Keep the current ChatGPT site available until the GitHub-connected deployment is verified.

Official hosting guidance: https://vercel.com/docs/git and https://vercel.com/docs/deployments.
