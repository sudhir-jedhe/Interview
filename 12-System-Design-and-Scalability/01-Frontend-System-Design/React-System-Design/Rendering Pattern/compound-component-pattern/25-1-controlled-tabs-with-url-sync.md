# 1. Controlled Tabs with URL Sync

Enterprise apps often need to sync tab state with URLs.

Examples:

```txt
/profile?tab=posts
/settings?tab=account
/dashboard?tab=analytics
```

Benefits:

✅ Shareable links

✅ Deep linking

✅ Refresh-safe state

✅ SEO-friendly

✅ Consistent with sidebar or navigation

Used in:

- Notion pages
- LinkedIn profile tabs
- Slack settings
- Vercel dashboard
- AWS console

---

## Consumer API Goal

```jsx
<Tabs activeTab={activeTab} onChange={handleTabChange}>
  <Tabs.List>
    <Tabs.Tab tabKey="posts">Posts</Tabs.Tab>

    <Tabs.Tab tabKey="about">About</Tabs.Tab>
  </Tabs.List>

  <Tabs.Panels>
    <Tabs.Panel tabKey="posts">Posts Content</Tabs.Panel>

    <Tabs.Panel tabKey="about">About Content</Tabs.Panel>
  </Tabs.Panels>
</Tabs>
```

Controlled by URL state.

---

## Full Example with React Router

```jsx
import { useSearchParams } from "react-router-dom";

import Tabs from "./Tabs";

export default function ProfilePage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const activeTab = searchParams.get("tab") || "posts";

  function handleTabChange(tab) {
    setSearchParams({
      tab,
    });
  }

  return (
    <Tabs activeTab={activeTab} onChange={handleTabChange}>
      <Tabs.List>
        <Tabs.Tab tabKey="posts">Posts</Tabs.Tab>

        <Tabs.Tab tabKey="about">About</Tabs.Tab>

        <Tabs.Tab tabKey="friends">Friends</Tabs.Tab>
      </Tabs.List>

      <Tabs.Panels>
        <Tabs.Panel tabKey="posts">Posts Content</Tabs.Panel>

        <Tabs.Panel tabKey="about">About Content</Tabs.Panel>

        <Tabs.Panel tabKey="friends">Friends Content</Tabs.Panel>
      </Tabs.Panels>
    </Tabs>
  );
}
```

Now:

✅ URL updates when user clicks tabs.

✅ Refresh preserves the state.

✅ Deep links work.

✅ Sharing works.

Perfect for enterprise apps.

---

## Full Example with Next.js Router

```jsx
"use client";

import { useRouter, useSearchParams } from "next/navigation";

import Tabs from "./Tabs";

export default function ProfilePage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const activeTab = searchParams.get("tab") || "posts";

  function handleTabChange(tab) {
    router.push(`?tab=${tab}`, { scroll: false });
  }

  return (
    <Tabs activeTab={activeTab} onChange={handleTabChange}>
      ...
    </Tabs>
  );
}
```

Enterprise-grade patterns for Next.js App Router.

---

## Advanced: Sync With Router + LocalStorage

For persistent settings pages:

```jsx
useEffect(() => {
  localStorage.setItem("activeSettingsTab", activeTab);
}, [activeTab]);
```

Or restore from localStorage:

```jsx
useEffect(() => {
  const saved = localStorage.getItem("activeSettingsTab");

  if (saved) {
    setActiveTab(saved);
  }
}, []);
```

Real-world engineering used at:

- LinkedIn
- Airbnb
- Slack
- Notion
- Salesforce

---

## Benefits of URL-Synced Tabs

✅ Shareable

✅ Deep linkable

✅ Refresh-safe

✅ Reduces bugs from local state

✅ Great for SEO

✅ Consistent with routing

Used in enterprise dashboards worldwide.

---

