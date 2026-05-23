"use client";

// Client form. We need `useState` for the pending flag and to clear the
// input after submit. The action prop accepts a Server Action directly —
// Next.js wires the transport.

import { useState, useTransition, useRef } from "react";
import { addNote } from "../actions/notes";

export function NoteForm() {
  const [isPending, startTransition] = useTransition();
  const [feedback, setFeedback] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  return (
    <section style={{ marginTop: "1.5rem" }}>
      <h2>Quick note</h2>
      <form
        ref={formRef}
        action={(formData) => {
          startTransition(async () => {
            const result = await addNote(formData);
            if (result.ok) {
              setFeedback(`Saved. ${result.count} note(s) on server.`);
              formRef.current?.reset();
            } else {
              setFeedback("Please type something first.");
            }
          });
        }}
        style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}
      >
        <input
          name="note"
          type="text"
          placeholder="What did you ship?"
          style={{
            padding: "0.4rem 0.6rem",
            border: "1px solid #ccc",
            borderRadius: 4,
            flex: 1,
          }}
        />
        <button
          type="submit"
          disabled={isPending}
          style={{
            padding: "0.4rem 0.9rem",
            border: "1px solid #ccc",
            borderRadius: 4,
            background: isPending ? "#eee" : "white",
            cursor: isPending ? "wait" : "pointer",
          }}
        >
          {isPending ? "saving…" : "save"}
        </button>
      </form>
      {feedback && (
        <p style={{ marginTop: "0.5rem", color: "#666", fontSize: "0.9rem" }}>
          {feedback}
        </p>
      )}
    </section>
  );
}
