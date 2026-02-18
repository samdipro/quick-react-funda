// 16. REFS
// Form with three inputs (name, email, phone). Buttons: Next (focus next), Previous, Focus first. Use refs; handle boundaries.
// Done when: Next/Previous/First move focus correctly.

import { useRef } from "react";

export default function RefsExercise() {
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const phoneRef = useRef(null);
  const refs = [nameRef, emailRef, phoneRef];

  const focusFirst = () => refs[0].current?.focus();
  const focusNext = () => {
    const active = document.activeElement;
    const i = refs.findIndex((r) => r.current === active);
    const next = i < 0 ? 0 : i === refs.length - 1 ? 0 : i + 1;
    refs[next].current?.focus();
  };
  const focusPrev = () => {
    const active = document.activeElement;
    const i = refs.findIndex((r) => r.current === active);
    const prev = i <= 0 ? refs.length - 1 : i - 1;
    refs[prev].current?.focus();
  };

  return (
    <div>
      <h2>Exercise 16: Refs</h2>
      <form onSubmit={(e) => e.preventDefault()}>
        <div>
          <label>Name </label>
          <input ref={nameRef} type="text" />
        </div>
        <div>
          <label>Email </label>
          <input ref={emailRef} type="email" />
        </div>
        <div>
          <label>Phone </label>
          <input ref={phoneRef} type="tel" />
        </div>
        <div style={{ marginTop: 8 }}>
          <button type="button" onClick={focusFirst}>Focus first</button>
          <button type="button" onClick={focusPrev}>Previous</button>
          <button type="button" onClick={focusNext}>Next</button>
        </div>
      </form>
    </div>
  );
}
