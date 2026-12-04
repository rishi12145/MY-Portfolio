"use client";

import React from "react";

interface Props {
  label: string;
  fallback: (reset: () => void) => React.ReactNode;
  children: React.ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  override componentDidCatch(error: unknown) {
    if (process.env.NODE_ENV === "development") {
      console.warn(`[3D ErrorBoundary:${this.props.label}]`, error);
    }
  }

  reset = () => {
    this.setState({ hasError: false });
  };

  override render() {
    if (this.state.hasError) {
      return this.props.fallback(this.reset);
    }
    return this.props.children;
  }
}
