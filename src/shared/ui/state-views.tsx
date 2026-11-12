import { ActivityIndicator, Text, View } from "react-native"

import { Button } from "./button"
import { FadeInView } from "./motion"

interface EmptyStateProps {
	title: string
	hint?: string
}

export function EmptyState({ title, hint }: EmptyStateProps) {
	return (
		<FadeInView className="items-center gap-1 p-8" accessible accessibilityRole="text">
			<Text className="font-body-bold text-lg text-secondary-dark">{title}</Text>
			{hint ? <Text className="text-center text-secondary-dark/70">{hint}</Text> : null}
		</FadeInView>
	)
}

interface StateProps {
	message: string
	onRetry: () => void
}

export function ErrorState({ message, onRetry }: StateProps) {
	return (
		<View className="items-center gap-3 p-9" accessibilityRole="alert">
			<Text className="text-center text-secondary-dark">{message}</Text>
			<Button label="Try again" onPress={onRetry} variant="secondary" />
		</View>
	)
}

interface Props {
	label?: string
}

export function LoadingState({ label = "Loading" }: Props) {
	return (
		<View
			className="items-center p-8"
			accessible
			accessibilityLabel={label}
			accessibilityRole="progressbar"
		>
			<ActivityIndicator />
		</View>
	)
}
