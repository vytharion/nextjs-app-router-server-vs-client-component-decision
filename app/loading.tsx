// Segment-level fallback. Shown during the initial navigation while the
// route's slowest server work is still resolving.

export default function Loading() {
  return (
    <main>
      <h1>Dashboard</h1>
      <p style={{ color: "#888" }}>Loading dashboard…</p>
    </main>
  );
}
