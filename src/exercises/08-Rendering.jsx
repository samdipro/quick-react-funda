// 8. RENDERING
// Data view with states: idle, loading, error, empty, success. One state object (e.g. { status, data, error }). Different UI per state. Way to trigger each for testing.
// Done when: All five states show the correct UI.

import { useState } from "react";

const STATUS = { IDLE: "idle", LOADING: "loading", ERROR: "error", EMPTY: "empty", SUCCESS: "success" };

export default function RenderingExercise() {
  const [viewState, setViewState] = useState({ status: STATUS.IDLE, data: null, error: null });

  return (
    <div>
      <h2>Exercise 8: Rendering</h2>
      <div style={{ marginBottom: 16 }}>
        {Object.keys(STATUS).map((s) => (
          <button
            key={s}
            onClick={() =>
              setViewState({
                status: STATUS[s],
                data: s === "SUCCESS" ? ["A", "B", "C"] : null,
                error: s === "ERROR" ? new Error("Failed") : null,
              })
            }
          >
            {s}
          </button>
        ))}
      </div>
      {/* Switch on viewState.status: render idle / loading / error / empty / success UI */}
    </div>
  );
}
