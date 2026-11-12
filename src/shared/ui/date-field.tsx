import DateTimePicker from "@react-native-community/datetimepicker"
import { useState } from "react"
import { Platform, Pressable, Text, View } from "react-native"

import { fromISODate, toLocalISODate } from "../lib/date"

interface DateFieldProps {
	label: string
	value: string
	onChange: (isoDate: string) => void
	error?: string
	required?: boolean
	minimumDate?: Date
	maximumDate?: Date
	testID?: string
}

export function DateField({
	label,
	value,
	onChange,
	error,
	required,
	minimumDate,
	maximumDate,
	testID,
}: DateFieldProps) {
	const [open, setOpen] = useState(false)

	return (
		<View className="mb-4">
			<Text className="mb-1 font-body-bold text-secondary-dark">
				{label}
				{required ? <Text className="text-red-600"> *</Text> : null}
			</Text>
			<Pressable
				testID={testID}
				accessibilityRole="button"
				accessibilityLabel={`${label}, ${value || "not selected"}`}
				accessibilityHint="Opens the date picker"
				onPress={() => setOpen(true)}
				className={`min-h-[48px] justify-center rounded-card border bg-white px-3 ${error ? "border-red-500" : "border-secondary-gray"}`}
			>
				<Text className="font-body text-base text-secondary-dark">{value || "Select a date"}</Text>
			</Pressable>
			{open ? (
				<DateTimePicker
					value={value ? fromISODate(value) : new Date()}
					mode="date"
					minimumDate={minimumDate}
					maximumDate={maximumDate}
					display={Platform.OS === "ios" ? "inline" : "default"}
					onValueChange={(_e: unknown, d?: Date) => {
						setOpen(Platform.OS === "ios")
						if (d) onChange(toLocalISODate(d))
					}}
				/>
			) : null}
			{error ? (
				<Text role="alert" className="mt-1 text-xs text-red-600">
					{error}
				</Text>
			) : null}
		</View>
	)
}
