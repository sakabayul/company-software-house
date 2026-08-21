import Link from "next/link"
import type { ComponentProps } from "react"

import { Button } from "@/components/ui/button"

interface LinkButtonProps extends ComponentProps<typeof Button> {
  href: string
}

export function LinkButton({ href, children, ...props }: LinkButtonProps) {
  return (
    <Button asChild {...props}>
      <Link href={href}>{children}</Link>
    </Button>
  )
}
