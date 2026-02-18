// 20. ERROR BOUNDARIES
// ErrorBoundary class: on error show fallback with "Something went wrong" and "Try again". Try again resets so child re-mounts. Wrap ThrowButton.
// Done when: Throwing shows fallback; "Try again" recovers.

import { Component, useState } from "react";

class ErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error(error, info);
  }

  reset = () => this.setState({ hasError: false });

  render() {
    if (this.state.hasError) {
      return (
        <div>
          <p>Something went wrong.</p>
          <button onClick={() => { this.reset(); this.props.onReset?.(); }}>Try again</button>
        </div>
      );
    }
    return this.props.children;
  }
}

function ThrowButton() {
  const [throwError, setThrowError] = useState(false);
  if (throwError) throw new Error("Oops!");
  return <button onClick={() => setThrowError(true)}>Throw error</button>;
}

export default function ErrorBoundariesExercise() {
  const [key, setKey] = useState(0);
  return (
    <div>
      <h2>Exercise 20: Error Boundaries</h2>
      <ErrorBoundary onReset={() => setKey((k) => k + 1)}>
        <ThrowButton key={key} />
      </ErrorBoundary>
    </div>
  );
}
