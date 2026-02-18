import { useState } from "react";
import { EXERCISE_LIST } from "./exercises";
import "./App.css";

function App() {
  const [currentId, setCurrentId] = useState("01");
  const current = EXERCISE_LIST.find((e) => e.id === currentId);
  const CurrentComponent = current?.Component;

  return (
    <div className="app">
      <header className="app-header">
        <h1>React fundamentals – curriculum</h1>
        <p>
          Pick an exercise, open the file in <code>src/exercises/</code>, fill in
          the solution, then tick the box in <code>CURRICULUM.md</code>.
        </p>
        <label>
          <span>Exercise: </span>
          <select
            value={currentId}
            onChange={(e) => setCurrentId(e.target.value)}
            aria-label="Select exercise"
          >
            {EXERCISE_LIST.map(({ id, name }) => (
              <option key={id} value={id}>
                {name}
              </option>
            ))}
          </select>
        </label>
      </header>
      <main className="app-main">
        {CurrentComponent ? <CurrentComponent /> : <p>Select an exercise.</p>}
      </main>
    </div>
  );
}

export default App;
