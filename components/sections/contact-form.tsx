"use client"

import { useState } from "react"
import { ArrowRight, LoaderCircle } from "lucide-react"

import { submitContactDemo } from "@/lib/contact"
import { contactSchema, type ContactFormValues } from "@/schemas/contact.schema"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

const initialValues: ContactFormValues = { name: "", email: "", company: "", projectType: "", budget: "", message: "", phone: "" }

type FormErrors = Partial<Record<keyof ContactFormValues, string>>

export function ContactForm() {
  const [values, setValues] = useState<ContactFormValues>(initialValues)
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle")
  const [statusMessage, setStatusMessage] = useState("")

  function updateValue(field: keyof ContactFormValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
    if (status !== "idle") setStatus("idle")
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const result = contactSchema.safeParse(values)
    if (!result.success) {
      const nextErrors: FormErrors = {}
      for (const issue of result.error.issues) { const field = issue.path[0] as keyof ContactFormValues; if (!nextErrors[field]) nextErrors[field] = issue.message }
      setErrors(nextErrors)
      setStatus("error")
      setStatusMessage("Please review the highlighted fields.")
      return
    }

    setStatus("submitting")
    setStatusMessage("")
    const response = await submitContactDemo(result.data)
    setStatus(response.status)
    setStatusMessage(response.message)
    if (response.status === "success") setValues(initialValues)
  }

  return <form onSubmit={handleSubmit} noValidate className="space-y-6"><div className="grid gap-6 sm:grid-cols-2"><Field label="Name" error={errors.name}><Input value={values.name} onChange={(event) => updateValue("name", event.target.value)} placeholder="Your name" aria-invalid={Boolean(errors.name)} /></Field><Field label="Email" error={errors.email}><Input type="email" value={values.email} onChange={(event) => updateValue("email", event.target.value)} placeholder="you@company.com" aria-invalid={Boolean(errors.email)} /></Field><Field label="Company" error={errors.company}><Input value={values.company} onChange={(event) => updateValue("company", event.target.value)} placeholder="Company name" aria-invalid={Boolean(errors.company)} /></Field><Field label="Phone / WhatsApp" error={errors.phone}><Input value={values.phone} onChange={(event) => updateValue("phone", event.target.value)} placeholder="Optional" aria-invalid={Boolean(errors.phone)} /></Field><Field label="Project type" error={errors.projectType}><Select value={values.projectType} onValueChange={(value) => updateValue("projectType", value)}><SelectTrigger aria-invalid={Boolean(errors.projectType)}><SelectValue placeholder="Choose a project type" /></SelectTrigger><SelectContent><SelectItem value="digital-product">Digital product</SelectItem><SelectItem value="business-system">Business system</SelectItem><SelectItem value="website">Website or e-commerce</SelectItem><SelectItem value="design">Experience design</SelectItem></SelectContent></Select></Field><Field label="Budget range" error={errors.budget}><Select value={values.budget} onValueChange={(value) => updateValue("budget", value)}><SelectTrigger aria-invalid={Boolean(errors.budget)}><SelectValue placeholder="Choose an estimate" /></SelectTrigger><SelectContent><SelectItem value="under-50m">Under IDR 50M</SelectItem><SelectItem value="50m-150m">IDR 50M-150M</SelectItem><SelectItem value="over-150m">Over IDR 150M</SelectItem><SelectItem value="not-sure">Not sure yet</SelectItem></SelectContent></Select></Field></div><Field label="Project description" error={errors.message}><Textarea value={values.message} onChange={(event) => updateValue("message", event.target.value)} placeholder="What are you trying to build, and what would success look like?" className="min-h-36" aria-invalid={Boolean(errors.message)} /><p className="text-xs text-muted-foreground">{values.message.length}/3000</p></Field><div aria-live="polite" className={status === "success" ? "text-sm text-emerald-600" : "text-sm text-destructive"}>{statusMessage}</div><Button type="submit" size="lg" disabled={status === "submitting"}>{status === "submitting" ? <><LoaderCircle className="animate-spin" /> Sending demo inquiry</> : <>Send inquiry <ArrowRight /></>}</Button></form>
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return <div className="space-y-2"><Label>{label}</Label>{children}{error ? <p className="text-xs text-destructive">{error}</p> : null}</div>
}
