import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import { Alert, View } from "react-native"

import { useAuth } from "@/context/auth-context"

import { Button } from "@/shared/ui/button"
import { DateField } from "@/shared/ui/date-field"
import { FormTextField } from "@/shared/ui/form-text-field"
import { ProfileFormValues, profileSchema } from "../schema/profile-schema"

export function ProfileEditForm() {
	const { user, updateProfile } = useAuth()
	const {
		control,
		handleSubmit,
		formState: { isSubmitting, errors },
	} = useForm<ProfileFormValues>({
		resolver: zodResolver(profileSchema),
		values: { name: user?.name ?? "", dateOfBirth: user?.dateOfBirth ?? "" },
	})

	const onSubmit = async (v: ProfileFormValues) => {
		try {
			await updateProfile(v)
		} catch (e) {
			Alert.alert("Couldn't save", e instanceof Error ? e.message : "Please try again")
		}
	}

	return (
		<View>
			<FormTextField control={control} name="name" label="Name" required autoComplete="name" />
			<Controller
				control={control}
				name="dateOfBirth"
				render={({ field }) => (
					<DateField
						testID="field-dob"
						label="Date of birth"
						required
						value={field.value}
						maximumDate={new Date()}
						error={errors.dateOfBirth?.message}
						onChange={field.onChange}
					/>
				)}
			/>
			<Button
				testID="profile-save"
				label="Save changes"
				loading={isSubmitting}
				onPress={handleSubmit(onSubmit)}
			/>
		</View>
	)
}
