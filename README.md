
<a href="https://wuchuheng.com">
    <h1 align="center">Wuchuheng's notes</h1>
</a>
<p align="center">
    <a href="https://github.com/wuchuheng/wuchuheng.github.io/actions/workflows/deploy.yml">
        <img src="https://github.com/wuchuheng/wuchuheng.github.io/actions/workflows/deploy.yml/badge.svg" alt="Website Deployment" />
    </a>
</p>

# Website

This website is built using [Docusaurus 3](https://docusaurus.io/), a modern static website generator.

### Installation

Use Node.js 22 and pnpm 10.19.0. Clone the full Git history so the homepage
can show the last update date for each note.

```
$ pnpm install --frozen-lockfile
```

### Local Development

```
$ pnpm run start
```

This command starts a local development server and opens up a browser window. Most changes are reflected live without having to restart the server.

### Build

```
$ pnpm run build
$ node --test scripts/home-notes.test.js
```

This command generates static content into the `build` directory and can be served using any static content hosting service.

### Cloudflare Workers Static Assets

The Worker serves the same build on
`wuchuheng.com` and `www.wuchuheng.com`. Docusaurus and Algolia use
`https://wuchuheng.com` as the canonical URL.

For local deployment, uncomment and fill in `CLOUDFLARE_ACCOUNT_ID` and
`CLOUDFLARE_API_TOKEN` in the root `.env` (see `.env.example`). Wrangler reads
this file automatically. Alternatively, leave both commented out and run
`npx wrangler@4.155.0 login` once for browser authentication.

```sh
npm run deploy:cloudflare -- --dry-run  # Build and validate without publishing
npm run deploy:cloudflare  # Build and publish
```

GitHub Actions deploys on pushes to `master` and manual runs on `master`.
It builds first, then runs `npm run deploy:cloudflare:upload` to upload the existing
`build/` directory. The separate Algolia job still uses
`ALGOLIA_APPLICATION_ID` and `ALGOLIA_API_KEY` after deployment.

Before the first deployment, activate the Cloudflare zone and configure
`CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN` in GitHub under
**Settings → Secrets and variables → Actions**. Use the Edit Cloudflare
Workers token template scoped to the account and the `wuchuheng.com` zone.

Check both hostnames for [custom domain conflicts](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/).
Back up existing DNS records before switching. If a record conflicts, remove
it only when ready to cut over and redeploy immediately. Restore the old
record if the binding fails. Verify HTTPS on both hosts before retiring
GitHub Pages. The legacy SSH deployment remains available via `bash deploy.sh`.
