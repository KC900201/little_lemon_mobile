import { Alert, Text, View } from "react-native"

import { useAuth } from "@/context/auth-context"

import { useAvatarUpload } from "../hooks/useAvatarUpload"
import { useSignOut } from "../hooks/useSignOut"

// Components
import { Avatar } from "@/shared/ui/avatar"
import { Button } from "@/shared/ui/button"
import { RefreshableScrollView } from "@/shared/ui/refreshable"
import { ProfileEditForm } from "../components/profile-edit.form"
import { ProfileInfoRow } from "../components/profile-info-row"

export function ProfileScreen() {
	const { user, refreshUser } = useAuth()
	const { pickAndUpload, isUploading } = useAvatarUpload()
	const confirmSignOut = useSignOut()

	if (!user) return null

	return (
		<RefreshableScrollView
			testID="profile-scroll"
			onRefresh={() =>
				refreshUser().catch(() => Alert.alert("Offline", "Couldn't refresh your profile."))
			}
			className="flex-1 bg-white"
			contentContainerClassName="p-6 gap-6"
			keyboardShouldPersistTaps="handled"
		>
			<Text
				accessibilityRole="header"
				className="font-heading text-center text-4xl text-primary-green"
			>
				User Profile
			</Text>

			<View className="items-center gap-3">
				<Avatar uri={user.profileImage} name={user.name} onPress={pickAndUpload} size={200} />
				<Button
					variant="tertiary"
					label={isUploading ? "Uploading…" : user.profileImage ? "Change photo" : "Add photo"}
					onPress={pickAndUpload}
					disabled={isUploading}
				/>
			</View>

			<ProfileEditForm />

			<View>
				<ProfileInfoRow label="Email" value={user.email} />
				{user.username ? <ProfileInfoRow label="Username" value={user.username} /> : null}
			</View>

			<Button variant="destructive" label="Sign out" onPress={confirmSignOut} />
		</RefreshableScrollView>
	)
}
