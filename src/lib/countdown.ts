export function countdown(target: number, now: number) {
  const total = Number.isFinite(target) ? Math.max(0, Math.ceil((target - now) / 1000)) : 0;
  return { days: Math.floor(total / 86400), hours: Math.floor(total / 3600) % 24, minutes: Math.floor(total / 60) % 60, seconds: total % 60, finished: total === 0 };
}
export function validDeparture(value: string) {
  return /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(value) && Number.isFinite(new Date(value).getTime());
}
