// 17. CONTEXT
// Theme context: provider holds theme + setTheme. Consume in a component 2+ levels deep. Toggle theme; apply to DOM (data-theme or class) for styling.
// Done when: Nested component shows theme; toggle updates theme and styles.

import { createContext, useContext, useState } from "react";

const ThemeContext = createContext(null);

// TODO: ThemeProvider with [theme, setTheme]; provide value={{ theme, setTheme }}
// TODO: A wrapper that reads context and sets data-theme on its root div so CSS can target [data-theme="dark"]
// TODO: Nested component (2+ levels) that shows current theme and a toggle button

export default function ContextExercise() {
  return (
    <div>
      <h2>Exercise 17: Context</h2>
      {/* Wrap in ThemeProvider; inside, a div with data-theme from context; inside that, your nested component */}
    </div>
  );
}
