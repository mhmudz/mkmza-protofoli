# Mahmoud Khaled - Portfolio (Vite + React + Tailwind)

Techy Modern personal portfolio scaffold created for Mahmoud Khaled.
Includes bilingual support (English / Arabic), dark mode, animated MKMZA logo, Admin page (localStorage), and ready-to-deploy config for Vercel.

## Quick start (on your machine)

1. Extract the zip file.
2. Open terminal inside the project folder.
3. Install dependencies:
```bash
npm install
```
4. Run the dev server:
```bash
npm run dev
```
Open the shown URL (e.g. http://localhost:5173).

## Prepare and deploy to GitHub + Vercel

1. Create a GitHub repository (e.g. `mahmoud-portfolio`) and push this project there.
2. On Vercel, choose "Import Project" and select the GitHub repo.
3. Vercel will detect Vite. If needed, set build command `npm run build` and output directory `dist`.
4. Deploy — Vercel will provide a URL like `https://mahmoud-portfolio.vercel.app`.

## Admin page
Open `/admin` (e.g. http://localhost:5173/admin) to add Skills and Projects. Data is stored in browser localStorage.

## Notes
- Tailwind is already configured (tailwind.config.cjs). If you want to customize colors, edit that file.
- The resume section is intentionally empty for future additions.