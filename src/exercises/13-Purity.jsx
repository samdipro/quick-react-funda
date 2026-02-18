// 13. PURITY
// BuggyList mutates the prop (sorts in place) or uses Date.now() in render. Fix it so same props → same output; no mutation; no side effects in render.
// Done when: Component is pure and deterministic.

// BUGGY: mutates props and/or uses Date.now() in render — fix it.
function BuggyList({ items }) {
  items.sort((a, b) => a.label.localeCompare(b.label)); // mutation!
  return (
    <ul>
      {items.map((item) => (
        <li key={item.id}>
          {item.label} (rendered at {Date.now()})
        </li>
      ))}
    </ul>
  );
}

// Fix: don't mutate items; use a copied sorted array. Don't use Date.now() in render (or remove it for determinism).
function FixedList({ items }) {
  return null; // TODO: pure implementation
}

export default function PurityExercise() {
  const items = [
    { id: 1, label: "Banana" },
    { id: 2, label: "Apple" },
    { id: 3, label: "Cherry" },
  ];

  return (
    <div>
      <h2>Exercise 13: Purity</h2>
      <FixedList items={items} />
    </div>
  );
}
