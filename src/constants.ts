export const SITE_OWNER = "josef" as const
export const SITE_OWNER_SOCIALS = [
  {
    name: "X",
    url: "https://x.com/josefaidt",
  },
  {
    name: "BlueSky",
    url: "https://bsky.app/profile/josef.dev",
  },
  {
    name: "LinkedIn",
    url: "https://linkedin.com/in/josefaidt/",
  },
  // {
  //   name: "Spotify",
  //   url: "https://open.spotify.com/user/1215285465",
  // },
  {
    name: "GitHub",
    url: "https://github.com/josefaidt",
  },
] as const
interface Project {
  name: string
  /** Left out until the project has a public address, and then nothing links to it */
  url?: string
  description: string
  /** Gets a stripe on the homepage. The logo has four colors, so feature at most four. */
  featured?: boolean
}

export const SITE_OWNER_PROJECTS: Project[] = [
  {
    name: "keyhaw",
    url: "https://keyhaw.dev",
    description: "Modern auth, powered by passkeys.",
    featured: true,
  },
  {
    name: "amoeba",
    url: "https://getamoeba.app",
    description: "A fluid macOS app for talking with an agent.",
    featured: true,
  },
  {
    name: "multiplayer games",
    description: "Checkers, chess, poker, and more with friends.",
    featured: true,
  },
  {
    name: "offensive-name-filter",
    url: "https://github.com/josefaidt/offensive-name-filter",
    description: "Keeps offensive names out of your app.",
    featured: true,
  },
  {
    name: "astro-blur-images",
    url: "https://astro-blur-images.josef.dev",
    description: "Remark and rehype plugins that blur images in Astro.",
  },
  {
    name: "markdown-to-docx",
    url: "https://github.com/josefaidt/markdown-to-docx",
    description: "Markdown to Word, styled after Salesforce's Quip.",
  },
  {
    name: "xdg-config-stow",
    url: "https://github.com/josefaidt/xdg-config-stow",
    description: "GNU stow for XDG dotfiles, written in Rust.",
  },
]
export const SITE_TITLE = "josef.dev" as const
export const SITE_DESCRIPTION = "JavaScript dev, garlic bread connoisseur" as const
