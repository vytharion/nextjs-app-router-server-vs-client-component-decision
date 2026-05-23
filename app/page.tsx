// Server Component shell. Fast data renders immediately; the slow activity
// query streams in later through <Suspense>.

import { Suspense } from "react";
import { fetchStats } from "./lib/data";
import { RefreshCounter } from "./components/refresh-counter";
import { ActivityFeedServer } from "./components/activity-feed-server";

export default async function HomePage() {
  const stats = await fetchStats();

  return (
    <main>
      <h1>Dashboard</h1>
      <p>
        Lesson 4. Stats render right away. The slower activity feed is wrapped
        in <code>&lt;Suspense&gt;</code> and streams to the browser later —
        without holding the rest of the page hostage.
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

      <Suspense fallback={<p style={{ color: "#888" }}>Loading activity…</p>}>
        <ActivityFeedServer />
      </Suspense>
    </main>
  );
}
