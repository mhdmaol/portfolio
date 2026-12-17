export type Project = {
  id: string
  title: string
  repo: string
  /** Path under /public, or null when no screenshot exists yet. */
  screenshot: string | null
  short: string
  long: string
  tags: string[]
  /** Extra buttons in Project details, besides GitHub (e.g. a playable build). */
  extraLinks?: { label: string; href: string }[]
}

export const owner = {
  name: 'mhdmaol',
  role: 'Full-stack Developer',
  /** Intro self-description; [brackets] mark phrases shown highlighted. */
  bio: "I'm an [Informatics Engineering] student at [Sriwijaya University], passionate about [full-stack development] and [vibe coding]. I turn ideas into functional applications through [AI-driven workflows] while continuously exploring software engineering fundamentals.",
  github: 'https://github.com/mhdmaol',
}

export const links = {
  github: 'https://github.com/mhdmaol',
  linkedin: 'https://www.linkedin.com/in/mhdmaulana',
  email: 'mailto:mmaulanaa299@gmail.com',
  emailLabel: 'mmaulanaa299@gmail.com',
}

export const skills = {
  frontend: ['React', 'TypeScript', 'JavaScript', 'Tailwind CSS'],
  backend: ['Node.js', 'Express', 'MySQL'],
}

const gh = (repo: string) => `https://github.com/mhdmaol/${repo}`

export const projects: Project[] = [
  {
    id: 'todo-board',
    title: 'Personal Todo Board',
    repo: gh('react-trello-todo'),
    screenshot: '/projects/todo-board.png',
    short: 'Full-stack drag-and-drop to-do board: React client plus an Express and MySQL REST API.',
    long:
      'A local-only, single-board personal to-do app where tasks live in sections (seeded with Urgent, Next Up and Someday) and are moved around with drag and drop. I built both halves: a React 19 + TypeScript client styled with Tailwind CSS that uses @dnd-kit for drag and drop, and an Express REST API that stores sections and tasks in MySQL with raw SQL through mysql2. The work was planned up front with a PRD, a shared REST API contract and ADRs (for example, raw SQL instead of an ORM, and local-only with no authentication). Client and server are both tested with Vitest.',
    tags: ['React 19', 'TypeScript', 'Tailwind CSS', '@dnd-kit', 'Express', 'MySQL', 'Vitest'],
  },
  {
    id: 'pc-build',
    title: 'PC Build App',
    repo: gh('uas-pplbo'),
    screenshot: '/projects/pc-build.png',
    short: 'PC builder web app with a parts compatibility check, implemented from a Figma design.',
    long:
      'A web app for planning a custom PC build, implemented in code from a Figma design. It has a home page, a builder where you choose a part for each component slot, a parts catalog and a saved-builds page. The builder includes a compatibility panel that flags errors and warnings, and a power meter for the build. Built with React, TypeScript and Vite, using React Router for the pages.',
    tags: ['React', 'TypeScript', 'Vite', 'Figma'],
  },
  {
    id: 'e-commerce',
    title: 'E-commerce',
    repo: gh('e-commerce'),
    screenshot: '/projects/e-commerce.png',
    short: 'Small React storefront with product search and a shopping cart, built to practise React hooks.',
    long:
      'A practice storefront for gaming peripherals (mice, keyboards, monitors and headsets), built to practise React hooks. Products can be searched by name and added to a shopping cart, with quantities managed through useReducer and capped by available stock. It is built with React and Vite and styled with Tailwind CSS. A Python script (requests, BeautifulSoup, Pillow) downloads and prepares the product images used by the demo.',
    tags: ['React', 'Vite', 'Tailwind CSS', 'Python'],
  },
  {
    id: 'tanam-cepat',
    title: 'Tanam Cepat',
    repo: gh('tanam-cepat'),
    screenshot: '/projects/tanam-cepat.png',
    short: 'Unity WebGL gardening-education app with a Minecraft-style plant clinic mini-game.',
    long:
      'Tanam Cepat is a gardening-education app built in Unity with C# and exported to WebGL so it runs in the browser. It has screens for plants, seeds and care reminders, plus a video player for planting tutorials. It also includes a Minecraft-style "village plant clinic" mini-game set on a voxel stage. A small JavaScript bridge connects the WebGL build to browser features such as picking a photo.',
    tags: ['Unity', 'C#', 'WebGL'],
    extraLinks: [{ label: 'Play on itch.io', href: 'https://mdmaol.itch.io/tanam-cepat' }],
  },
  {
    id: 'omnivert',
    title: 'Omnivert',
    repo: gh('omnivert'),
    screenshot: '/projects/omnivert.png',
    short: 'Flutter unit converter for currency, length, weight, temperature, volume, time and speed.',
    long:
      'Omnivert is a mobile unit converter built with Flutter as a team final project for a Mobile Computing course. It converts length, weight, temperature, volume, time and speed instantly, and converts currencies (USD, IDR, EUR, JPY) using live exchange rates fetched from the Frankfurter API. The UI is built from atomic-design components (atoms, molecules, organisms), including a category grid, a converter panel and a custom numeric keypad.',
    tags: ['Flutter', 'Dart', 'Kotlin'],
  },
]
