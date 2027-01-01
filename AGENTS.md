# josef.dev

Personal landing page built with Astro 7 + Cloudflare Workers (SSR). Deployed with the `cf` CLI to `josef.dev`.

## Stack

- **Astro 7**: server output mode, `@astrojs/cloudflare` adapter
- **Route caching**: the homepage calls `Astro.cache.set()`, and the adapter's experimental `cacheCloudflare()` provider caches it at Cloudflare. Caching does nothing in `bun dev`, so check it with `bun run preview`
- **TailwindCSS 4**: Vite plugin, custom rouge color scale + dark/light theme vars in `src/styles/global.css`
- **astro-icon**: `simple-icons` and `gg` icon sets
- **Package manager**: bun (version in `.bun-version`). `bunfig.toml` pins exact versions, skips versions published less than 3 days ago, and uses the hoisted linker (see the comment there for why)

## Key directories

```
src/
  components/       # BaseHead, Header, Footer, CurrentlyPlaying, Projects, Logo, HeaderLink, WebMCP
  layouts/          # Layout.astro, MDXLayout.astro
  lib/spotify.ts    # Spotify Web API wrapper for the currently-playing ticker
  pages/
    index.astro     # landing page: logo, socials, currently playing, projects
    uses.mdx
    llms.txt.ts     # /llms.txt, prerendered from constants
    api/auth/       # Spotify OAuth callback
  styles/global.css
  constants.ts      # SITE_TITLE, SITE_DESCRIPTION, socials, projects
```

Socials render from `SITE_OWNER_SOCIALS` in `src/constants.ts`, on the landing page and in the footer. Each `name` lowercased must be a `simple-icons` icon name. The same list feeds `/llms.txt` and the `get_socials` WebMCP tool.

Projects render from `SITE_OWNER_PROJECTS` in the same file: on the landing page, where `featured` ones get a stripe each, in the footer, and in `/llms.txt`.

## WebMCP

`src/components/WebMCP.astro`, included from `BaseHead`, registers tools on `document.modelContext` for agents in the browser ([spec](https://webmachinelearning.github.io/webmcp/)). TypeScript's DOM types lack the API, so `src/env.d.ts` declares the part the site uses. Browsers without WebMCP skip registration.

There are no posts. The blog was removed; its content is in git history.

## Commands

```sh
bun dev            # dev server
bun run build      # production build
bun run preview    # build + astro preview (local Worker)
bun run check      # astro type check
bun run lint       # oxlint, type-aware, warnings fail
bun run fmt        # oxfmt, writes
bun run fmt:check  # oxfmt, checks only
bun run deploy     # cf deploy, builds and deploys to Cloudflare
```

Before calling a change done, run `bun run fmt:check`, `bun run lint`, `bun run check`, and `bun run build`. CI runs the same four on every pull request.

## Environment variables

Defined via Astro env schema in `astro.config.ts`, all server-secret, and validated at build time. `cloudflare.config.ts` declares each one too, so a deploy fails if the Worker is missing it:

- `SPOTIFY_CLIENT_ID`
- `SPOTIFY_CLIENT_SECRET`
- `SPOTIFY_REFRESH_TOKEN`

Locally they come from `.env.local`. CI builds with placeholders, since the only prerendered route, `/llms.txt`, never calls Spotify.

## Linting and formatting

oxlint (`.oxlintrc.jsonc`) and oxfmt (`.oxfmtrc.jsonc`). The lint rules are keyhaw's, without its custom plugin and the rules for React, tests, and Effect. Type-aware rules run through `oxlint-tsgolint` and skip `.astro` files. They read the types in `.astro/`, so run `bun run check` first on a fresh checkout. TypeScript stays on 6 until `@astrojs/check` supports 7. The pre-commit hook in `.git-hooks/` checks staged files and fixes nothing; `bun install` points git at it through the `prepare` script. One Claude Code hook formats each file an agent edits, and another installs dependencies and generates Astro's types when a session starts or enters a worktree.

## Releases and deployment

Cut a release with the `release` skill, which runs the release workflow. It bumps the version, tags, deploys to Cloudflare, and publishes release notes. Worker config is in `cloudflare.config.ts`, and the build writes to `.cloudflare/output/`. Domains: `josef.dev` and `www.josef.dev` as custom domains on Cloudflare zone `josef.dev`.
