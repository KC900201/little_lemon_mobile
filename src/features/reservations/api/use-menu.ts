import { keepPreviousData, useQuery } from "@tanstack/react-query"

import type { MenuFilters } from "../api/menu-filter"
import { mockMenuApi } from "../api/mock-menu"

export const menuKeys = { list: (f: MenuFilters) => ["menus", f] as const }

export function useMenu(filters: MenuFilters) {
  return useQuery({
    queryKey: menuKeys.list(filters),
    queryFn: () => mockMenuApi.getMenus(filters),
    placeholderData: keepPreviousData,
  })
}