// Data layer — runs ONLY on the server. No "use client" anywhere in this
// file means importing it from a client component will fail the build.

import "server-only";

export type Stat = {
  id: string;
  label: string;
  value: number;
  unit: string;
};

export type Activity = {
  id: string;
  user: string;
  action: string;
  at: string;
};

// Pretend this hits a DB or upstream API. Latency is simulated so the
// streaming lesson has something concrete to demonstrate.
async function sleep(ms: number): Promise<void> {
  await new Promise((r) => setTimeout(r, ms));
}

export async function fetchStats(): Promise<Stat[]> {
  await sleep(40);
  return [
    { id: "rps", label: "Requests / sec", value: 4321, unit: "rps" },
    { id: "p99", label: "p99 latency", value: 87, unit: "ms" },
    { id: "err", label: "5xx rate", value: 0.18, unit: "%" },
  ];
}

export async function fetchRecentActivity(): Promise<Activity[]> {
  // Heavier query — used for the streaming lesson.
  await sleep(600);
  return [
    { id: "a1", user: "ada", action: "deployed `v1.4.0`", at: "2 min ago" },
    { id: "a2", user: "linus", action: "merged PR #213", at: "7 min ago" },
    { id: "a3", user: "grace", action: "opened incident #44", at: "12 min ago" },
  ];
}
