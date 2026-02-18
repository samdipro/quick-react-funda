# React fundamentals – curriculum

A single Vite + React project to **re-learn React** by doing. Twenty exercises cover components, JSX, props, state, hooks, effects, context, portals, Suspense, and error boundaries. Complete each task in `src/exercises/` and track progress in `CURRICULUM.md`.

## Quick start

```bash
git clone <your-repo-url>
cd react-funda
npm install
npm run dev
```

Open the app, pick an exercise from the dropdown, and implement the solution in the corresponding file under `src/exercises/`.

## Project structure

| Path | Purpose |
|------|--------|
| `CURRICULUM.md` | Full task list with “Done when” criteria; tick boxes as you finish |
| `src/App.jsx` | Exercise picker and layout; no need to edit |
| `src/exercises/` | One file per topic (`01-Components.jsx` … `20-ErrorBoundaries.jsx`) |
| `src/exercises/index.js` | Registers exercises for the app; no need to edit |

## Curriculum (20 topics)

1. **Components** – Compose a layout from `Header`, `Main`, `Footer`
2. **JSX** – Build a `UserCard` from a user object
3. **Curly Braces** – Mini invoice with line totals and grand total in JSX
4. **Fragments** – `DefinitionList` with valid `<dl>` / `<dt>` / `<dd>` structure
5. **Props** – Reusable `ResourceCard` with optional action callback
6. **Children** – `Panel` with `title` and `children`
7. **Keys** – Reorderable list with stable keys
8. **Rendering** – Data view with idle / loading / error / empty / success
9. **Event Handling** – Form with Save and Reset (prevent default, state)
10. **State** – Todo list (add, toggle, delete)
11. **Controlled Components** – Contact form with live preview and disabled submit
12. **Hooks** – Custom `useCounter` and two independent counters
13. **Purity** – Fix an impure component (no mutation, deterministic render)
14. **Strict Mode** – Observe effect double-invocation in dev
15. **Effects** – Fetch with loading/error and `AbortController` cleanup
16. **Refs** – Form focus: Next / Previous / Focus first
17. **Context** – Theme provider and consumer with `data-theme`
18. **Portals** – Modal with backdrop and Escape to close
19. **Suspense** – Lazy-loaded component with fallback
20. **Error Boundaries** – Error UI and “Try again” to recover

Details and “Done when” criteria are in **[CURRICULUM.md](./CURRICULUM.md)**.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

## Tech stack

- [Vite](https://vite.dev/) + [React](https://react.dev/) 19

No router, state library, or UI framework—just React and the curriculum.

## License

MIT (or your choice). Use and adapt as you like.
