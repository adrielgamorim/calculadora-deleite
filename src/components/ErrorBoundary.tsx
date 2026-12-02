import { Component, type ErrorInfo, type ReactNode } from "react";
import { Button } from "@components/atoms/Button";
import * as Page from "@components/PageLayout.styled";

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

/** Shows a recoverable message instead of a blank screen when a page fails to load or render. */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(error, info.componentStack);
  }

  render() {
    if (!this.state.hasError) return this.props.children;
    return (
      <Page.EmptyState role="alert">
        <p>Não foi possível carregar esta página. Talvez uma nova versão tenha sido publicada.</p>
        <Button variant="primary" onClick={() => window.location.reload()}>Recarregar</Button>
      </Page.EmptyState>
    );
  }
}
