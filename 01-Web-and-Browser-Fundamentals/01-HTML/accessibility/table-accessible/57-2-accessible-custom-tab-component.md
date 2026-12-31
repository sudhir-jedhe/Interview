# 2. Accessible Custom Tab Component

### ARIA Roles

```text
role="tablist"
role="tab"
role="tabpanel"
```

```jsx
import { useState } from "react";

export default function Tabs() {
  const [activeTab, setActiveTab] =
    useState(0);

  const tabs = [
    "Profile",
    "Settings",
    "Security"
  ];

  return (
    <>
      <div role="tablist">
        {tabs.map((tab, index) => (
          <button
            key={tab}
            role="tab"
            aria-selected={
              activeTab === index
            }
            aria-controls={`panel-${index}`}
            id={`tab-${index}`}
            onClick={() =>
              setActiveTab(index)
            }
          >
            {tab}
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id={`panel-${activeTab}`}
        aria-labelledby={`tab-${activeTab}`}
      >
        Content for{" "}
        {tabs[activeTab]}
      </div>
    </>
  );
}
```

***

