import type { CATEGORY, Menu } from "../types"

export interface MenuFilters {
    query: string
    category: CATEGORY | null
}

export function filterMenu(items: Menu[], { query, category }: MenuFilters) {
    const q = query.trim().toLowerCase()
    return items.filter(
        (m) => (!category || m.category === category) && (!q || m.name.toLowerCase().includes(q)),
    )
}