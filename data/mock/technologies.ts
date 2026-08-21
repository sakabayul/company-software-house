import type { Technology } from "@/models/technology"

export const technologies: Technology[] = [
  { id: "technology-nextjs", name: "Next.js", category: "frontend", description: "React framework for production web applications.", officialUrl: "https://nextjs.org" },
  { id: "technology-typescript", name: "TypeScript", category: "frontend", description: "Typed JavaScript for dependable product code.", officialUrl: "https://www.typescriptlang.org" },
  { id: "technology-nodejs", name: "Node.js", category: "backend", description: "JavaScript runtime for service development.", officialUrl: "https://nodejs.org" },
  { id: "technology-postgres", name: "PostgreSQL", category: "database", description: "Reliable relational data storage.", officialUrl: "https://www.postgresql.org" },
  { id: "technology-figma", name: "Figma", category: "design", description: "Collaborative interface design and prototyping.", officialUrl: "https://www.figma.com" },
]
