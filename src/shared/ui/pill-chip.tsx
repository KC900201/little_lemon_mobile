import { Pressable, Text } from "react-native"

interface PillChipProps {
	label: string
	selected?: boolean
	disabled?: boolean
	onPress?: () => void
	testID?: string
}

export function PillChip({ label, selected, disabled, testID, onPress }: PillChipProps) {
	return (
		<Pressable
			accessibilityRole="button"
			accessibilityLabel={disabled ? `${label}, unavailable` : label}
			accessibilityState={{ selected: !!selected, disabled: !!disabled }}
			disabled={disabled}
			onPress={onPress}
			testID={testID}
			hitSlop={6}
			className={`chip-pill min-h-[44px] justify-center ${selected ? "bg-primary-green" : "bg-secondary-gray"} ${disabled ? "opacity-40" : ""} `}
		>
			<Text className={`font-body-bold ${selected ? "text-white" : "text-secondary-dark"}`}>
				{label}
			</Text>
		</Pressable>
	)
}
