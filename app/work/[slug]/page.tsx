import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { WorkDetail } from "@/components/sections/work-detail"
import { createMetadata } from "@/lib/seo"
import { getRelatedProjects, getProjectBySlug, getProjects } from "@/services/project.service"

interface WorkPageProps { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  const projects = await getProjects()
  return projects.map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({ params }: WorkPageProps): Promise<Metadata> {
  const { slug } = await params
  const project = await getProjectBySlug(slug)
  return project ? createMetadata(project.seo) : {}
}

export default async function WorkDetailPage({ params }: WorkPageProps) {
  const { slug } = await params
  const project = await getProjectBySlug(slug)
  if (!project) notFound()

  const relatedProjects = await getRelatedProjects(project.id)
  return <WorkDetail project={project} relatedProjects={relatedProjects} />
}
