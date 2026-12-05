import { router } from "expo-router"
import { View } from "react-native"

import { ReservationForm } from "@/features/reservations/components/reservation-form"
import { toLocalISODate } from "@/shared/lib/date"

export default function ReservationsRoute() {
	const date = toLocalISODate(new Date())

	return (
		<View className="flex-1 bg-white">
			<ReservationForm
				initialDate={date}
				onConfirmed={(values) => {
					router.replace({
						pathname: "/reservations/success",
						params: { phone: values.phone },
					})
				}}
			/>
		</View>
	)
}
