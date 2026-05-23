"use server";

// Server Action. The `"use server"` directive marks every export as a
// remotely-invocable function. Next.js generates the secure transport;
// no hand-coded API endpoint, no JSON parsing, no client-side fetch.

import "server-only";

const notes: { id: string; text: string; at: string }[] = [];

export async function addNote(formData: FormData) {
  const text = String(formData.get("note") ?? "").trim();
  if (!text) {
    return { ok: false, error: "empty" } as const;
  }

  // Pretend to persist. Latency to make the pending state visible.
  await new Promise((r) => setTimeout(r, 200));

  notes.unshift({
    id: crypto.randomUUID(),
    text,
    at: new Date().toISOString(),
  });

  return { ok: true, count: notes.length } as const;
}
