// Server Component shell. The interactive widget below is a leaf client
// island — only its file is hydrated in the browser.

import { fetchStats } from "./lib/data";
import { RefreshCounter } from "./components/refresh-counter";

export default async function HomePage() {
  const stats = await fetchStats();

  return (
    <main>
      <h1>Dashboard</h1>
      <p>
        Lesson 2. The shell, the heading, and the stats are still Server
        Component output. The counter below is a leaf <code>{`'use client'`}</code>
        island.
      </p>

      <h2>Stats</h2>
      <ul>
        {stats.map((s) => (
          <li key={s.id}>
            <strong>{s.label}:</strong> {s.value} {s.unit}
          </li>
        ))}
      </ul>

      <RefreshCounter />

      <p style={{ color: "#666", fontSize: "0.9rem" }}>
        The stats list ships no JS. Only <code>refresh-counter.tsx</code> and
        its React runtime are sent to the browser.
      </p>
    </main>
  );
}
