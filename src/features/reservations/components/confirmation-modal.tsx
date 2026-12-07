import { Modal, Text, View } from "react-native"

import { toLocalISODate } from "@/shared/lib/date"

import { ReservationFormValues } from "../schema/reservation-schema"

import { Button } from "@/shared/ui/button"
import { FadeInView } from "@/shared/ui/motion"

interface Props {
	visible: boolean
	values: ReservationFormValues | null
	slotTime: string
	onCancel: () => void
	onConfirm: () => void
}

export function ConfirmationModal({ visible, values, slotTime, onCancel, onConfirm }: Props) {
	if (!values) return null

	const rows: [string, string][] = [
		["Transaction Date", toLocalISODate(new Date())],
		["Visitation Date", values.date],
		["Visitation Time", slotTime || "-"],
		["Number of people", values.partySize],
		["Name", values.name],
		["Phone number", values.phone],
		["Email address", values.email],
		["Course reservation", values.courseReservation || "none (table only)"],
		["Special request", values.specialRequest || "-"],
	]

	return (
		<Modal visible={visible} transparent animationType="fade" onRequestClose={onCancel}>
			<View
				accessibilityViewIsModal
				className="flex-1 items-center justify-center bg-black/40 px-6"
			>
				<View className="w-full rounded-lg bg-white p-4">
					<FadeInView>
						{/* Confirmation message */}
						<View accessibilityRole="header" className="mb-3 rounded bg-secondary-dark p-3">
							<Text className="font-body-bold text-white">Please confirm your reservation</Text>
						</View>

						{/* Reservation information */}
						<Text className="mb-2 font-body-bold text-secondary-dark">
							Your reservation information:
						</Text>
						<View className="mb-4 rounded border border-secondary-dark/40 p-3">
							{rows.map(([label, val]) => (
								<View key={label} className="mb-1 flex-row justify-between">
									<Text className="text-xs text-secondary-dark">{label}:</Text>
									<Text className="font-body-bold text-xs text-secondary-dark">{val}</Text>
								</View>
							))}
						</View>

						{/* Inquiry */}
						<Text className="mb-3 text-center font-body-bold text-secondary-dark">
							Are you sure you want to proceed?
						</Text>

						<View className="flex-row items-center justify-center gap-10">
							<Button variant="secondary" onPress={onCancel} label="Cancel" />
							<Button onPress={onConfirm} label="Checkout" />
						</View>
					</FadeInView>
				</View>
			</View>
		</Modal>
	)
}
