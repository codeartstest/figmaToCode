/**
 * Nexus root application component.
 *
 * Theme wiring (T1.2), routing (Issue 2), and page composition are layered
 * in by subsequent tasks. This file is intentionally minimal at the scaffold
 * stage so that T1.1 acceptance (`tsc --noEmit`, `npm run lint`, `npm run dev`)
 * is verifiable before any design-system code is introduced.
 */
export default function App() {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: '"Inter", system-ui, sans-serif',
      }}
    >
      <main>
        <h1>Nexus</h1>
        <p>Scaffold ready — design-system foundation loading.</p>
      </main>
    </div>
  );
}