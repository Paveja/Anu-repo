export function nextRipeness(current: number, total: number): number {
  return (current + 1) % total
}
