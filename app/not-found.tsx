import Link from "next/link"

import { Container } from "@/components/layout/container"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-start justify-center gap-5">
      <p className="text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground">404</p>
      <h1 className="text-4xl font-semibold tracking-tight">This page is not available.</h1>
      <p className="max-w-lg text-muted-foreground">The page may have moved, or the address may be incorrect.</p>
      <Button asChild><Link href="/">Back home</Link></Button>
    </Container>
  )
}
