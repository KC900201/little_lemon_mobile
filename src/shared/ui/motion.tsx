import type { ComponentProps } from "react"
import Animated, { FadeInDown, useReducedMotion } from "react-native-reanimated"

type FadeInViewProps = ComponentProps<typeof Animated.View> & { delay?: number }

export function FadeInView({ delay = 0, ...rest }: FadeInViewProps) {
	const reduced = useReducedMotion()

	return (
		<Animated.View
			entering={reduced ? undefined : FadeInDown.delay(delay).duration(280)}
			{...rest}
		/>
	)
}

export const AnimatedView = Animated.View
