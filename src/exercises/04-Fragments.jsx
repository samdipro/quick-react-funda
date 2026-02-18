// 4. FRAGMENTS
// DefinitionList receives items: [{ term, definition }]. Renders <dl> with <dt>/<dd> pairs. Use fragment so <dl> has only <dt>/<dd> as direct children.
// Done when: Valid <dl> structure with no extra wrappers.

const items = [
  { term: "React", definition: "A JavaScript library for building UIs." },
  { term: "JSX", definition: "Syntax extension for JavaScript." },
];

// function DefinitionList({ items }) {
//   return (
//     <dl>
//       {items.map(...)  // each pair: <dt>term</dt><dd>definition</dd> — use fragment if needed }
//     </dl>
//   );
// }

export default function FragmentsExercise() {
  return (
    <div>
      <h2>Exercise 4: Fragments</h2>
      {/* <DefinitionList items={items} /> */}
    </div>
  );
}
