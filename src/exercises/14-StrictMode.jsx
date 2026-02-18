// 14. STRICT MODE
// Add useEffect that logs "mounted" and cleanup that logs "cleanup". In dev with Strict Mode, observe: effect → cleanup → effect. Understand why.
// Done when: You've seen the double mount/cleanup pattern and understand it.

import { useEffect } from "react";

export default function StrictModeExercise() {
  useEffect(() => {
    // TODO: console.log('mounted');
    return () => {
      // TODO: console.log('cleanup');
    };
  }, []);

  return (
    <div>
      <h2>Exercise 14: Strict Mode</h2>
      <p>Open the console. With Strict Mode, you should see: mounted → cleanup → mounted.</p>
    </div>
  );
}
