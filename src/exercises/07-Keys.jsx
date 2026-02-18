// 7. KEYS
// Reorderable list: items have id and label. State = array. Render with key={item.id}. Add Move up / Move down (or Sort A–Z). Stable keys, no warnings.
// Done when: Reordering works; no key warnings; focus/state preserved.

import { useState } from "react";

const initialItems = [
  { id: "a", label: "First" },
  { id: "b", label: "Second" },
  { id: "c", label: "Third" },
];

export default function KeysExercise() {
  const [items, setItems] = useState(initialItems);

  // Implement moveUp(index), moveDown(index), or sort — update items with new order
  // Render: <ul>{items.map((item, i) => <li key={item.id}>... move up/down buttons </li>)}</ul>

  return (
    <div>
      <h2>Exercise 7: Keys</h2>
      <ul>
        {items.map((item, index) => (
          <li key={item.id}>
            {item.label}
            {/* Buttons to move up/down (or sort); use key={item.id} */}
          </li>
        ))}
      </ul>
    </div>
  );
}
