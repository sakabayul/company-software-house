import Link from "next/link"
import { ArrowUpRight, Code2, Layers3, PenTool, Workflow } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import type { Service } from "@/models/service"

const icons = { Layers3, Workflow, PenTool, Code2 }

export function ServiceCard({ service }: { service: Service }) {
  const Icon = icons[service.icon as keyof typeof icons] ?? Layers3

  return (
    <Card className="group min-h-64 justify-between transition-colors hover:border-primary/40">
      <CardHeader>
        <div className="mb-8 flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary"><Icon className="size-5" /></div>
        <div className="flex items-start justify-between gap-4"><CardTitle className="text-lg">{service.title}</CardTitle><Badge variant="outline">{service.category.replace("-", " ")}</Badge></div>
      </CardHeader>
      <CardContent><p className="text-sm leading-6 text-muted-foreground">{service.shortDescription}</p></CardContent>
      <CardFooter><Link href={`/services/${service.slug}`} className="inline-flex items-center gap-2 text-sm font-medium">Explore service <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></Link></CardFooter>
    </Card>
  )
}
