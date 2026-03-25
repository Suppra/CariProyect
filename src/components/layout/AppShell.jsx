export default function AppShell({ children }) {
  return (
    <main className="relative min-h-screen min-h-[100svh] overflow-x-hidden bg-romantic-bg text-romantic-text">
      <div className="atmosphere absolute inset-0" aria-hidden="true" />
      <div className="starfield absolute inset-0" aria-hidden="true" />
      <div className="vignette absolute inset-0" aria-hidden="true" />
      {children}
    </main>
  );
}
