# Security

## Reporting a problem

Email princework724@gmail.com with the steps to reproduce it. Please do not open a public issue.

## How the site is protected

- It is static. It has no server, accounts, forms, cookies, analytics or third-party scripts.
- Each page has a Content Security Policy, generated at build time. Scripts must come from the site or
  match a listed hash, and the only outside connection allowed is `https://api.github.com`.
- GitHub data is requested without a token or credentials. Responses are checked, and only
  `https://github.com` links are used.
- React escapes all text. A lint rule blocks `dangerouslySetInnerHTML`.
- External links must be HTTPS and use `rel="noopener noreferrer"`.
- Workflows have minimal permissions and pin every action to a commit.

The browser stores two items locally: the chosen theme and a one-hour copy of the public repository list.

## Limits

- GitHub Pages cannot set response headers. The policy is therefore a `<meta>` tag, which cannot prevent
  other sites from framing the pages.
- The policy allows inline styles, which the layout uses. It does not allow unlisted inline scripts.

## Secrets

The project needs none. Never commit a `.env` file or put a secret in a `VITE_*` variable, because Vite
includes those in the public files.
