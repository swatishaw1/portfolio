# Swati Shaw — portfolio

Use Node.js 24 LTS and npm. Open a terminal inside the extracted portfolio folder, next to package.json.

```sh
npm ci
npm run dev
```

Open the local URL Vite prints. To check the production build, run `npm run build` followed by `npm run preview`.

## Make updates

Edit **src/data/portfolio.js**. Save while the development server is running. Restart Vite after changes to profile metadata. Rebuild and redeploy for changes to appear online.

- Change your introduction, email, availability, live site URL and links in profile and socials.
- Replace public/resume.pdf or public/images/profile/swati.png using the same filename. Only include files you want visitors to download.
- Copy a project inside projects. Give it a unique title. Use featured for full width. The diagram flag is specifically for the four-server load balancer. Use an image path such as /images/projects/demo.webp for a screenshot, or omit it for an icon. Icon choices are lock, image, mail and code. Omit unused links.
- Add roles and education by copying the corresponding objects. Add categories in skills. Use [] for empty lists and {} for empty skills. Clear both achievements and certifications to hide their shared section.
- Update pull request statuses manually in openSource. The included entries were open on December 28, 2026. Project results are from the original portfolio.
- Change section names in labels. For design changes, the palette and layout are in src/index.css. Sections and shared components are separated under src. The theme follows system preference on first visit and remembers a manual choice.
- Run npm run build after edits. The Vite configuration uses profile for page metadata and social previews.

## Deploy

For Vercel, select the folder containing package.json as project root, choose Vite, use npm run build and output directory dist. Set profile.site to your actual public URL. The project assumes hosting at the root of a domain. No environment variables are needed.

The ZIP includes source, the lockfile and public assets. npm ci installs dependencies including local fonts. The build generates dist.
