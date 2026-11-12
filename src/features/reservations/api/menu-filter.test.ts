import type { Menu } from "../types"
import { filterMenu } from "./menu-filter"

const items: Menu[] = [
    { name: "Greek Salad", category: "Starters", price: "10", description: "" },
    { name: "Penne Pasta", category: "Mains", price: "20", description: "" },
]

describe("filterMenu", () => {
    it("returns everything for no filters", () => {
        expect(filterMenu(items, { query: "", category: null })).toHaveLength(2)
    })
    it("matches names case-insensitively", () => {
        expect(filterMenu(items, { query: "  PENNE ", category: null })).toEqual([items[1]])
    })
    it("combines category AND query", () => {
        expect(filterMenu(items, { query: "penne", category: "Starters" })).toEqual([])
    })
})