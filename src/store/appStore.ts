import { create } from "zustand";

interface AppState {
	theme: "light" | "dark";
	setTheme: (theme: "light" | "dark") => void;
}

export const useAppStore = create<AppState>()((set): AppState => ({
	theme: "light",
	setTheme: (theme): void => {
		set({ theme });
	},
}));
