import { Slot, usePathname } from "expo-router"
import { useState } from "react"
import { Alert, Modal, Pressable, View } from "react-native"

import { Header } from "@/shared/ui/header"
import { SideMenuContent } from "@/shared/ui/side-menu-content"

export default function TabsLayout() {
	const pathname = usePathname()
	const [menuOpen, setMenuOpen] = useState(false)

	return (
		<View style={{ flex: 1 }}>
			<Header
				showBack={pathname === "/reservations/success"}
				onMenuPress={() => setMenuOpen(true)}
				onBasketPress={() => Alert.alert("You clicked the basket")}
			/>
			<Slot />

			<Modal
				visible={menuOpen}
				animationType="fade"
				transparent
				statusBarTranslucent
				onRequestClose={() => setMenuOpen(false)}
			>
				<View style={{ flex: 1, flexDirection: "row" }}>
					<View style={{ width: "75%", backgroundColor: "#fff" }}>
						<SideMenuContent onClose={() => setMenuOpen(false)} />
					</View>
					<Pressable
						accessibilityRole="button"
						accessibilityLabel="Close menu"
						style={{ flex: 1, backgroundColor: "#0006" }}
						onPress={() => setMenuOpen(false)}
					/>
				</View>
			</Modal>
		</View>
	)
}
