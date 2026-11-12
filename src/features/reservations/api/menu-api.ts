import type { Menu } from "../types"
import type { MenuFilters } from "./menu-filter"

export interface MenuApi {
    getMenus(filters: MenuFilters): Promise<Menu[]>
}