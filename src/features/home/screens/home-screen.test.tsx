import { act, screen, userEvent, waitFor } from "@testing-library/react-native"

import { mockMenuApi } from "@/features/reservations/api/mock-menu"
import { renderWithProviders } from "@/test/render"

import { HomeScreen } from "./home-screen"

jest.mock("expo-router", () => ({ useRouter: () => ({ push: jest.fn() }) }))

describe("HomeScreen", () => {
	it("filters by search text", async () => {
		await renderWithProviders(<HomeScreen />)
		expect(await screen.findByText("Greek Salad")).toBeOnTheScreen()
		await userEvent.setup().type(screen.getByTestId("menu-search"), "penne")
		expect(await screen.findByText("Penne Pasta")).toBeOnTheScreen()
		await waitFor(() => expect(screen.queryByText("Greek Salad")).not.toBeOnTheScreen())
	})

	it("refetches on pull-to-refresh", async () => {
		const spy = jest.spyOn(mockMenuApi, "getMenus")
		await renderWithProviders(<HomeScreen />)
		await screen.findByText("Greek Salad")
		spy.mockClear()
		await act(async () => screen.getByTestId("menu-list").props.refreshControl.props.onRefresh())
		expect(spy).toHaveBeenCalledTimes(1)
	})
})
