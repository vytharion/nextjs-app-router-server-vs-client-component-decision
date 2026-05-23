"use client";

// Receives server-fetched data as props. No fetch from the browser, no
// loading flash, no client-side data layer. The server already did the work.

import { useState } from "react";
import type { Activity } from "../lib/data";

export function ActivityFeed({ items }: { items: Activity[] }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <section style={{ marginTop: "1.5rem" }}>
      <h2 style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
        Recent activity
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          style={{
            padding: "0.2rem 0.6rem",
            fontSize: "0.85rem",
            border: "1px solid #ccc",
            borderRadius: 4,
            background: "white",
            cursor: "pointer",
          }}
        >
          {expanded ? "collapse" : "expand"}
        </button>
      </h2>

      <ul style={{ marginTop: "0.5rem" }}>
        {items.slice(0, expanded ? items.length : 2).map((a) => (
          <li key={a.id}>
            <strong>{a.user}</strong> {a.action}{" "}
            <span style={{ color: "#888" }}>· {a.at}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
