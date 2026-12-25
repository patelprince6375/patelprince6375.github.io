# Deployment

Nothing here runs without a deliberate step by the owner. The deployment workflow has no automatic trigger.

## First publication

1. Create an empty public repository named `prince-developer-portfolio` on GitHub, without a README.
2. From the project folder:

   ```bash
   git remote add origin https://github.com/patelprince6375/prince-developer-portfolio.git
   git push -u origin main
   ```

3. In the repository, open **Settings > Pages** and set **Source** to **GitHub Actions**.
4. Open **Actions > Deploy to GitHub Pages** and choose **Run workflow**.

The workflow repeats every check and publishes `dist/` only if all of them pass. The site then appears at
`https://patelprince6375.github.io/prince-developer-portfolio/`.

## Updates

Push to `main`, wait for the CI workflow to pass, then run the deployment workflow again.

## Rollback

Revert the commit with `git revert <commit>`, push it, and run the deployment workflow again.

## Custom domain

1. In `src/data/site.ts`, set `origin` to the new address, `basePath` to `/`, and `canonicalConfirmed` to
   `true`.
2. Update the expected addresses in `tests/unit/utils.test.ts` and `tests/components/components.test.tsx`.
3. Add the domain in **Settings > Pages** and create the DNS records GitHub shows.
4. Deploy again, then turn on **Enforce HTTPS**.

Until then, search engines ignore `robots.txt`, because it is not at the root of the domain. The sitemap can
still be submitted directly in Google Search Console.
