import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Spinner } from "./Spinner";

describe("Spinner", () => {
	it("renders with accessible status role", () => {
		render(<Spinner />);
		expect(screen.getByRole("status")).toBeInTheDocument();
	});

	it("has accessible label", () => {
		render(<Spinner />);
		expect(screen.getByLabelText("Loading")).toBeInTheDocument();
	});
});
