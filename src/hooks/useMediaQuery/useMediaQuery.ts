import { useEffect, useState } from "react";

export const useMediaQuery = (query: string): boolean => {
	const [matches, setMatches] = useState<boolean>(
		(): boolean => window.matchMedia(query).matches
	);

	useEffect((): (() => void) => {
		const media = window.matchMedia(query);
		const listener = (event: MediaQueryListEvent): void => {
			setMatches(event.matches);
		};

		media.addEventListener("change", listener);
		return (): void => {
			media.removeEventListener("change", listener);
		};
	}, [query]);

	return matches;
};
