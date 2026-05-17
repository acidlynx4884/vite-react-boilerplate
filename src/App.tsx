import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";
import { RouterProvider } from "react-router-dom";
import { ErrorBoundary } from "./components/ui/ErrorBoundary/index";
import { ReactQueryDevelopmentTools } from "./lib/devtools/ReactQueryDevelopmentTools";
import { queryClient } from "./lib/queryClient";
import type { ComponentReturn } from "./common/types";
import { router } from "./routes";

const App = (): ComponentReturn => {
	return (
		<ErrorBoundary>
			<QueryClientProvider client={queryClient}>
				<RouterProvider router={router} />
				<Toaster position="top-right" />
				<ReactQueryDevelopmentTools initialIsOpen={false} position="bottom" />
			</QueryClientProvider>
		</ErrorBoundary>
	);
};

export default App;
