// 9. EVENT HANDLING
// Form: one or two inputs, "Save" and "Reset". Submit: preventDefault, store values in state. Reset clears form state.
// Done when: No reload on submit; Save and Reset work.

import { useState } from "react";

export default function EventHandlingExercise() {
  const [saved, setSaved] = useState(null); // or { name: '', email: '' }

  const handleSubmit = (e) => {
    // preventDefault; read form data; setSaved(...)
  };

  const handleReset = () => {
    // clear saved state
  };

  return (
    <div>
      <h2>Exercise 9: Event Handling</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" />
        <input name="email" type="email" placeholder="Email" />
        <button type="submit">Save</button>
        <button type="button" onClick={handleReset}>
          Reset
        </button>
      </form>
      {saved && <pre>Saved: {JSON.stringify(saved)}</pre>}
    </div>
  );
}
