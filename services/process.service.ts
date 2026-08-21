import { process } from "@/data/mock/process"
import type { ProcessStep } from "@/models/process"

export async function getProcessSteps(): Promise<ProcessStep[]> {
  return process.sort((a, b) => a.step - b.step)
}
