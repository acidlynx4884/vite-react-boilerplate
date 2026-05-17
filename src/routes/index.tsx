import type React from "react";
import { createBrowserRouter } from "react-router-dom";

export const router = createBrowserRouter([
	{
		path: "/",
		lazy: async (): Promise<{ Component: React.ComponentType }> => {
			const { Home } = await import("@/pages/Home");
			return { Component: Home };
		},
	},
	{
		path: "/contact",
		lazy: async (): Promise<{ Component: React.ComponentType }> => {
			const { ContactPage } = await import("@/pages/ContactPage");
			return { Component: ContactPage };
		},
	},
]);
