// 18. PORTALS
// Modal: "Open modal" renders backdrop + content via createPortal(..., document.body). Close on backdrop click or "Close". Optional: Escape.
// Done when: Modal opens/closes; content is under document.body in DOM.

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";

export default function PortalsExercise() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onEscape = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onEscape);
    return () => window.removeEventListener("keydown", onEscape);
  }, [open]);

  const modal = open
    ? createPortal(
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
          onClick={(e) => e.target === e.currentTarget && setOpen(false)}
        >
          <div
            style={{ background: "var(--bg)", padding: 24, borderRadius: 8 }}
            onClick={(e) => e.stopPropagation()}
          >
            <p>Modal content (portal to document.body)</p>
            <button onClick={() => setOpen(false)}>Close</button>
          </div>
        </div>,
        document.body
      )
    : null;

  return (
    <div>
      <h2>Exercise 18: Portals</h2>
      <button onClick={() => setOpen(true)}>Open modal</button>
      {modal}
    </div>
  );
}
