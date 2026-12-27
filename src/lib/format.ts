export const rupees = (n: number) => '₹' + n.toLocaleString('en-IN')

/** Local date as yyyy-mm-dd (toISOString alone would shift the day in India). */
export const isoDate = (d: Date) => new Date(d.getTime() - d.getTimezoneOffset() * 60_000).toISOString().slice(0, 10)
const atNoon = (s: string) => new Date(s + 'T12:00')

export function addDays(s: string, days: number) {
  const d = atNoon(s)
  d.setDate(d.getDate() + days)
  return isoDate(d)
}
export const nightsBetween = (a: string, b: string) => Math.round((atNoon(b).getTime() - atNoon(a).getTime()) / 86_400_000)
export const prettyDate = (s: string) => atNoon(s).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })
