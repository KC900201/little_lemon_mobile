import { screen, userEvent } from "@testing-library/react-native"

import { renderWithProviders } from "@/test/render"
import { ReservationForm } from "./reservation-form"

jest.mock("expo-router", () => ({
	useRouter: () => ({ replace: jest.fn() }),
	useFocusEffect: jest.fn(),
}))

it("shows validation errors and blocks confirmation when empty", async () => {
	await renderWithProviders(<ReservationForm initialDate="2026-11-01" onConfirmed={jest.fn()} />)
	await userEvent.setup().press(screen.getByTestId("reserve-submit"))
	expect(await screen.findByText("Please select a time slot")).toBeOnTheScreen()
	expect(screen.queryByText("Please confirm your reservation")).not.toBeOnTheScreen()
})

it("opens the confirmation modal for valid input", async () => {
	const user = userEvent.setup()
	await renderWithProviders(<ReservationForm initialDate="2026-11-01" onConfirmed={jest.fn()} />)
	await user.press(await screen.findByRole("button", { name: "18:00" }))
	await user.type(screen.getByTestId("field-partySize"), "2")
	await user.type(screen.getByTestId("field-name"), "Kai Ng")
	await user.type(screen.getByTestId("field-phone"), "0901234567")
	await user.type(screen.getByTestId("field-email"), "kai@example.com")
	await user.press(screen.getByRole("checkbox"))
	await user.press(screen.getByTestId("reserve-submit"))
	expect(await screen.findByText("Please confirm your reservation")).toBeOnTheScreen()
})
