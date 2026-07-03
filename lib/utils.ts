export function formatCurrency(amount: number): string {
  return `$${amount.toFixed(2)}`;
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function calculatePace(used: number, total: number, daysElapsed: number, totalDays: number): number {
  if (daysElapsed === 0) return 0;
  const projected = (used / daysElapsed) * totalDays;
  return Math.round(((total - projected) / total) * 100);
}
