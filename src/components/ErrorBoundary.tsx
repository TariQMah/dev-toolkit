import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  failed: boolean;
}

/** Catches render and lazy-chunk loading errors so a broken tool never blanks the whole site. */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    // Logged to the browser console only. Nothing is sent anywhere.
    console.error('DevToolkit render error:', error, info.componentStack);
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div role="alert" className="card p-6">
        <h2 className="text-lg font-semibold">Something went wrong</h2>
        <p className="muted mt-2 text-sm">
          This tool failed to load. Check your connection and reload the page. If it keeps
          happening, please open an issue on GitHub.
        </p>
        <button
          type="button"
          className="btn btn-primary mt-4"
          onClick={() => window.location.reload()}
        >
          Reload page
        </button>
      </div>
    );
  }
}
