import { useLocalSearchParams, useRouter } from "expo-router"
import { Check } from "lucide-react-native"
import { useEffect } from "react"
import { AccessibilityInfo, Pressable, Text, View } from "react-native"

import { Button } from "@/shared/ui/button"
import { FadeInView, MotionView, spring } from "@/shared/ui/motion"

export function ReservationSuccessScreen() {
	const router = useRouter()
	const params = useLocalSearchParams<{ phone?: string }>()

	useEffect(() => {
		AccessibilityInfo.announceForAccessibility("Reservation confirmed")
	}, [])

	return (
		<FadeInView className="flex-1 bg-white px-6 pt-6">
			<MotionView
				from={{ scale: 0 }}
				animate={{ scale: 1 }}
				transition={spring()}
				className="mb-4 h-16 w-16 items-center justify-center self-center rounded-full bg-accent-green"
			>
				<Check size={32} color="#fff" accessibilityElementsHidden />
			</MotionView>

			<View accessibilityRole="header" className="mb-4 rounded bg-secondary-dark p-3">
				<Text className="font-heading text-lg text-primary-yellow">Reservation completed</Text>
			</View>

			{/* Message */}
			<View className="rounded-lg border border-primary-yellow p-4">
				<Text className="text-sm text-secondary-dark">
					Thank you for booking a reservation with us. For further customization in your booking,
					please feel free to contact us via our contact number{" "}
					{params.phone ? `(${params.phone})` : ""}.
				</Text>
			</View>

			{/* Action buttons */}
			<View className="mt-6 gap-3">
				<Pressable className="rounded-full bg-primary-yellow px-4 py-3">
					<Text className="text-center font-body-bold text-secondary-dark">Add to calendar</Text>
				</Pressable>
				<Button onPress={() => router.replace("/")} label="Home" />
			</View>
		</FadeInView>
	)
}
