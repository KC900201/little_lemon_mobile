import { Tabs } from "expo-router"
import { House, UserRound, UtensilsCrossed } from "lucide-react-native"

import { colors } from "@/shared/theme/colors"

export default function BottomTabsLayout() {
	return (
		<Tabs
			screenOptions={{
				headerShown: false,
				tabBarActiveTintColor: colors.primaryGreen,
				tabBarInactiveTintColor: colors.secondaryDark,
				tabBarActiveBackgroundColor: colors.secondaryPeach,
				tabBarStyle: { backgroundColor: colors.secondaryGray },
				tabBarLabelStyle: { fontFamily: "Karla-Medium", fontSize: 12 },
				animation: "shift",
			}}
		>
			<Tabs.Screen
				name="index"
				options={{
					title: "Home",
					tabBarIcon: ({ color, size }) => <House color={color} size={size} />,
					tabBarButtonTestID: "tab-home",
					tabBarAccessibilityLabel: "Home",
				}}
			/>
			<Tabs.Screen
				name="reservations"
				options={{
					title: "Reservations",
					tabBarButtonTestID: "tab-reservations",
					tabBarAccessibilityLabel: "Reservations",
					tabBarIcon: ({ color, size }) => <UtensilsCrossed color={color} size={size} />,
				}}
			/>

			<Tabs.Screen
				name="profile"
				options={{
					title: "Profile",
					tabBarButtonTestID: "tab-profile",
					tabBarAccessibilityLabel: "Profile",
					tabBarIcon: ({ color, size }) => <UserRound color={color} size={size} />,
				}}
			/>
		</Tabs>
	)
}
