# Next.js App Router — server vs client component decision

Companion repository for the article
[Next.js App Router server vs client component decision](https://typescript.nicedx.com/nextjs-app-router-server-vs-client-component-decision/).

Each lesson lands as one commit. Walk the history with:

```bash
git log --oneline --reverse
git checkout <sha>   # follow along at any lesson
```

## What you build

A small dashboard app whose routes deliberately mix Server Components,
client-only leaves, streaming Suspense islands, and a Server Action triggered
from a `'use client'` form. The point is to see, in a single tree, where the
boundary lands and what each placement costs at `next build` time.

## Lessons

1. Server Component baseline — fetch on the server, ship zero JS.
2. Leaf-level `'use client'` — the smallest interactive island that does
   not poison its parent.
3. Pass server data down — feed props instead of re-fetching in the browser.
4. Streaming with `loading.tsx` + nested `<Suspense>`.
5. Boundary push — Server Action triggered from a `'use client'` form,
   then read the `next build` output to verify the boundary.

## Prereqs

- Bun >= 1.2 (or Node >= 20 + npm)
- Next.js 15 (App Router)

License: MIT.
