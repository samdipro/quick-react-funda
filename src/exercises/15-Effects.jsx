// 15. EFFECTS
// Fetch https://jsonplaceholder.typicode.com/posts/1 on mount. Show loading, then title/body or error. AbortController in cleanup.
// Done when: Loading and data/error states work; no fetch-after-unmount when switching away.

import { useState, useEffect } from "react";

const URL = "https://jsonplaceholder.typicode.com/posts/1";

export default function EffectsExercise() {
  const [state, setState] = useState({ status: "idle", data: null, error: null });

  useEffect(() => {
    const ac = new AbortController();
    setState((s) => ({ ...s, status: "loading" }));

    fetch(URL, { signal: ac.signal })
      .then((res) => res.json())
      .then((data) => setState({ status: "success", data, error: null }))
      .catch((err) => {
        if (err.name !== "AbortError") setState((s) => ({ ...s, status: "error", error: err }));
      });

    return () => ac.abort();
  }, []);

  if (state.status === "loading") return <p>Loading…</p>;
  if (state.status === "error") return <p>Error: {state.error?.message}</p>;
  if (state.status === "success")
    return (
      <div>
        <h3>{state.data?.title}</h3>
        <p>{state.data?.body}</p>
      </div>
    );
  return <p>Idle (effect runs on mount).</p>;
}
