# Deployment

Nothing here runs without a deliberate step by the owner. The deployment workflow has no automatic trigger.

## First publication

1. Create an empty public repository named `patelprince6375.github.io` on GitHub, without a README. That
   exact name puts the site at the root of the address.
2. From the project folder:

   ```bash
   git remote add origin https://github.com/patelprince6375/patelprince6375.github.io.git
   git push -u origin main
   ```

3. In the repository, open **Settings > Pages** and set **Source** to **GitHub Actions**.
4. Open **Actions > Deploy to GitHub Pages** and choose **Run workflow**.

The workflow repeats every check and publishes `dist/` only if all of them pass. The site then appears at
`https://patelprince6375.github.io/`.

## Updates

Push to `main`, wait for the CI workflow to pass, then run the deployment workflow again.

## Rollback

Revert the commit with `git revert <commit>`, push it, and run the deployment workflow again.

## Custom domain

1. In `src/data/site.ts`, set `origin` to the new address. Change the address in `cv/cv.html` and run `npm run cv`.
2. Update the expected addresses in `tests/unit/utils.test.ts` and `tests/components/components.test.tsx`.
3. Add the domain in **Settings > Pages** and create the DNS records GitHub shows.
4. Deploy again, then turn on **Enforce HTTPS**.

The sitemap can be submitted in Google Search Console.
