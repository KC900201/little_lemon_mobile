import { Search } from "lucide-react-native"
import { TextInput, View } from "react-native"

import { colors } from "@/shared/theme/colors"

interface HeroSearchProps {
	query: string
	onChangeQuery: (value: string) => void
}

export function HeroSearch({ query, onChangeQuery }: HeroSearchProps) {
	return (
		<View className="mx-4 min-h-[48px] flex-row items-center gap-2 rounded-pill bg-secondary-gray px-4">
			<Search size={18} color={colors.secondaryDark} accessibilityElementsHidden />
			<TextInput
				testID="menu-search"
				accessibilityLabel="Search menu"
				accessibilityHint="Filters the dishes below as you type"
				className="flex-1 py-2 font-body text-base text-secondary-dark"
				placeholder="Search dishes…"
				placeholderTextColor={colors.placeholder}
				value={query}
				onChangeText={onChangeQuery}
				returnKeyType="search"
				clearButtonMode="while-editing"
				autoCorrect={false}
			/>
		</View>
	)
}
