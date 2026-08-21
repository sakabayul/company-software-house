import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import type { Project } from "@/models/project"

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Card className="group overflow-hidden">
      <div className="relative aspect-[16/9] overflow-hidden bg-muted p-5 sm:p-8"><div className="absolute inset-0 bg-[linear-gradient(135deg,transparent_35%,oklch(0.75_0.08_80/0.32))]" /><div className="relative h-full rounded-md border border-foreground/10 bg-card/90 p-4 shadow-xl backdrop-blur-sm sm:p-6"><div className="flex items-center justify-between"><Badge variant="secondary">{project.industry}</Badge><span className="text-xs text-muted-foreground">Selected work</span></div><div className="mt-8 space-y-3"><div className="h-3 w-2/5 rounded-full bg-foreground/15" /><div className="h-2 w-4/5 rounded-full bg-foreground/10" /><div className="h-2 w-3/5 rounded-full bg-foreground/10" /></div><div className="mt-8 grid grid-cols-3 gap-2"><div className="h-16 rounded bg-primary/10" /><div className="h-16 rounded bg-emerald-500/10" /><div className="h-16 rounded bg-amber-500/10" /></div></div></div>
      <CardHeader><CardTitle className="text-xl">{project.title}</CardTitle><p className="text-sm leading-6 text-muted-foreground">{project.summary}</p></CardHeader>
      <CardContent><div className="flex flex-wrap gap-2">{project.technologies.map((technology) => <Badge key={technology.technologyId} variant="outline">{technology.name}</Badge>)}</div></CardContent>
      <CardFooter><Link href={`/work/${project.slug}`} className="inline-flex items-center gap-2 text-sm font-medium">View case study <ArrowUpRight className="size-4" /></Link></CardFooter>
    </Card>
  )
}
