import type { ComponentType } from "react"

import { cn } from "@/lib/utils"

interface IconProps {
  icon: ComponentType<{ className?: string }>
  className?: string
  label?: string
}

export function Icon({ icon: IconComponent, className, label }: IconProps) {
  return <IconComponent className={cn("size-5", className)} aria-hidden={label ? undefined : true} aria-label={label} />
}
