import { ProcessPage } from "@/components/sections/process-page"
import { getProcessSteps } from "@/services/process.service"

export default async function ProcessRoute() {
  const steps = await getProcessSteps()
  return <ProcessPage steps={steps} />
}
