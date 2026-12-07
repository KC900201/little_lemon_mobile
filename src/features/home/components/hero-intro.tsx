import { Image } from "expo-image"
import { useRouter } from "expo-router"
import { Text, View } from "react-native"

// Assets
import HeroImage from "@/assets/images/compressed/restaurantfood.jpg"

import { Button } from "@/shared/ui/button"

export function HeroIntro() {
	const router = useRouter()

	const onHandleRoute = () => {
		router.push("/reservations")
	}

	return (
		<View className="bg-primary-green px-4 pb-6 pt-4">
			<View className="mb-3 flex-row items-center gap-3">
				<View className="flex-1">
					<Text className="font-display text-4xl text-primary-yellow">Little Lemon</Text>
					<Text className="font-display text-xl text-white">Chicago</Text>
					<Text className="font-body text-white">
						We are a family owned Mediterranean restaurant, focused on traditional recipes served
						with a modern twist.
					</Text>
				</View>

				<Image
					source={HeroImage}
					contentFit="cover"
					transition={200}
					style={{ width: 112, height: 128, borderRadius: 8 }}
				/>
			</View>

			<Button label="Reserve a table" onPress={onHandleRoute} />
		</View>
	)
}
