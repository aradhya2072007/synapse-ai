export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(" ");
}

export function formatDate(date: string | Date): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(date));
}

export function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

export function generateActivityData(): number[] {
  const weeks = 12;
  const daysPerWeek = 7;
  const data: number[] = [];

  for (let i = 0; i < weeks * daysPerWeek; i++) {
    const random = Math.random();
    if (random < 0.3) {
      data.push(0);
    } else if (random < 0.6) {
      data.push(Math.floor(Math.random() * 3) + 1);
    } else if (random < 0.85) {
      data.push(Math.floor(Math.random() * 3) + 3);
    } else {
      data.push(Math.floor(Math.random() * 3) + 6);
    }
  }

  return data;
}
