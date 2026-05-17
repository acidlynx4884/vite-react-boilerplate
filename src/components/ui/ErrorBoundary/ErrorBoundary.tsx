import { Component, type ErrorInfo, type ReactNode } from "react";

interface Props {
	children: ReactNode;
	fallback?: ReactNode;
}

interface State {
	hasError: boolean;
	error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
	public override state: State = { hasError: false, error: null };

	public static getDerivedStateFromError(error: Error): State {
		return { hasError: true, error };
	}

	public override componentDidCatch(error: Error, info: ErrorInfo): void {
		console.error("Uncaught error:", error, info.componentStack);
	}

	public override render(): ReactNode {
		if (this.state.hasError) {
			return (
				this.props.fallback ?? (
					<div className="flex flex-col items-center justify-center w-full h-screen gap-4">
						<p className="text-xl font-semibold">Something went wrong.</p>
						<button
							className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
							type="button"
							onClick={(): void => {
								this.setState({ hasError: false, error: null });
							}}
						>
							Try again
						</button>
					</div>
				)
			);
		}

		return this.props.children;
	}
}
