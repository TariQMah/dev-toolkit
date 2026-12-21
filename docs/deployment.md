# Deployment (Vercel)

The site is static. No environment variables or secrets are required.

## From the Vercel dashboard

1. Push the repository to GitHub.
2. In Vercel choose **Add New → Project** and import the repository.
3. Vercel detects Vite. Confirm: build command `npm run build`, output directory `dist`.
4. Deploy.

## From the CLI

```bash
npm i -g vercel
vercel        # preview deployment
vercel --prod
```

## After the first deploy

1. Set the real URLs so canonical links, Open Graph tags and the sitemap are correct. Either edit `site.config.json` (`siteUrl`, `repoUrl`) or add `VITE_SITE_URL` and `VITE_REPO_URL` as Vercel environment variables, then redeploy.
2. Visit `/sitemap.xml` and `/robots.txt`.
3. Submit the sitemap in Google Search Console.
4. Enable private vulnerability reporting in the GitHub repository settings (see SECURITY.md) and add a contact to CODE_OF_CONDUCT.md.

## Routing

`vercel.json` rewrites every path to `/index.html`, so refreshing or directly opening `/tools/json-formatter` works. Real files (assets, `sitemap.xml`, `robots.txt`) are served first. Unknown URLs render the in-app 404 page, but with an HTTP 200 status (a limitation of single-page apps).
