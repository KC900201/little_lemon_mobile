import { Image } from "expo-image"
import { Text, View } from "react-native"

import { MENU_IMAGES } from "@/features/reservations/api/menu-images"
import { BadgeCheck } from "@/shared/ui/badge-check"

interface MenuItemCardProps {
	name: string
	description?: string
	price: string
	imageKey: string
	isSpecial?: boolean
}

export function MenuItemCard({ name, description, price, imageKey, isSpecial }: MenuItemCardProps) {
	const image = MENU_IMAGES[imageKey]

	return (
		<View
			accessible
			accessibilityLabel={`${name}, $${price}${isSpecial ? ", chef's special" : ""}. ${description ?? ""}`}
			className="flex-row gap-3 border-b border-secondary-gray px-4 py-3"
			testID={`menu-item-${name}`}
		>
			{image ? (
				<Image
					source={image}
					style={{ width: 64, height: 64, borderRadius: 16 }}
					contentFit="cover"
					cachePolicy="memory-disk"
					recyclingKey={imageKey}
					accessibilityElementsHidden
				/>
			) : null}
			<View className="flex-1 gap-1">
				<View className="flex-row items-center gap-2">
					<Text className="font-body-bold text-secondary-dark">{name}</Text>
					{isSpecial ? <BadgeCheck size={14} /> : null}
				</View>
				{description ? (
					<Text className="font-body text-sm text-secondary-dark/70" numberOfLines={2}>
						{description}
					</Text>
				) : null}
				<Text className="font-body-bold text-primary-green">${price}</Text>
			</View>
		</View>
	)
}
