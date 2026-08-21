import type { ContactFormValues } from "@/schemas/contact.schema"

export type ContactSubmitResult =
  | { status: "success"; message: string }
  | { status: "error"; message: string }

export async function submitContactDemo(_values: ContactFormValues): Promise<ContactSubmitResult> {
  void _values
  await new Promise((resolve) => setTimeout(resolve, 700))
  return { status: "success", message: "Form submitted successfully in demo mode. No data was saved to a server." }
}
