import { bindings, defineConfig } from "cf/config"

// The adapter adds the entrypoint, the asset and image bindings, and the Worker cache
export default defineConfig({
  worker: {
    name: "josef-dev",
    compatibilityDate: "2025-06-28",
    compatibilityFlags: ["nodejs_compat", "global_fetch_strictly_public"],
    domains: ["josef.dev", "www.josef.dev"],
    workersDev: false,
    previewUrls: false,
    observability: { enabled: true },
    // Set on the Worker itself. Locally they come from .env.local.
    env: {
      SPOTIFY_CLIENT_ID: bindings.secret(),
      SPOTIFY_CLIENT_SECRET: bindings.secret(),
      SPOTIFY_REFRESH_TOKEN: bindings.secret(),
    },
  },
})
