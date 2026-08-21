import { z } from "zod"

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters."),
  email: z.email("Enter a valid email address."),
  company: z.string().trim().min(2, "Company must be at least 2 characters."),
  projectType: z.string().min(1, "Choose a project type."),
  budget: z.string().min(1, "Choose an estimated budget."),
  message: z.string().trim().min(20, "Project description must be at least 20 characters.").max(3000, "Project description is too long."),
  phone: z.string().trim().optional(),
})

export type ContactFormValues = z.infer<typeof contactSchema>
