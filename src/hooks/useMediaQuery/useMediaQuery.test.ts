import { renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useMediaQuery } from "./useMediaQuery";

const mockMatchMedia = (matches: boolean): void => {
	vi.stubGlobal(
		"matchMedia",
		vi.fn().mockImplementation((query: string) => ({
			matches,
			media: query,
			addEventListener: vi.fn(),
			removeEventListener: vi.fn(),
		}))
	);
};

describe("useMediaQuery", () => {
	beforeEach(() => {
		vi.unstubAllGlobals();
	});

	it("returns true when query matches", () => {
		mockMatchMedia(true);
		const { result } = renderHook(() => useMediaQuery("(max-width: 768px)"));
		expect(result.current).toBe(true);
	});

	it("returns false when query does not match", () => {
		mockMatchMedia(false);
		const { result } = renderHook(() => useMediaQuery("(max-width: 768px)"));
		expect(result.current).toBe(false);
	});
});
