// 11. CONTROLLED COMPONENTS
// Contact form: name, email, message (textarea). Single state object. Live preview "Reply to: name <email>". Disable submit if name or email empty.
// Done when: Preview updates as user types; submit disabled when name or email is empty.

import { useState } from "react";

export default function ControlledComponentsExercise() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const update = (field) => (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const canSubmit = form.name.trim() && form.email.trim();

  return (
    <div>
      <h2>Exercise 11: Controlled Components</h2>
      <form onSubmit={(e) => e.preventDefault()}>
        <div>
          <input value={form.name} onChange={update("name")} placeholder="Name" />
        </div>
        <div>
          <input type="email" value={form.email} onChange={update("email")} placeholder="Email" />
        </div>
        <div>
          <textarea value={form.message} onChange={update("message")} placeholder="Message" rows={3} />
        </div>
        <p>Reply to: {form.name.trim() || "—"} &lt;{form.email.trim() || "—"}&gt;</p>
        <button type="submit" disabled={!canSubmit}>
          Submit
        </button>
      </form>
    </div>
  );
}
