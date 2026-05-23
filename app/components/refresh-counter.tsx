"use client";

// Smallest possible client island. The page that renders this stays a Server
// Component — only this file's compiled output is shipped to the browser.

import { useState } from "react";

export function RefreshCounter() {
  const [n, setN] = useState(0);

  return (
    <div
      style={{
        marginTop: "1rem",
        padding: "0.75rem 1rem",
        background: "#f6f6f6",
        borderRadius: 6,
      }}
    >
      <span style={{ marginRight: "0.75rem" }}>
        You have refreshed <strong>{n}</strong> time{n === 1 ? "" : "s"}.
      </span>
      <button
        type="button"
        onClick={() => setN((v) => v + 1)}
        style={{
          padding: "0.35rem 0.75rem",
          border: "1px solid #ccc",
          borderRadius: 4,
          background: "white",
          cursor: "pointer",
        }}
      >
        Refresh
      </button>
    </div>
  );
}
