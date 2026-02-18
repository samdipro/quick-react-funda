// 3. CURLY BRACES
// Render a mini invoice: each row = name, qty, price, line total (qty × price). Final row = grand total. All in JSX with {}.
// Done when: Line totals and grand total are correct.

const lineItems = [
  { name: "Widget", qty: 2, price: 10 },
  { name: "Gadget", qty: 1, price: 25 },
  { name: "Gizmo", qty: 3, price: 5 },
];

export default function CurlyBracesExercise() {
  return (
    <div>
      <h2>Exercise 3: Curly Braces</h2>
      <table>
        <thead>
          <tr>
            <th>Item</th>
            <th>Qty</th>
            <th>Price</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          {/* map lineItems: each row shows name, qty, price, qty * price */}
        </tbody>
        <tfoot>
          {/* one row: grand total (sum of all line totals) */}
        </tfoot>
      </table>
    </div>
  );
}
