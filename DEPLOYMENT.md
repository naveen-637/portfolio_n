# Deployment

The application uses the Next.js static export with trailing-slash project routes. The hosting manifest serves the contents of out/. Rebuild after every content or environment change.

## ChatGPT Sites

Site origin: https://naveenkumar-digital-core.mukeshs20.chatgpt.site

A source change requires a new build, a pushed source revision and publication of its matching build archive.

## Vercel

Import the source repository as a Next.js project. Use Node 22, npm ci, and npm run build. Set NEXT_PUBLIC_SITE_URL to the HTTPS origin of your deployment and redeploy. For a custom domain, add your hostname in the Vercel project's Domains settings, apply the DNS record displayed for that hostname at your registrar, and wait for domain and TLS verification. Update NEXT_PUBLIC_SITE_URL and rebuild.

## Docker

Run docker build -t digital-core . and docker run --rm -p 8080:80 digital-core. Open http://localhost:8080. Set --build-arg NEXT_PUBLIC_SITE_URL=https://your-domain.example during the build to change the origin. The final image serves only the static export through nginx.
