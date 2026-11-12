import { Karla_400Regular, Karla_500Medium, Karla_700Bold } from "@expo-google-fonts/karla"
import {
	MarkaziText_400Regular,
	MarkaziText_500Medium,
	useFonts,
} from "@expo-google-fonts/markazi-text"
import { QueryClientProvider } from "@tanstack/react-query"
import { SplashScreen, Stack } from "expo-router"
import { useEffect } from "react"
import { SafeAreaProvider } from "react-native-safe-area-context"

import { queryClient } from "@/shared/lib/query-client"

import { AuthProvider, useAuth } from "@/context/auth-context"

import "@/global.css"
import { GestureHandlerRootView } from "react-native-gesture-handler"

// https://moti.fyi/installation, https://docs.expo.dev/develop/user-interface/animation/,
// https://docs.expo.dev/versions/latest/sdk/reanimated/

/**
 * To-do:
 * [x] Create user profile tab / page feature
 * 	[x] Update user profile feature (name, photo, dob)
 * [ ] Create new APIs ***
 * 	[ ] menu options API
 *  [ ] reservation API
 * [x] UI updates **
 *  [x] react-native-reanimated, react-native-worklets, moti
 *  [ ] TDD workflow (continue step 9)
 */

SplashScreen.preventAutoHideAsync()

function RootNavigator() {
	const { session, isReady } = useAuth()

	useEffect(() => {
		if (isReady) SplashScreen.hideAsync()
	}, [isReady])

	if (!isReady) return null

	const isSignedIn = !!session

	return (
		<Stack screenOptions={{ headerShown: false, animation: "fade" }}>
			<Stack.Protected guard={!isSignedIn}>
				<Stack.Screen name="(auth)" />
			</Stack.Protected>
			<Stack.Protected guard={isSignedIn}>
				<Stack.Screen name="(tabs)" />
			</Stack.Protected>
		</Stack>
	)
}

export default function RootLayout() {
	const [fontsLoaded] = useFonts({
		MarkaziText: MarkaziText_400Regular,
		"MarkaziText-Medium": MarkaziText_500Medium,
		Karla: Karla_400Regular,
		"Karla-Medium": Karla_500Medium,
		"Karla-Bold": Karla_700Bold,
	})

	if (!fontsLoaded) return null

	return (
		<GestureHandlerRootView style={{ flex: 1 }}>
			<SafeAreaProvider>
				<QueryClientProvider client={queryClient}>
					<AuthProvider>
						<RootNavigator />
					</AuthProvider>
				</QueryClientProvider>
			</SafeAreaProvider>
		</GestureHandlerRootView>
	)
}
