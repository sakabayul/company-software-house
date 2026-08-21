import type { ProcessStep } from "@/models/process"

export const process: ProcessStep[] = [
  { id: "process-discover", step: 1, title: "Discover", description: "Understand the opportunity, people, constraints, and definition of progress.", deliverables: ["Opportunity brief", "Shared goals"] },
  { id: "process-strategy", step: 2, title: "Strategy", description: "Turn what we learn into a practical product direction and delivery plan.", deliverables: ["Product direction", "Prioritized roadmap"] },
  { id: "process-design", step: 3, title: "Design", description: "Make the experience visible, testable, and ready for implementation.", deliverables: ["User flows", "Interface system"] },
  { id: "process-build", step: 4, title: "Build", description: "Develop in focused increments with quality checks and regular feedback.", deliverables: ["Working release", "Quality review"] },
  { id: "process-launch", step: 5, title: "Launch", description: "Release with care, measure the outcome, and create the next useful step.", deliverables: ["Launch support", "Next-step plan"] },
]
