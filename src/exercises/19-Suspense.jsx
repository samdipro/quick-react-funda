// 19. SUSPENSE
// Lazy-load a component (e.g. LazyBox). On "Load", render inside Suspense with fallback. Fallback shows while loading.
// Done when: Fallback appears briefly; then lazy component renders.

import { Suspense, lazy, useState } from "react";

const LazyBox = lazy(() => import("./LazyBox"));

export default function SuspenseExercise() {
  const [show, setShow] = useState(false);

  return (
    <div>
      <h2>Exercise 19: Suspense</h2>
      <button onClick={() => setShow((s) => !s)}>{show ? "Hide" : "Load"} lazy component</button>
      {show && (
        <Suspense fallback={<p>Loading…</p>}>
          <LazyBox />
        </Suspense>
      )}
    </div>
  );
}
