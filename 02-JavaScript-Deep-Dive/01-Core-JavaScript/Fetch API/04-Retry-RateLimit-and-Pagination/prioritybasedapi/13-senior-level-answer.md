# Senior-Level Answer

> I categorise API calls by business priority. Critical APIs such as profile, permissions, and feature flags are fetched first because they unblock rendering. Medium-priority APIs like notifications are fetched after the shell is rendered, while low-priority APIs such as analytics and recommendations are loaded in the background. I typically combine request prioritisation with caching, request deduplication, concurrency control, and React Query to ensure fast initial render and efficient network utilisation.
