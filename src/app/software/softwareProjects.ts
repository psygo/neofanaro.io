import type { SoftwareWorkGithubStars } from "@actions"

// The single source for the projects shown on /software and the
// home page — both the default list layout and the glass grid
// read from here.

export type LocalizedString = { en: string; pt: string }

export type SoftwareProject = {
  title: string
  description: LocalizedString
  href: string
  tags: string[]
  // Square logo tile. Projects without one (the live demos) get a
  // monogram tile in the glass grid instead.
  logo?: {
    src: string
    // Swapped in under dark mode, for logos drawn for light.
    darkSrc?: string
    className?: string
  }
  monogram?: { text: string; tint: string }
  stars?: {
    key: keyof SoftwareWorkGithubStars
    // Shown with a "+" when GitHub can't be reached.
    fallback: number
  }
  // A live demo, embedded in the default list layout.
  embedUrl?: string
}

export const softwareProjects = {
  gerentia: {
    title: "GerentIA",
    description: {
      en: "AI + CRM + ERP",
      pt: "IA + CRM + ERP",
    },
    href: "/articles/gerentia",
    tags: ["ai", "react native", "app"],
    logo: {
      src: "/articles/gerentia/gia.svg",
      darkSrc:
        "/articles/gerentia/gia_logo_pet_dark_512.png",
    },
  },
  wikipediaTimeline: {
    title: "Wikipedia Timeline",
    description: {
      en: "A Timeline Component for Wikipedia",
      pt: "Um componente de linha do tempo para a Wikipédia",
    },
    href: "/articles/wikipedia-timeline",
    tags: [
      "wikipedia",
      "lua",
      "ai",
      "web component",
      "react",
    ],
    logo: { src: "/software_work/wikipedia_timeline.png" },
  },
  aquarifolio: {
    title: "Aquarifolio",
    description: {
      en: "A 3D presentation of my work",
      pt: "Uma apresentação 3D do meu trabalho",
    },
    href: "https://aquarifolio.vercel.app/",
    tags: ["react", "three.js", "next.js"],
    monogram: { text: "3D", tint: "#7dd3fc" },
    embedUrl: "https://aquarifolio.vercel.app/",
  },
  magi: {
    title: "Magi",
    description: {
      en: "A 2D exploration of the internet",
      pt: "Uma exploração 2D da internet",
    },
    href: "https://magi-phi.vercel.app/",
    tags: ["react", "graph", "next.js", "sql"],
    monogram: { text: "MG", tint: "#c4b5fd" },
    embedUrl: "https://magi-phi.vercel.app/",
  },
  fic: {
    title: "Fast Immutable Collections",
    description: {
      en: "Immutable Data Structures for Dart",
      pt: "Estruturas de Dados Imutáveis em Dart",
    },
    href: "https://pub.dev/packages/fast_immutable_collections",
    tags: ["dart", "flutter"],
    logo: { src: "/software_work/fic.svg" },
    stars: { key: "fic", fallback: 200 },
  },
  tecnicasDeGo: {
    title: "Técnicas de Go",
    description: {
      en: "A book and a complete LaTeX package for drawing Go (Baduk or Weiqi) vector diagrams",
      pt: "Um livro e um pacote LaTeX completo para desenhar diagramas vetoriais de Go (Baduk ou Weiqi)",
    },
    href: "https://github.com/psygo/tecnicas_de_go",
    tags: ["latex", "svg"],
    logo: {
      src: "/software_work/tecnicas_de_go_capa.svg",
      className: "rounded bg-white",
    },
    stars: { key: "tecnicasDeGo", fallback: 20 },
  },
  youtubeKbdNav: {
    title: "YouTube Kbd Nav",
    description: {
      en: "A browser extension for controlling YouTube entirely through the keyboard",
      pt: "Uma extensão de navegador para controlar o YouTube inteiramente através do teclado.",
    },
    href: "https://github.com/psygo/youtube_kbd_nav",
    tags: ["typescript", "browser"],
    logo: { src: "/software_work/yt_kbd_nav.svg" },
    stars: { key: "youtubeKbdNav", fallback: 20 },
  },
  lang101: {
    title: "Lang101",
    description: {
      en: "A language learning app with flashcards and Elo",
      pt: "Um aplicativo de aprendizado de línguas por flashcards e Elo",
    },
    href: "/articles/lang101",
    tags: ["react native", "app", "typescript", "ai"],
    logo: { src: "/software_work/lang101.png" },
  },
} satisfies Record<string, SoftwareProject>

export type SoftwareProjectId =
  keyof typeof softwareProjects

export const softwareProjectOrder: SoftwareProjectId[] = [
  "gerentia",
  "wikipediaTimeline",
  "aquarifolio",
  "magi",
  "fic",
  "tecnicasDeGo",
  "youtubeKbdNav",
  "lang101",
]

export function projectStars(
  project: SoftwareProject,
  stars: SoftwareWorkGithubStars,
): { total: number; approximate: boolean } | undefined {
  if (!project.stars) return undefined
  const live = stars[project.stars.key]
  return live === null
    ? { total: project.stars.fallback, approximate: true }
    : { total: live, approximate: false }
}

export const softwareStack = [
  {
    name: "React",
    href: "https://react.dev/",
    src: "/software_work/react.svg",
    size: 40,
    className: "-mr-0.5",
  },
  {
    name: "TypeScript",
    href: "https://www.typescriptlang.org/",
    src: "/software_work/typescript.svg",
    size: 40,
    className: "",
  },
  {
    name: "Next.js",
    href: "https://nextjs.org/",
    src: "/software_work/nextjs.svg",
    size: 32,
    className: "mr-1.25 ml-1",
  },
  {
    name: "LaTeX",
    href: "https://www.latex-project.org/",
    src: "/software_work/tex.svg",
    size: 40,
    className: "",
  },
]
