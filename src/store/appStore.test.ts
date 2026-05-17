import { act } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { useAppStore } from "./appStore";

describe("appStore", () => {
	beforeEach(() => {
		useAppStore.setState({ theme: "light" });
	});

	it("has light theme by default", () => {
		expect(useAppStore.getState().theme).toBe("light");
	});

	it("updates theme to dark", () => {
		act(() => {
			useAppStore.getState().setTheme("dark");
		});
		expect(useAppStore.getState().theme).toBe("dark");
	});

	it("updates theme back to light", () => {
		act(() => {
			useAppStore.getState().setTheme("dark");
			useAppStore.getState().setTheme("light");
		});
		expect(useAppStore.getState().theme).toBe("light");
	});
});
