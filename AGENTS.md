# Project instructions for Codex

This repository is an early demonstration of **Nébula Anime**, an original anime discovery portal.

## Current state
- `frontend/` hosts the Angular 22 catalog, search, local favorites and episode player. Start it with `npm start` from `frontend/` on port 4200.
- `backend/Nebula.Api/` hosts the ASP.NET Core 10 API and SQLite catalog. Start it with `dotnet run` from that folder on port 5050.
- The development catalog includes fictitious titles and two Morevna episodes under CC BY-SA 4.0 with on-page attribution. Video sources require an HTTPS host allowlist and distribution authorization. Advertising slots are disabled by default.
- The GitHub Pages workflow in `.github/workflows/deploy.yml` deploys the static prototype in `index.html`.

## Product principles
- Aim for polished, mobile-first UI, fast load times, accessible interactions and original identity.
- Do not copy site code, assets, branding or videos from AnimeAV1 or any other third party.
- Do not add unauthorized anime streaming, pirated embeds, scraping of restricted sources, circumvention of licensing, or deceptive ad flows.
- Use only owned, licensed, public-domain or otherwise authorized media, with attribution where necessary.
- Do not imply a site is approved by AdSense or that ad earnings are guaranteed.
- Any future ad network integration requires policy review, consent where necessary and approval by the owner.

## Roadmap
1. Improve demo usability, responsive navigation, favorites, search and error handling.
2. Add Angular SSR or prerendering for SEO.
3. Add database migrations and production-ready authentication for administration.
4. Build proper privacy, consent and content rights workflows.
5. Integrate licensed content sources; add paid hosting only after owner approval.
6. Set up deployment with automated checks and operational monitoring.

## Working conventions
- Keep changes small, document test instructions, and use pull requests.
- Never put API keys or credentials into the public repository.
- For each change, report what was implemented and what remains unverified.
