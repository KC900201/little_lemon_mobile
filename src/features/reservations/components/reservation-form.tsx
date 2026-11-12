import { zodResolver } from "@hookform/resolvers/zod"
import { useFocusEffect, useRouter } from "expo-router"
import { useCallback, useEffect, useMemo, useState } from "react"
import { Controller, type FieldErrors, useForm } from "react-hook-form"
import { AccessibilityInfo, Text, View } from "react-native"

import { Button } from "@/shared/ui/button"
import { Checkbox } from "@/shared/ui/checkbox"
import { DateField } from "@/shared/ui/date-field"
import { FormTextField } from "@/shared/ui/form-text-field"
import { RefreshableScrollView } from "@/shared/ui/refreshable"
import { LoadingState } from "@/shared/ui/state-views"

import { useAvailableSlots } from "../hooks/use-available-slots"
import {
	buildReservationDefaults,
	type ReservationFormValues,
	reservationSchema,
} from "../schema/reservation-schema"
import { ConfirmationModal } from "./confirmation-modal"
import { TimeSlotPicker } from "./time-slot-picker"

interface ReservationFormProps {
	initialDate: string
	onConfirmed: (values: ReservationFormValues) => void
}

const Heading = ({ children }: { children: string }) => (
	<Text accessibilityRole="header" className="font-heading mb-2 mt-4 text-xl text-secondary-dark">
		{children}
	</Text>
)

export function ReservationForm({ initialDate, onConfirmed }: ReservationFormProps) {
	const router = useRouter()
	const defaults = useMemo(() => buildReservationDefaults(initialDate), [initialDate])
	const [pending, setPending] = useState<ReservationFormValues | null>(null)

	const {
		control,
		handleSubmit,
		reset,
		setValue,
		watch,
		formState: { errors },
	} = useForm<ReservationFormValues>({
		resolver: zodResolver(reservationSchema),
		defaultValues: defaults,
	})

	const date = watch("date")
	const slotId = watch("slotId")
	const slots = useAvailableSlots(date)
	const selectedSlot = slots.data?.find((s) => s.id === slotId)

	// A refreshed list may no longer offer the chosen slot
	useEffect(() => {
		if (slotId && slots.data && !slots.data.some((s) => s.id === slotId && s.available)) {
			setValue("slotId", "")
		}
	}, [slots.data, slotId, setValue])

	useFocusEffect(
		useCallback(
			() => () => {
				reset(defaults)
				setPending(null)
			},
			[reset, defaults],
		),
	)

	const onInvalid = (e: FieldErrors<ReservationFormValues>) => {
		const first = Object.values(e)[0]?.message
		AccessibilityInfo.announceForAccessibility(
			`The form has ${Object.keys(e).length} errors. ${first ?? ""}`,
		)
	}

	const refresh = useCallback(() => slots.refetch(), [slots])

	return (
		<RefreshableScrollView
			onRefresh={refresh}
			testID="reservation-form"
			className="flex-1 bg-white px-4 pt-2"
			automaticallyAdjustKeyboardInsets
		>
			<Heading>Reservation Details</Heading>

			<DateField
				testID="field-date"
				label="Visitation date"
				required
				value={date}
				minimumDate={new Date()}
				error={errors.date?.message}
				onChange={(v) => setValue("date", v, { shouldValidate: true })}
			/>

			<Text className="mb-1 font-body-bold text-secondary-dark">
				Visitation time <Text className="text-red-600">*</Text>
			</Text>
			{slots.isPending ? (
				<LoadingState label="Loading time slots" />
			) : (
				<TimeSlotPicker
					slots={slots.data ?? []}
					selectedId={slotId || null}
					onSelect={(id) => setValue("slotId", id, { shouldValidate: true })}
				/>
			)}
			{errors.slotId ? (
				<Text role="alert" className="mt-1 text-xs text-red-600">
					{errors.slotId.message}
				</Text>
			) : null}

			<View className="mt-4" />
			<FormTextField
				control={control}
				name="partySize"
				label="Number of people"
				required
				keyboardType="number-pad"
			/>

			<Heading>Visitor Information</Heading>
			<FormTextField
				control={control}
				name="name"
				label="Name"
				required
				autoComplete="name"
				textContentType="name"
			/>
			<FormTextField
				control={control}
				name="phone"
				label="Phone number"
				required
				keyboardType="phone-pad"
				autoComplete="tel"
			/>
			<FormTextField
				control={control}
				name="email"
				label="Email address"
				required
				keyboardType="email-address"
				autoCapitalize="none"
				autoComplete="email"
			/>

			<Heading>Other details</Heading>
			<FormTextField control={control} name="courseReservation" label="Course reservation" />
			<FormTextField
				control={control}
				name="specialRequest"
				label="Special request"
				multiline
				numberOfLines={4}
			/>

			<Controller
				control={control}
				name="agreedToTerms"
				render={({ field }) => (
					<Checkbox
						testID="field-agreedToTerms"
						checked={field.value}
						onChange={field.onChange}
						label="I agree with the Terms and Conditions, and Privacy Policy"
						error={errors.agreedToTerms?.message}
					/>
				)}
			/>

			<View className="my-4 gap-3">
				<Button
					testID="reserve-submit"
					label="Reserve a table"
					onPress={handleSubmit(setPending, onInvalid)}
				/>
				<Button label="Cancel" variant="secondary" onPress={() => router.replace("/")} />
			</View>

			<ConfirmationModal
				visible={pending !== null}
				values={pending}
				slotTime={selectedSlot?.time ?? ""}
				onCancel={() => setPending(null)}
				onConfirm={() => {
					if (pending) onConfirmed(pending)
					setPending(null)
					reset(defaults)
				}}
			/>
		</RefreshableScrollView>
	)
}
