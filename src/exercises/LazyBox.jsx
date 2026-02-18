// Used by Exercise 19 (Suspense). Import with: lazy(() => import('./LazyBox'))
export default function LazyBox() {
  return <div style={{ padding: 16, background: "#2a2a2a", borderRadius: 8 }}>Lazy loaded!</div>;
}
