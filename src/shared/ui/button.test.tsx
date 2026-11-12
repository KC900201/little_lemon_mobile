import { render, screen, userEvent } from "@testing-library/react-native"

import { Button } from "./button"

describe("Button", () => {
	it("calls onPress", async () => {
		const onPress = jest.fn()
		await render(<Button label="Save" onPress={onPress} />)
		await userEvent.setup().press(screen.getByRole("button", { name: "Save" }))
		expect(onPress).toHaveBeenCalledTimes(1)
	})

	it("ignores presses and reports busy while loading", async () => {
		const onPress = jest.fn()
		await render(<Button label="Save" onPress={onPress} loading />)
		const btn = screen.getByRole("button", { name: "Save" })
		await userEvent.setup().press(btn)
		expect(onPress).not.toHaveBeenCalled()
		expect(btn).toBeBusy()
	})

	it("is disabled when disabled", async () => {
		await render(<Button label="Save" disabled />)
		expect(screen.getByRole("button", { name: "Save" })).toBeDisabled()
	})
})
