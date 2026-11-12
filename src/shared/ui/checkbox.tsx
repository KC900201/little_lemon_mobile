import { Check } from "lucide-react-native"
import { Pressable, Text, View } from "react-native"

import { MotionView, timing } from "./motion"

interface CheckboxProps {
	checked: boolean
	onChange: (next: boolean) => void
	label: string
	error?: string
	testID?: string
}

export function Checkbox({ checked, onChange, label, error, testID }: CheckboxProps) {
	return (
		<View className="mb-3">
			<Pressable
				accessibilityRole="checkbox"
				accessibilityLabel={label}
				accessibilityState={{ checked }}
				onPress={() => onChange(!checked)}
				testID={testID}
				className="min-h-[44px] flex-row items-center gap-3"
			>
				<MotionView
					animate={{ backgroundColor: checked ? "#495e57" : "#FFFFFF", scale: checked ? 1.05 : 1 }}
					transition={timing(120)}
					className="h-6 w-6 items-center justify-center rounded border border-secondary-dark"
				>
					{checked ? <Check size={16} color="#fff" /> : null}
					<Text className="flex-1 text-sm text-secondary-dark">{label}</Text>
				</MotionView>
			</Pressable>
			{error ? (
				<Text role="alert" className="text-xs text-red-600">
					{error}
				</Text>
			) : null}
		</View>
	)
}
