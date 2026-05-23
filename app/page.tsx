// Server Component shell. Fast data renders immediately; the slow activity
// query streams; the note form submits via a Server Action — no fetch().

import { Suspense } from "react";
import { fetchStats } from "./lib/data";
import { RefreshCounter } from "./components/refresh-counter";
import { ActivityFeedServer } from "./components/activity-feed-server";
import { NoteForm } from "./components/note-form";

export default async function HomePage() {
  const stats = await fetchStats();

  return (
    <main>
      <h1>Dashboard</h1>
      <p>
        Lesson 5. Stats render right away. The slow activity feed streams.
        The note form posts through a Server Action — no fetch, no API route.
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

      <NoteForm />
    </main>
  );
}
