// 1. COMPONENTS
// Build PageLayout that composes Header, Main, and Footer. Each is its own component.
// Done when: Page shows distinct header, main, and footer.

// function Header() { ... }
// function Main() { ... }
// function Footer() { ... }

function PageLayout() {
  return <div>{/* Compose Header, Main, Footer here */}</div>;
}

export default function ComponentsExercise() {
  return (
    <div>
      <h2>Exercise 1: Components</h2>
      <PageLayout />
    </div>
  );
}
