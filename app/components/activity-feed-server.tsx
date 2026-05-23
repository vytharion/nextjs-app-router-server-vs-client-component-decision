// Server component wrapper that owns the slow fetch. When the parent
// renders <Suspense fallback={...}>, this whole subtree streams in once
// fetchRecentActivity() resolves.

import { fetchRecentActivity } from "../lib/data";
import { ActivityFeed } from "./activity-feed";

export async function ActivityFeedServer() {
  const items = await fetchRecentActivity();
  return <ActivityFeed items={items} />;
}
