// 10. STATE
// Todo list: input + Add; list with checkbox (toggle done) and Delete per item. State: array of { id, text, done }. Stable ids.
// Done when: Add, toggle, delete work; list updates correctly.

import { useState } from "react";

export default function StateExercise() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");

  const add = () => {
    // add { id, text: input.trim(), done: false }; clear input. Use stable id (crypto.randomUUID or Date.now())
  };

  const toggle = (id) => {
    // setTodos: flip done for item with id
  };

  const remove = (id) => {
    // setTodos: filter out item with id
  };

  return (
    <div>
      <h2>Exercise 10: State</h2>
      <div style={{ marginBottom: 8 }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && add()}
          placeholder="New todo"
        />
        <button onClick={add}>Add</button>
      </div>
      <ul>
        {/* map todos: checkbox (checked=todo.done, onChange=toggle), span (todo.text), Delete button (remove) */}
      </ul>
    </div>
  );
}
