import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.tsx";
import { Spinner } from "./components/ui/Spinner/index";
import "./styles/globals.css";
import "./lib/i18n";

const rootElement = document.querySelector("#root");
if (!rootElement) throw new Error("#root element not found");

ReactDOM.createRoot(rootElement).render(
	<React.StrictMode>
		<React.Suspense fallback={<Spinner />}>
			<App />
		</React.Suspense>
	</React.StrictMode>
);
