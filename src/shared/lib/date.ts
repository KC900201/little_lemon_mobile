const pad = (n: number) => String(n).padStart(2, "0")

export const toLocalISODate = (d: Date) => 
  `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`

export const fromISODate = (s: string) => {
  const [y, m, d] = s.split("-").map(Number)

  return new Date(y, m - 1, d)
}
