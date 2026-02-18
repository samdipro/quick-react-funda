# React fundamentals – curriculum

Complete each exercise in `src/exercises/`. Run `npm run dev` and use the app to pick an exercise. Implement the solution in the corresponding file. Mark done when the "Done when" criteria are met.

---

- [ ] **1. Components** – `01-Components.jsx`  
  **Task:** Build a small layout from three components: `Header`, `Main`, and `Footer`. Compose them in a `PageLayout` component. Header shows a title, Main shows body content, Footer shows e.g. "© 2025". No wrapper div around the three except what’s needed for layout.  
  **Done when:** The page renders with distinct header, main, and footer areas.

- [ ] **2. JSX** – `02-JSX.jsx`  
  **Task:** Build a `UserCard` that receives a `user` object (name, email, avatarUrl) and renders a card: avatar image, name, email, and a "Message" button. Use semantic structure and avoid unnecessary wrappers.  
  **Done when:** The card displays all fields and the button renders.

- [ ] **3. Curly Braces** – `03-CurlyBraces.jsx`  
  **Task:** Given `lineItems` (array of `{ name, qty, price }`), render a mini invoice: each row shows name, qty, price, and line total (qty × price). Add a final row for grand total. All calculations in JSX with `{}`.  
  **Done when:** Invoice shows correct line totals and grand total.

- [ ] **4. Fragments** – `04-Fragments.jsx`  
  **Task:** Implement `DefinitionList`: it receives `items` (array of `{ term, definition }`) and renders a `<dl>`. Each term/definition pair must be valid HTML (adjacent `<dt>` and `<dd>`). Use a fragment so you don’t add an extra wrapper between `<dl>` and its children.  
  **Done when:** Rendered DOM is a single `<dl>` with multiple `<dt>`/`<dd>` pairs and no invalid wrappers.

- [ ] **5. Props** – `05-Props.jsx`  
  **Task:** Build a reusable `ResourceCard`: accepts `resource` (e.g. `{ id, title, body }`), optional `onAction` and `actionLabel`. Renders title, body, and if `onAction` is provided a button that calls `onAction(resource)`. Use it for two different resources.  
  **Done when:** Both cards render; the action button calls the callback with the right resource.

- [ ] **6. Children** – `06-Children.jsx`  
  **Task:** Build a `Panel` component: props `title` and `children`. Renders a bordered container with a header (title) and a body (children). Use it to wrap arbitrary content (e.g. a paragraph and a list).  
  **Done when:** Panel shows title and body; body displays passed children.

- [ ] **7. Keys** – `07-Keys.jsx`  
  **Task:** A reorderable list: each item has `id` and `label`. State holds the array. Render with `key={item.id}`. Add "Move up" / "Move down" (or "Sort A–Z") that reorders the array. Ensure no key warnings and that reordering doesn’t break focus or internal state.  
  **Done when:** List reorders correctly with stable keys and no console warnings.

- [ ] **8. Rendering** – `08-Rendering.jsx`  
  **Task:** Implement a data view with states: `idle`, `loading`, `error`, `empty`, `success`. Use one state (e.g. `{ status, data, error }`). Render different UI for each (e.g. "Click load", spinner, error message, "No items", list). Add a way to trigger each state for testing.  
  **Done when:** All five states show the correct UI.

- [ ] **9. Event Handling** – `09-EventHandling.jsx`  
  **Task:** A small form: one or two inputs, "Save" and "Reset". On submit, prevent default and store values in state. "Reset" clears the form state. Use `e.preventDefault()` and read from `e.target` if useful.  
  **Done when:** Submit doesn’t reload the page; Save and Reset behave correctly.

- [ ] **10. State** – `10-State.jsx`  
  **Task:** Todo list: input + "Add" button; list of items each with checkbox (toggle done) and "Delete". State: array of `{ id, text, done }`. Generate stable ids (e.g. `crypto.randomUUID()` or increment).  
  **Done when:** Add, toggle, and delete work; list updates correctly.

- [ ] **11. Controlled Components** – `11-ControlledComponents.jsx`  
  **Task:** Contact form: `name`, `email`, `message` (textarea). Single state object. Show a live preview (e.g. "Reply to: name &lt;email&gt;") and disable submit when name or email is empty.  
  **Done when:** Typing updates preview; submit is disabled when required fields are empty.

- [ ] **12. Hooks** – `12-Hooks.jsx`  
  **Task:** Implement a custom hook `useCounter(initialValue, step)` that returns `[count, increment, decrement]`. Use it in the component. Render two independent counters using the same hook to show it’s reusable.  
  **Done when:** Both counters work independently; hook is defined in the same file (or a small hook file).

- [ ] **13. Purity** – `13-Purity.jsx`  
  **Task:** A buggy component is provided: it mutates a prop (e.g. sorts an array in place) or uses `Date.now()` in render. Fix it so the component is pure: same props → same output; no mutation; no side effects in render.  
  **Done when:** Component is pure; output is deterministic from props.

- [ ] **14. Strict Mode** – `14-StrictMode.jsx`  
  **Task:** Add a `useEffect` that logs "mounted" and returns a cleanup that logs "cleanup". Run the app in dev with Strict Mode. Observe: effect runs, cleanup runs, effect runs again. Note why (double-invocation in dev).  
  **Done when:** You’ve seen the mount → cleanup → mount pattern and understand it.

- [ ] **15. Effects** – `15-Effects.jsx`  
  **Task:** Fetch a post from `https://jsonplaceholder.typicode.com/posts/1` on mount. Show loading, then title/body, or error. Use `AbortController` and abort the fetch in the effect cleanup.  
  **Done when:** Loading and data/error states work; no fetch-after-unmount warning when switching away.

- [ ] **16. Refs** – `16-Refs.jsx`  
  **Task:** Form with three inputs (e.g. name, email, phone). Buttons: "Next" (focus next field), "Previous", "Focus first". Use refs to control focus; handle boundaries (e.g. Next on last focuses first).  
  **Done when:** Next/Previous/First move focus correctly between inputs.

- [ ] **17. Context** – `17-Context.jsx`  
  **Task:** Create a theme context (e.g. `'light' | 'dark'`) with a provider that holds theme + setTheme. Consume the context in a component nested at least two levels deep. Toggle theme; apply it to the DOM (e.g. `data-theme` or class on a wrapper) so you can style accordingly.  
  **Done when:** Nested component shows current theme; toggle updates theme and styling.

- [ ] **18. Portals** – `18-Portals.jsx`  
  **Task:** Modal: button "Open modal" renders a modal (backdrop + content) via `createPortal(..., document.body)`. Clicking backdrop or "Close" closes the modal. Optional: close on Escape.  
  **Done when:** Modal opens and closes; it’s rendered outside the root (inspect DOM).

- [ ] **19. Suspense** – `19-Suspense.jsx`  
  **Task:** Use `React.lazy()` to load a component (e.g. `LazyBox`). When user clicks "Load", render it inside `<Suspense fallback={...}>`. Ensure the fallback shows while loading.  
  **Done when:** Fallback appears briefly; then the lazy component renders.

- [ ] **20. Error Boundaries** – `20-ErrorBoundaries.jsx`  
  **Task:** Implement an `ErrorBoundary` class: on error, show a fallback UI with "Something went wrong" and a "Try again" button. "Try again" resets the boundary so the child is rendered again (e.g. reset error state or remount with a new key). Wrap the provided `ThrowButton` so a click throws and the boundary catches it.  
  **Done when:** Throwing shows the fallback; "Try again" recovers and the child can be used again.

---

## How to use

1. Run `npm run dev`.
2. Select an exercise from the dropdown.
3. Open the matching file in `src/exercises/` and implement the task.
4. When "Done when" is satisfied, tick the checkbox in this file.
