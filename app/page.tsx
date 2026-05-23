// Server Component shell. It fetches both data sources on the server and
// passes them down — the client leaves receive props, not endpoint URLs.

import { fetchStats, fetchRecentActivity } from "./lib/data";
import { RefreshCounter } from "./components/refresh-counter";
import { ActivityFeed } from "./components/activity-feed";

export default async function HomePage() {
  const [stats, activity] = await Promise.all([
    fetchStats(),
    fetchRecentActivity(),
  ]);

  return (
    <main>
      <h1>Dashboard</h1>
      <p>
        Lesson 3. Server fetches once, then hands serialized data to the
        client leaf via props — no double round-trip, no browser-side fetch.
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

      <ActivityFeed items={activity} />
    </main>
  );
}
