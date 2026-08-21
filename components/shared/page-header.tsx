import type { ReactNode } from "react"

import { Container } from "@/components/layout/container"
import { cn } from "@/lib/utils"

interface PageHeaderProps {
  eyebrow?: string
  title: string
  description?: string
  children?: ReactNode
  className?: string
}

export function PageHeader({ eyebrow, title, description, children, className }: PageHeaderProps) {
  return (
    <header className={cn("border-b border-border/60 py-16 sm:py-20", className)}>
      <Container>
        <div className="max-w-3xl space-y-5">
          {eyebrow ? <p className="text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground">{eyebrow}</p> : null}
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{title}</h1>
          {description ? <p className="max-w-2xl text-lg leading-8 text-muted-foreground">{description}</p> : null}
          {children}
        </div>
      </Container>
    </header>
  )
}
