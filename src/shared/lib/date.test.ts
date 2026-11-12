import { fromISODate, toLocalISODate } from "./date"

describe("date utils", () => {
  it("formats using the local calendar day, not UTC", () => {
    expect(toLocalISODate(new Date(2026, 9, 28, 0, 30))).toBe("2026-10-28")
  })

  it("round-trips an ISO date", () => {
     expect(toLocalISODate(fromISODate("2026-01-05"))).toBe("2026-01-05")
  })
})

