"use client"

import { Container } from "@/components/layout/container"
import { Button } from "@/components/ui/button"

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <Container className="flex min-h-[60vh] flex-col items-start justify-center gap-5">
      <p className="text-sm font-medium uppercase tracking-[0.18em] text-destructive">Something went wrong</p>
      <h1 className="text-4xl font-semibold tracking-tight">We could not load this page.</h1>
      <p className="max-w-lg text-muted-foreground">Please try again. If the problem continues, contact our team.</p>
      <Button onClick={() => reset()}>Try again</Button>
    </Container>
  )
}
