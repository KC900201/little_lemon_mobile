import { ActivityIndicator, Pressable, Text } from "react-native"

import { AnimatedView } from "./motion"

type ButtonVariant = "primary" | "secondary" | "tertiary" | "destructive"

interface ButtonProps {
	label: string
	onPress?: () => void
	variant?: ButtonVariant
	disabled?: boolean
	loading?: boolean
	accessibilityHint?: string
	testID?: string
}

const VARIANT_CLASS: Record<ButtonVariant, string> = {
	primary: "btn-primary",
	secondary: "btn-secondary",
	tertiary: "btn-tertiary",
	destructive: "btn-secondary border border-secondary-salmon",
}

const VARIANT_TEXT_CLASS: Record<ButtonVariant, string> = {
	primary: "text-secondary-dark",
	secondary: "text-white",
	tertiary: "text-secondary-dark",
	destructive: "text-white",
}

export function Button({
	label,
	onPress,
	variant = "primary",
	disabled,
	loading,
	accessibilityHint,
	testID,
}: ButtonProps) {
	const inactive = disabled || loading

	return (
		<Pressable
			accessibilityRole="button"
			accessibilityLabel={label}
			accessibilityHint={accessibilityHint}
			accessibilityState={{ disabled: !!inactive, busy: !!loading }}
			aria-disabled={inactive}
			testID={testID}
			hitSlop={4}
			onPress={onPress}
			disabled={inactive}
		>
			{({ pressed }) => (
				<AnimatedView
					className={`${VARIANT_CLASS[variant]} min-h-[48px] flex-row gap-2`}
					style={{
						opacity: inactive ? 0.5 : 1,
						transform: [{ scale: pressed ? 0.97 : 1 }],
						transitionProperty: ["opacity", "transform"],
						transitionDuration: 90,
					}}
				>
					{loading ? <ActivityIndicator color={"#333"} /> : null}
					<Text className={`font-body-bold ${VARIANT_TEXT_CLASS[variant]}`}>{label}</Text>
				</AnimatedView>
			)}
		</Pressable>
	)
}
