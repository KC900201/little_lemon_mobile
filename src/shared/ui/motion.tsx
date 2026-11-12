import { MotiView } from "moti"
import type { ComponentProps, ReactNode } from "react"
import type { ViewProps } from "react-native"
import { useReducedMotion } from "react-native-reanimated"

type MotionTransition = ComponentProps<typeof MotiView>["transition"]

/** Works around Moti's `any`-keyed transition typing (see MotiTransition in moti/core/types). */
export const timing = (duration: number, delay = 0) =>
	({ type: "timing", duration, delay }) as unknown as MotionTransition

export const spring = () => ({ type: "spring" }) as unknown as MotionTransition

interface FadeInViewProps extends ViewProps {
	delay?: number
	className?: string
	children?: ReactNode
}

export function FadeInView({ delay = 0, children, ...rest }: FadeInViewProps) {
	const reduced = useReducedMotion()

	return (
		<MotiView
			from={{ opacity: 0, translateY: reduced ? 0 : 12 }}
			animate={{ opacity: 1, translateY: 0 }}
			transition={timing(reduced ? 0 : 280, reduced ? 0 : delay)}
			{...rest}
		>
			{children}
		</MotiView>
	)
}

export { MotiView as MotionView }
