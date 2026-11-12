import { ScrollView } from "react-native"

import { CATEGORY } from "@/features/reservations/types"
import { PillChip } from "@/shared/ui/pill-chip"

interface CategoryFilterBarProps {
	categories: CATEGORY[]
	selected: string | null
	onSelect: (category: CATEGORY | null) => void
}

export function CategoryFilterBar({ categories, selected, onSelect }: CategoryFilterBarProps) {
	return (
		<ScrollView
			horizontal
			showsHorizontalScrollIndicator={false}
			contentContainerClassName="gap-3 px-4"
		>
			<PillChip
				label="All"
				selected={selected === null}
				onPress={() => onSelect(null)}
				testID="category-all"
			/>
			{categories.map((c) => (
				<PillChip
					key={c}
					label={c}
					selected={c === selected}
					testID={`category-${c}`}
					onPress={() => onSelect(c === selected ? null : c)}
				/>
			))}
		</ScrollView>
	)
}
