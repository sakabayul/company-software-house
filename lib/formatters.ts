export function formatYear(year?: number): string {
  return year ? String(year) : ""
}

export function formatStep(step: number): string {
  return String(step).padStart(2, "0")
}
