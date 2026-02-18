// 12. HOOKS
// Custom hook useCounter(initialValue, step) returns [count, increment, decrement]. Use it twice for two independent counters.
// Done when: Both counters work independently.

import { useState } from "react";

// function useCounter(initialValue = 0, step = 1) {
//   const [count, setCount] = useState(initialValue);
//   const increment = () => setCount((c) => c + step);
//   const decrement = () => setCount((c) => c - step);
//   return [count, increment, decrement];
// }

export default function HooksExercise() {
  // const [countA, incA, decA] = useCounter(0, 1);
  // const [countB, incB, decB] = useCounter(10, 2);

  return (
    <div>
      <h2>Exercise 12: Hooks</h2>
      <div style={{ display: "flex", gap: 24 }}>
        {/* Counter A: countA, +, - */}
        {/* Counter B: countB, +, - */}
      </div>
    </div>
  );
}
