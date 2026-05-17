import type { ComponentReturn } from "@/common/types";

export const Spinner = (): ComponentReturn => (
	<div aria-label="Loading" className="flex items-center justify-center w-full h-full min-h-screen" role="status">
		<div className="w-8 h-8 border-4 border-gray-200 border-t-blue-500 rounded-full animate-spin" />
	</div>
);
