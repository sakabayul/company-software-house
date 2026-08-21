import { projects } from "@/data/mock/projects"
import type { Project } from "@/models/project"

export async function getProjects(): Promise<Project[]> {
  return projects.filter((project) => project.published).sort((a, b) => a.order - b.order)
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  return projects.find((project) => project.slug === slug && project.published) ?? null
}

export async function getProjectsByService(service: { id: string; slug: string; title: string }): Promise<Project[]> {
  return (await getProjects()).filter((project) =>
    project.services.some((item) => item === service.id || item === service.slug || item === service.title)
  )
}

export async function getRelatedProjects(projectId: string): Promise<Project[]> {
  const project = projects.find((item) => item.id === projectId)
  if (!project) return []

  return (await getProjects())
    .filter((item) => item.id !== projectId && item.industry === project.industry)
    .slice(0, 3)
}
