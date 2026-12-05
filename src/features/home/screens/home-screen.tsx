import { useState } from "react"
import { FlatList, Text, View } from "react-native"

import { useMenu } from "@/features/reservations/hooks/use-menu"
import { CATEGORY } from "@/features/reservations/types"

import { useDebouncedValue } from "@/shared/hooks/use-debounced-value"
import { usePullToRefresh } from "@/shared/hooks/use-pull-to-refresh"
import { FadeInView } from "@/shared/ui/motion"
import { BrandRefreshControl } from "@/shared/ui/refreshable"
import { EmptyState, ErrorState, LoadingState } from "@/shared/ui/state-views"
import { CategoryFilterBar } from "../components/category-filter-bar"
import { HeroIntro } from "../components/hero-intro"
import { HeroSearch } from "../components/hero-search"
import { MenuItemCard } from "../components/menu-item-card"

const CATEGORIES: CATEGORY[] = ["Starters", "Mains", "Desserts", "Drinks"]

export function HomeScreen() {
	const [query, setQuery] = useState("")
	const [category, setCategory] = useState<CATEGORY | null>(null)
	const debouncedQuery = useDebouncedValue(query)

	const { data: items, isPending, isError, refetch } = useMenu({ query: debouncedQuery, category })
	const { refreshing, onRefresh } = usePullToRefresh(refetch)

	return (
		<View className="flex-1 bg-white">
			<FlatList
				testID="menu-list"
				data={items}
				keyExtractor={(item, index) => `${item.name}-${index}`}
				keyboardShouldPersistTaps="handled"
				keyboardDismissMode="on-drag"
				refreshControl={<BrandRefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
				contentContainerStyle={{ paddingBottom: 16 }}
				ListHeaderComponent={
					<View className="gap-3 pb-2">
						<HeroIntro />
						<HeroSearch query={query} onChangeQuery={setQuery} />
						<Text
							accessibilityRole="header"
							className="px-4 pt-2 font-body-bold text-lg text-secondary-dark"
						>
							ORDER FOR DELIVERY!
						</Text>
						<CategoryFilterBar categories={CATEGORIES} selected={category} onSelect={setCategory} />
					</View>
				}
				ListEmptyComponent={
					isPending ? (
						<LoadingState label="Loading menu" />
					) : isError ? (
						<ErrorState message="Couldn't load the menu." onRetry={() => refetch()} />
					) : (
						<EmptyState title="No dishes found" hint="Try a different search or category." />
					)
				}
				renderItem={({ item, index }) => (
					<FadeInView delay={Math.min(index, 8) * 40}>
						<MenuItemCard key={item.name} imageKey={item.name} {...item} />
					</FadeInView>
				)}
			/>
		</View>
	)
}
