// Default Server Component. No "use client" directive — this whole file runs
// on the server. The HTML it emits ships zero React JS for this subtree.

import { fetchStats } from "./lib/data";

export default async function HomePage() {
  const stats = await fetchStats();

  return (
    <main>
      <h1>Dashboard</h1>
      <p>
        Lesson 1 baseline. This page is a Server Component, fetched and
        rendered on the server with no client-side React for this subtree.
      </p>

      <h2>Stats</h2>
      <ul>
        {stats.map((s) => (
          <li key={s.id}>
            <strong>{s.label}:</strong> {s.value} {s.unit}
          </li>
        ))}
      </ul>

      <p style={{ color: "#666", fontSize: "0.9rem" }}>
        Open devtools network tab — no client JS bundle was fetched for the
        stats above. The HTML is the final UI.
      </p>
    </main>
  );
}
