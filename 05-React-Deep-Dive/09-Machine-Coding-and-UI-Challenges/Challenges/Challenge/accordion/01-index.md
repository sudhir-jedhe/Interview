```js
// Get all accordion items
const accordionItems = document.querySelectorAll('.accordion-item');
// Get the checkbox element by its ID
const multipleOpenCheckbox = document.getElementById('multiple-open-checkbox');
let multipleOpenAllowed = false;

const closeAccordion = (accordionPanel, accordionArrow) => {
  accordionPanel.classList.remove('open');
  accordionArrow.classList.remove('open');
  accordionPanel.style.maxHeight = null;
};

const openAccordion = (accordionPanel, accordionArrow) => {
  accordionPanel.style.maxHeight = accordionPanel.scrollHeight + 'px';
  accordionPanel.classList.add('open');
  accordionArrow.classList.add('open');
};

const closeAllAccordions = () => {
  accordionItems.forEach((item) => {
    const accordionPanel = item.querySelector('.accordion-panel');
    const accordionArrow = item.querySelector('.accordion-arrow');
    closeAccordion(accordionPanel, accordionArrow);
  });
};

// Add an event listener to listen for changes (checks/unchecks)
multipleOpenCheckbox.addEventListener('change', function () {
  if (multipleOpenCheckbox.checked) {
    // Checkbox is checked
    multipleOpenAllowed = true;
  } else {
    // Checkbox is unchecked
    multipleOpenAllowed = false;
    closeAllAccordions();
  }
});

// Attach click event listener to each accordion header
accordionItems.forEach((item) => {
  const accordionHeader = item.querySelector('.accordion-header');
  const accordionPanel = item.querySelector('.accordion-panel');
  const accordionArrow = item.querySelector('.accordion-arrow');

  // Toggle the open class on click
  accordionHeader.addEventListener('click', () => {
    const isOpen = accordionPanel.classList.contains('open');

    // Close all other accordion items
    if (!multipleOpenAllowed) {
      closeAllAccordions();
    }

    if (!isOpen) {
      openAccordion(accordionPanel, accordionArrow);
    } else {
      closeAccordion(accordionPanel, accordionArrow);
    }
  });
});



```

***************************

You have shared a vanilla JavaScript accordion implementation. Let's convert it into a **reusable React component using hooks**, while preserving the existing behavior.

## **1. Understand the existing functionality**

Your JavaScript supports:

1. Clicking an accordion header opens or closes its panel.
2. By default, only one accordion can be open.
3. Enabling the checkbox allows multiple accordions to remain open.
4. Disabling the checkbox closes all open accordions.
5. The arrow rotates when the accordion opens.

## **2. React implementation**

I would use `useState` instead of directly manipulating DOM classes.

```javascript

import React, { useState } from "react";
import "./Accordion.css";

const accordionData = [
  {
    id: 1,
    title: "What is React?",
    content: "React is a JavaScript library for building user interfaces."
  },
  {
    id: 2,
    title: "What are React Hooks?",
    content: "Hooks allow function components to use React features."
  },
  {
    id: 3,
    title: "What is useEffect?",
    content: "useEffect handles side effects in React components."
  }
];

function Accordion() {
  const [openItems, setOpenItems] = useState([]);
  const [multipleOpenAllowed, setMultipleOpenAllowed] =
    useState(false);

  const toggleAccordion = (id) => {
    setOpenItems((previousItems) => {
      const isOpen = previousItems.includes(id);

      if (isOpen) {
        return previousItems.filter((item) => item !== id);
      }

      if (multipleOpenAllowed) {
        return [...previousItems, id];
      }

      return [id];
    });
  };

  const handleMultipleOpenChange = (checked) => {
    setMultipleOpenAllowed(checked);

    if (!checked) {
      setOpenItems([]);
    }
  };

  return (
    <div className="accordion-container">
      <label>
        <input
          type="checkbox"
          checked={multipleOpenAllowed}
          onChange={(event) =>
            handleMultipleOpenChange(event.target.checked)
          }
        />
        Allow multiple accordions
      </label>

      {accordionData.map((item) => {
        const isOpen = openItems.includes(item.id);

        return (
          <div className="accordion-item" key={item.id}>
            <button
              className="accordion-header"
              onClick={() => toggleAccordion(item.id)}
              aria-expanded={isOpen}
              aria-controls={`panel-${item.id}`}
              id={`header-${item.id}`}
            >
              {item.title}

              <span
                className={`accordion-arrow ${
                  isOpen ? "open" : ""
                }`}
              >
                ▼
              </span>
            </button>

            <div
              id={`panel-${item.id}`}
              className={`accordion-panel ${
                isOpen ? "open" : ""
              }`}
              role="region"
              aria-labelledby={`header-${item.id}`}
              hidden={!isOpen}
            >
              {item.content}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default Accordion;

```

## **3. CSS**

```css

.accordion-container {
  max-width: 600px;
  margin: 20px auto;
}

.accordion-item {
  border: 1px solid #ddd;
  margin-bottom: 8px;
  border-radius: 5px;
}

.accordion-header {
  width: 100%;
  padding: 16px;
  display: flex;
  justify-content: space-between;
  cursor: pointer;
  background: #f5f5f5;
  border: none;
  text-align: left;
}

.accordion-arrow {
  transition: transform 0.3s ease;
}

.accordion-arrow.open {
  transform: rotate(180deg);
}

.accordion-panel {
  padding: 16px;
}

.accordion-panel[hidden] {
  display: none;
}

```

## **4. How React manages the state**

Consider this example:

```javascript
const [openItems, setOpenItems] = useState([]);
```

| User action                        | State    |
| ---------------------------------- | -------- |
| Initial render                     | `[]`     |
| Open item 1                        | `[1]`    |
| Open item 2 (single mode)          | `[2]`    |
| Enable multiple mode, open 1 and 2 | `[1, 2]` |
| Disable multiple mode              | `[]`     |

**Why use an array?**

Because multiple accordion items can be open simultaneously.

When multiple-open mode is disabled, we simply maintain one item ID in the array.

## **5. Senior React interview questions**

1. Why is `useState` better than directly modifying DOM classes in React?
2. Why are functional state updates useful when updating `openItems`?
3. Why should we use stable IDs instead of array indexes as React keys?
4. How would you implement an accordion where multiple items can open independently?
5. How would you implement smooth animation without directly manipulating `style.maxHeight`?
6. How would you optimize an accordion containing 1,000 items?
7. How would you make the accordion accessible using keyboard navigation and ARIA attributes?
8. How would you extract the accordion logic into a reusable custom hook?

# **Senior React Interview: Accordion – 8 Questions with Answers**

These questions cover React fundamentals, state management, performance optimization, accessibility, animation, and reusable hooks.

## **1. Why is **`useState`** better than directly modifying DOM classes in React?**

<details><summary>Show Answer</summary>


React follows a declarative programming approach.

Instead of manually modifying DOM elements, we update React state, and React updates the UI based on that state.

**Direct DOM manipulation:**

```javascript
element.classList.add("open");
```

**React approach:**

```javascript
const [isOpen, setIsOpen] = useState(false);

return (
  <div className={isOpen ? "open" : ""}>
    Accordion content
  </div>
);
```

**Why is React state better?**

- React controls UI rendering.
- State changes trigger appropriate re-renders.
- UI remains predictable.
- Easier debugging and testing.
- Avoids inconsistencies between the DOM and React's virtual representation.

**Senior-level point:** Direct DOM manipulation is not always wrong. Use refs for legitimate imperative operations, such as focusing an input, measuring an element, or integrating a third-party library.


</details>

## **2. Why are functional state updates useful when updating **`openItems`**?**

<details><summary>Show Answer</summary>


React state updates can be batched, and event handlers may hold values from an earlier render.

Functional updates ensure that the next state is calculated from the latest queued state.

**Problematic approach:**

```javascript
setOpenItems([...openItems, id]);
```

**Recommended approach:**

```javascript
setOpenItems((previousItems) => [
  ...previousItems,
  id
]);
```

For an accordion toggle:

```javascript
const toggleAccordion = (id) => {
  setOpenItems((previousItems) => {
    if (previousItems.includes(id)) {
      return previousItems.filter(
        (item) => item !== id
      );
    }

    return [...previousItems, id];
  });
};
```

**Interview point:** Functional updates are especially useful when the next state depends on the previous state.


</details>

## **3. Why should we use stable IDs instead of array indexes as React keys?**

<details><summary>Show Answer</summary>


React uses keys to identify elements between renders.

Consider:

```javascript
{items.map((item, index) => (
  <AccordionItem key={index} item={item} />
))}
```

Suppose the list is:

```plaintext
Index 0 → Account A
Index 1 → Account B
Index 2 → Account C
```

Now Account A is deleted.

The indexes change:

```plaintext
Index 0 → Account B
Index 1 → Account C
```

React may reuse component instances incorrectly, potentially associating local component state with the wrong item.

**Better approach:**

```javascript
{items.map((item) => (
  <AccordionItem
    key={item.id}
    item={item}
  />
))}
```

Benefits:

- Correct component identity.
- Prevents incorrect state reuse.
- Handles sorting and filtering safely.
- Improves reconciliation accuracy.

**Senior-level point:** A key should be stable and unique among siblings. It should not be randomly generated during rendering.


</details>

## **4. How would you implement an accordion where multiple items can open independently?**

<details><summary>Show Answer</summary>


I would maintain an array or Set of open item IDs.

For example:

```javascript
import { useState } from "react";

function Accordion({ items }) {
  const [openItems, setOpenItems] = useState(
    () => new Set()
  );

  const toggleAccordion = (id) => {
    setOpenItems((previous) => {
      const next = new Set(previous);

      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }

      return next;
    });
  };

  return (
    <div>
      {items.map((item) => {
        const isOpen = openItems.has(item.id);

        return (
          <div key={item.id}>
            <button
              onClick={() => toggleAccordion(item.id)}
              aria-expanded={isOpen}
            >
              {item.title}
            </button>

            {isOpen && (
              <div>{item.content}</div>
            )}
          </div>
        );
      })}
    </div>
  );
}
```

Why use Set?

- Fast membership checks.
- Naturally prevents duplicate IDs.
- Convenient for independent open/close operations.

Important: Never mutate the existing Set directly. Create a new Set so React receives a new state reference.


</details>

## **5. How would you implement smooth animation without directly manipulating **`style.maxHeight`**?**

<details><summary>Show Answer</summary>


I would use CSS transitions with a React-controlled state.

For example:

```javascript
function AccordionItem({ title, children }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <button
        onClick={() => setIsOpen((value) => !value)}
        aria-expanded={isOpen}
      >
        {title}
      </button>

      <div
        className={`panel ${isOpen ? "expanded" : ""}`}
      >
        <div className="panel-content">
          {children}
        </div>
      </div>
    </div>
  );
}
```

CSS:

```css
.panel {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 300ms ease;
}

.panel.expanded {
  grid-template-rows: 1fr;
}

.panel-content {
  overflow: hidden;
}
```

This approach animates between zero and the content's natural height without calculating `scrollHeight` manually.

For accessibility, consider reduced-motion preferences:

```css
@media (prefers-reduced-motion: reduce) {
  .panel {
    transition: none;
  }
}
```

**Senior-level point:** CSS Grid is useful for this pattern, but browser testing is important. For complex dynamic content, a measured-height animation or animation library may be more suitable.


</details>

## **6. How would you optimize an accordion containing 1,000 items?**

<details><summary>Show Answer</summary>


I would avoid rendering and mounting all 1,000 panels unnecessarily.

My optimization strategy:

| Technique        | Benefit                                          |
| ---------------- | ------------------------------------------------ |
| React.memo       | Avoid unnecessary child renders                  |
| Stable callbacks | Avoid changing callback references unnecessarily |
| Virtualization   | Render only visible list items                   |
| Lazy rendering   | Mount panel content only when opened             |
| API caching      | Avoid repeated network requests                  |
| Pagination       | Reduce initial data volume                       |
| CSS transitions  | Avoid unnecessary JavaScript animation work      |

Example:

```javascript
const AccordionItem = React.memo(
  function AccordionItem({
    item,
    isOpen,
    onToggle
  }) {
    return (
      <div>
        <button
          onClick={() => onToggle(item.id)}
        >
          {item.title}
        </button>

        {isOpen && (
          <div>{item.content}</div>
        )}
      </div>
    );
  }
);
```

For 1,000 items, I would consider `react-window` or another virtualization library.

**Important:** Virtualization is useful when the list is large enough to create rendering or scrolling problems. It adds complexity, particularly when expanded panels have variable heights.


</details>

## **7. How would you make the accordion accessible using keyboard navigation and ARIA attributes?**

<details><summary>Show Answer</summary>


I would follow the WAI-ARIA accordion pattern.

Each accordion header should be a real button.

Example:

```javascript
function AccordionItem({ item, isOpen, onToggle }) {
  const buttonId = `accordion-button-${item.id}`;
  const panelId = `accordion-panel-${item.id}`;

  return (
    <div>
      <h3>
        <button
          id={buttonId}
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={onToggle}
        >
          {item.title}
        </button>
      </h3>

      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        hidden={!isOpen}
      >
        {item.content}
      </div>
    </div>
  );
}
```

Accessibility requirements:

- Enter and Space should toggle the focused button.
- Tab should move through accordion headers normally.
- `aria-expanded` communicates the current state.
- `aria-controls` associates the button with its panel.
- Use appropriate heading levels.
- Keep focus behavior predictable.
- Avoid adding `role="region"` to hundreds of panels unnecessarily, as this can create excessive landmarks.

Native buttons already provide Enter and Space keyboard activation. Arrow-key navigation is optional in the common accordion pattern, but can be implemented if required by the product's interaction design.

Reference: WAI-ARIA Authoring Practices Guide – Accordion Pattern.


</details>

## **8. How would you extract the accordion logic into a reusable custom hook?**

<details><summary>Show Answer</summary>


I would separate state management from UI rendering.

The custom hook manages:

- Open item IDs.
- Toggle operations.
- Open all.
- Close all.
- Individual open/close operations.

**Custom hook:**

```javascript

import { useCallback, useState } from "react";

function useAccordion(initialOpenItems = []) {
  const [openItems, setOpenItems] = useState(
    () => new Set(initialOpenItems)
  );

  const toggle = useCallback((id) => {
    setOpenItems((previous) => {
      const next = new Set(previous);

      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }

      return next;
    });
  }, []);

  const open = useCallback((id) => {
    setOpenItems((previous) => {
      const next = new Set(previous);
      next.add(id);
      return next;
    });
  }, []);

  const close = useCallback((id) => {
    setOpenItems((previous) => {
      const next = new Set(previous);
      next.delete(id);
      return next;
    });
  }, []);

  const closeAll = useCallback(() => {
    setOpenItems(new Set());
  }, []);

  const isOpen = useCallback(
    (id) => openItems.has(id),
    [openItems]
  );

  return {
    openItems,
    isOpen,
    toggle,
    open,
    close,
    closeAll
  };
}

export default useAccordion;

```

**Using the hook:**

```javascript

function Accordion({ items }) {
  const {
    isOpen,
    toggle,
    closeAll
  } = useAccordion();

  return (
    <div>
      <button onClick={closeAll}>
        Close all
      </button>

      {items.map((item) => (
        <div key={item.id}>
          <button onClick={() => toggle(item.id)}>
            {item.title}
          </button>

          {isOpen(item.id) && (
            <div>{item.content}</div>
          )}
        </div>
      ))}
    </div>
  );
}

```

The hook is reusable because it contains state-management logic without depending on a particular accordion UI.


</details>

# **Senior interview revision: Key concepts**

| Question | Main concept                            |
| -------- | --------------------------------------- |
| 1        | Declarative UI and React state          |
| 2        | Functional state updates                |
| 3        | Reconciliation and stable keys          |
| 4        | Set-based state management              |
| 5        | CSS animation                           |
| 6        | Virtualization and memoization          |
| 7        | WAI-ARIA accessibility                  |
| 8        | Custom hooks and separation of concerns |

## **Next practical coding challenge**

**Build a production-style banking accordion.**

Requirements:

1. Display 1,000 customer accounts.
2. Each account can expand independently.
3. Load transaction history only when expanded.
4. Cache previously loaded transactions.
5. Support multiple expanded accounts.
6. Cancel an API request when an account is removed.
7. Prevent stale API responses from updating the wrong account.
8. Implement virtualization.
9. Support keyboard navigation.
10. Add a global Expand All / Collapse All feature.

**Interview question:** How would you design the component architecture and API caching strategy to satisfy all ten requirements without causing unnecessary React re-renders?

## **Next senior-level challenge**

**Scenario: Dynamic accordion with asynchronous API data**

Imagine a banking application has an accordion containing:

- Account Details
- Transaction History
- Loan Details
- Investment Details

Requirements:

1. Each accordion panel loads data from a separate REST API.
2. Data should load only when the panel is first opened.
3. Reopening a panel should reuse cached data.
4. Multiple panels can be open.
5. If a panel is closed while its API request is running, handle the in-flight request correctly.
6. If the user rapidly opens and closes a panel, prevent stale responses from updating the UI.

**How would you design this using React hooks, AbortController, and API caching?**

# **Production-style React banking accordion**

For this scenario, I would use **React + TanStack Query + AbortController + TanStack Virtual**.

The important architectural decision is to separate three responsibilities:

1. **UI state:** Which accounts and panels are expanded?
2. **Server state:** Which API responses are loading, cached, stale, or failed?
3. **Rendering performance:** Which account rows should actually be mounted in the DOM?

I would not manage all API responses inside one large `useState` object. That creates unnecessary re-renders and makes request cancellation, caching, and stale-response handling harder.

## **1. Proposed architecture**

**Banking Application**

Account list and global controls

**VirtualizedAccountList**

1,000 accounts · Only visible rows mounted

**AccountRow**

Expansion state

**AccountPanels**

Lazy API queries

**TanStack Query Cache**

Deduplication · Cache · Retry · Cancellation · Stale data

Account API

Transactions API

Loan API

Investment API

### **Suggested folder structure**

```plaintext
src/
├── api/
│   └── accountApi.js
├── hooks/
│   └── useAccountPanels.js
├── components/
│   ├── AccountAccordion.jsx
│   ├── AccountRow.jsx
│   ├── AccountPanel.jsx
│   └── VirtualizedAccountList.jsx
├── queries/
│   └── accountQueries.js
└── App.jsx
```

## **2. API layer with AbortController support**

Use the `signal` supplied by TanStack Query.

```javascript
// api/accountApi.js

export async function fetchAccountPanel({
  accountId,
  panel,
  signal
}) {
  const endpoints = {
    details: `/api/accounts/${accountId}`,
    transactions: `/api/accounts/${accountId}/transactions`,
    loans: `/api/accounts/${accountId}/loans`,
    investments: `/api/accounts/${accountId}/investments`
  };

  const response = await fetch(endpoints[panel], {
    method: "GET",
    credentials: "include",
    signal
  });

  if (!response.ok) {
    throw new Error(`Failed to load ${panel}`);
  }

  return response.json();
}
```

**Why pass **`signal`**?**

When the query is cancelled, `AbortController` can abort the browser's fetch operation.

Important: Aborting the browser request does not guarantee that the backend stopped processing it. This is especially important for banking operations. These panel APIs should be read-only.

## **3. Centralized query keys and caching**

```javascript
// queries/accountQueries.js

export const accountKeys = {
  all: ["accounts"],

  panel: (tenantId, customerId, accountId, panel) => [
    "accounts",
    tenantId,
    customerId,
    accountId,
    panel
  ]
};
```

The cache key includes tenant, customer, account, and panel.

This prevents data belonging to one account or customer from accidentally being reused for another.

## **4. Reusable custom hook for lazy API loading**

This hook supports all four panels.

```javascript

import { useQuery } from "@tanstack/react-query";
import { fetchAccountPanel } from "../api/accountApi";
import { accountKeys } from "../queries/accountQueries";

export function useAccountPanel({
  tenantId,
  customerId,
  accountId,
  panel,
  enabled
}) {
  return useQuery({
    queryKey: accountKeys.panel(
      tenantId,
      customerId,
      accountId,
      panel
    ),

    queryFn: ({ signal }) =>
      fetchAccountPanel({
        accountId,
        panel,
        signal
      }),

    enabled,

    // Reuse successful data for 2 minutes.
    staleTime: 2 * 60 * 1000,

    // Keep inactive cache entries for 10 minutes.
    gcTime: 10 * 60 * 1000,

    retry: 1
  });
}

```

What happens?

| User action                     | Query behavior                    |
| ------------------------------- | --------------------------------- |
| First open                      | API request                       |
| Close panel                     | Query observer becomes inactive   |
| Reopen within stale time        | Reuse cached data                 |
| Reopen after stale time         | Refetch according to query policy |
| Two components request same key | Request deduplication             |
| Account removed                 | Cancel and remove its cache       |

`staleTime` and `gcTime` solve different problems: freshness and inactive-cache retention.

## **5. Render the four panels independently**

Each panel gets its own query. Opening Transaction History does not trigger the Loan or Investment APIs.

```javascript
// components/AccountPanel.jsx

import { useAccountPanel } from "../hooks/useAccountPanels";

const panelConfig = [
  { id: "details", title: "Account Details" },
  { id: "transactions", title: "Transaction History" },
  { id: "loans", title: "Loan Details" },
  { id: "investments", title: "Investment Details" }
];

function AccountPanel({
  tenantId,
  customerId,
  accountId,
  panel
}) {
  const query = useAccountPanel({
    tenantId,
    customerId,
    accountId,
    panel: panel.id,
    enabled: true
  });

  if (query.isPending) {
    return <p>Loading {panel.title}...</p>;
  }

  if (query.isError) {
    return (
      <div>
        <p>Unable to load {panel.title}.</p>
        <button onClick={() => query.refetch()}>
          Retry
        </button>
      </div>
    );
  }

  return (
    <section>
      <pre>{JSON.stringify(query.data, null, 2)}</pre>
    </section>
  );
}

export function AccountPanels({
  tenantId,
  customerId,
  accountId
}) {
  return (
    <div>
      {panelConfig.map((panel) => (
        <section key={panel.id}>
          <h4>{panel.title}</h4>

          <AccountPanel
            tenantId={tenantId}
            customerId={customerId}
            accountId={accountId}
            panel={panel}
          />
        </section>
      ))}
    </div>
  );
}
```

In a complete implementation, each panel header would control its own expanded state, and `AccountPanel` would only mount when its panel is open.

That means:

```javascript
{isPanelOpen && (
  <AccountPanel
    accountId={accountId}
    panel={panel}
    tenantId={tenantId}
    customerId={customerId}
  />
)}
```

This is the lazy-loading mechanism: the query is not mounted until the user opens that panel.

## **6. Manage independently expanded accounts**

Keep expansion state separate from the account data and API cache.

```javascript
import { useCallback, useState } from "react";

function useExpandedAccounts() {
  const [expanded, setExpanded] = useState(
    () => new Set()
  );

  const toggleAccount = useCallback((id) => {
    setExpanded((previous) => {
      const next = new Set(previous);

      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }

      return next;
    });
  }, []);

  const expandAll = useCallback((accounts) => {
    setExpanded(
      new Set(accounts.map((account) => account.id))
    );
  }, []);

  const collapseAll = useCallback(() => {
    setExpanded(new Set());
  }, []);

  return {
    expanded,
    toggleAccount,
    expandAll,
    collapseAll
  };
}
```

Using a `Set` gives us independent expansion without duplicate IDs.

### **Important design decision for Expand All**

Expanding 1,000 accounts must not automatically send 1,000 API requests at once.

I would:

- Mark all accounts as expanded in UI state.
- Virtualize the account list.
- Mount panel components only for visible expanded rows.
- Load data as those rows enter the viewport.
- Apply a concurrency limit if the product needs to prefetch data beyond visible rows.

This preserves the meaning of Expand All without overwhelming the banking APIs.

## **7. Virtualize the 1,000-account list**

Use TanStack Virtual to render only the visible rows.

Install:

```bash
npm install @tanstack/react-virtual
```

Example:

```javascript

import { useRef } from "react";
import { useVirtualizer } from "@tanstack/react-virtual";

export function VirtualizedAccountList({
  accounts,
  expanded,
  onToggle
}) {
  const parentRef = useRef(null);

  const virtualizer = useVirtualizer({
    count: accounts.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 90,
    overscan: 5,
    getItemKey: (index) => accounts[index].id
  });

  return (
    <div
      ref={parentRef}
      style={{
        height: 600,
        overflow: "auto"
      }}
    >
      <div
        style={{
          height: virtualizer.getTotalSize(),
          position: "relative"
        }}
      >
        {virtualizer.getVirtualItems().map((virtualRow) => {
          const account = accounts[virtualRow.index];

          return (
            <div
              key={account.id}
              data-index={virtualRow.index}
              ref={virtualizer.measureElement}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                transform: `translateY(${virtualRow.start}px)`
              }}
            >
              <AccountRow
                account={account}
                isExpanded={expanded.has(account.id)}
                onToggle={onToggle}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}

```

`measureElement` is important because expanded rows have variable heights.

A fixed row-height assumption would cause incorrect scrolling and overlapping content when panels expand.

## **8. Prevent unnecessary re-renders**

Make individual account rows memoized components.

```javascript
import React, { memo, useCallback } from "react";

const AccountRow = memo(function AccountRow({
  account,
  isExpanded,
  onToggle
}) {
  const handleToggle = useCallback(() => {
    onToggle(account.id);
  }, [account.id, onToggle]);

  return (
    <article>
      <button
        type="button"
        aria-expanded={isExpanded}
        aria-controls={`account-panel-${account.id}`}
        onClick={handleToggle}
      >
        {account.accountNumber}
        {isExpanded ? " −" : " +"}
      </button>

      {isExpanded && (
        <div id={`account-panel-${account.id}`}>
          <AccountPanels
            tenantId={account.tenantId}
            customerId={account.customerId}
            accountId={account.id}
          />
        </div>
      )}
    </article>
  );
});
```

Why does this help?

When one account expands:

- The parent list may re-render.
- `expanded.has(account.id)` is recalculated.
- Only rows whose `isExpanded` value changes need to re-render, assuming their other props remain stable.
- `React.memo` skips rendering unchanged rows.
- TanStack Query manages API state independently from expansion state.

For an even larger application, I could use a selector-based external store for expansion state, so each row subscribes only to its own expanded value.

## **9. Correct implementation: load only the expanded panel**

The following component fixes an important detail: the earlier `AccountPanels` example must not mount all four queries simultaneously.

```javascript
import { useState, memo } from "react";
import { useAccountPanel } from "../hooks/useAccountPanels";

const panels = [
  { id: "details", title: "Account Details" },
  { id: "transactions", title: "Transaction History" },
  { id: "loans", title: "Loan Details" },
  { id: "investments", title: "Investment Details" }
];

const AccountPanelContent = memo(function AccountPanelContent({
  tenantId,
  customerId,
  accountId,
  panel
}) {
  const query = useAccountPanel({
    tenantId,
    customerId,
    accountId,
    panel: panel.id,
    enabled: true
  });

  if (query.isPending) return <p>Loading...</p>;

  if (query.isError) {
    return (
      <div>
        <p>Unable to load {panel.title}.</p>
        <button onClick={() => query.refetch()}>
          Retry
        </button>
      </div>
    );
  }

  return <pre>{JSON.stringify(query.data, null, 2)}</pre>;
});

export function AccountPanels({
  tenantId,
  customerId,
  accountId
}) {
  const [openPanels, setOpenPanels] = useState(
    () => new Set()
  );

  function togglePanel(id) {
    setOpenPanels((previous) => {
      const next = new Set(previous);

      if (next.has(id)) next.delete(id);
      else next.add(id);

      return next;
    });
  }

  return (
    <div>
      {panels.map((panel) => {
        const isOpen = openPanels.has(panel.id);
        const buttonId = `${accountId}-${panel.id}-button`;
        const panelId = `${accountId}-${panel.id}-panel`;

        return (
          <section key={panel.id}>
            <h4>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => togglePanel(panel.id)}
              >
                {panel.title}
              </button>
            </h4>

            <div id={panelId} hidden={!isOpen}>
              {isOpen && (
                <AccountPanelContent
                  tenantId={tenantId}
                  customerId={customerId}
                  accountId={accountId}
                  panel={panel}
                />
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
}
```

Now:

- First opening mounts the query and loads the API.
- Closing unmounts the query observer.
- Reopening reuses fresh cached data.
- Stale cached data is refetched according to the query policy.

**Cancellation detail:** TanStack Query can cancel the underlying fetch when the last observer disappears, provided the query function consumes its `AbortSignal`. If another component still observes the same query, it should not be cancelled just because one accordion closes.

## **10. Cancel and remove data when an account is deleted**

When an account is removed from the customer list, clean up its associated queries.

```javascript
import { useQueryClient } from "@tanstack/react-query";

function useRemoveAccount() {
  const queryClient = useQueryClient();

  async function removeAccount({
    tenantId,
    customerId,
    accountId
  }) {
    const accountQueryKey = [
      "accounts",
      tenantId,
      customerId,
      accountId
    ];

    // Cancel any in-flight requests for this account.
    await queryClient.cancelQueries({
      queryKey: accountQueryKey
    });

    // Remove cached account data.
    queryClient.removeQueries({
      queryKey: accountQueryKey
    });

    // Update the account list after the server confirms deletion.
  }

  return removeAccount;
}
```

In a real application, I would call the backend deletion API first, then update the list and clear the cache after successful deletion. If using optimistic deletion, I would retain enough state to roll back if the server rejects it.

## **11. Keyboard navigation and accessibility**

For the account and panel headers:

- Use native `<button>` elements.
- Support Enter and Space through native button behavior.
- Provide `aria-expanded`.
- Connect buttons to panels with `aria-controls`.
- Keep focus stable when an account is removed.
- Implement Arrow Up/Down navigation only if required by the chosen interaction pattern.

Virtualization needs special attention: when keyboard navigation moves to an off-screen account, scroll it into view before focusing its button. Otherwise, the target might not exist in the DOM.

## **12. Avoid cross-customer and cross-tenant cache leakage**

This is particularly important in banking applications.

Cache keys must include the correct ownership scope:

```javascript
[
  "accounts",
  tenantId,
  customerId,
  accountId,
  "transactions"
]
```

Also:

- Clear sensitive cached data on logout.
- Invalidate relevant cache entries when access permissions change.
- Never rely on frontend cache keys for authorization.
- The backend must independently authorize every account-data request.
- Do not broadcast sensitive account or transaction data through `BroadcastChannel`.

## **13. Complete lifecycle**

1. **Customer opens the account list**

   Fetch account summaries, not all transaction histories.
2. **Customer expands Account A**

   Render its panels and mount only the selected panel query.
3. **Transaction API starts**

   TanStack Query passes an AbortSignal to the fetch operation.
4. **Customer closes the panel**

   The query observer is removed. If no other observer needs the request, cancellation can abort it.
5. **Customer reopens the panel**

   Reuse cached data if fresh; otherwise refetch.
6. **Customer removes Account A**

   Cancel its outstanding queries and remove its account-specific cache after successful deletion.
7. **Customer expands all accounts**

   Update expansion state globally. Virtualization mounts only visible rows, limiting how many panel queries start simultaneously.

## **14. Production design decisions**

| Requirement                  | Recommended solution                                |
| ---------------------------- | --------------------------------------------------- |
| 1,000 accounts               | TanStack Virtual                                    |
| Independent expansion        | Set of account IDs                                  |
| Lazy API calls               | Conditional component mounting                      |
| API caching                  | TanStack Query                                      |
| Request cancellation         | AbortController                                     |
| Stale response protection    | Query keys + query lifecycle                        |
| Duplicate request prevention | Query deduplication                                 |
| Account deletion             | Cancel and remove queries                           |
| Global expand/collapse       | Shared expansion state                              |
| Unnecessary re-renders       | React.memo + stable callbacks                       |
| Keyboard accessibility       | Native buttons + ARIA                               |
| Sensitive-data isolation     | Tenant/customer-scoped keys + backend authorization |

**One important distinction:** If you implement caching manually instead of using TanStack Query, use a request-generation ID per cache key and check it before accepting a response. This prevents an older request from overwriting newer data. With TanStack Query, distinct query keys and its managed request lifecycle handle much of this complexity.

## **15. Senior-level interview answer**

A strong interview response would be:

> I would separate UI state from server state. React would manage which accounts and panels are expanded, while TanStack Query would manage API requests, caching, retries, deduplication and cancellation.
>
> Each panel would have an independent query key containing tenant ID, customer ID, account ID and panel type. I would mount the panel query only when the panel is opened and pass TanStack Query's AbortSignal to fetch.
>
> For 1,000 accounts, I would use virtualization so only visible rows are mounted. Expand All would update the expansion state, but API requests would start as expanded rows become visible, avoiding 1,000 simultaneous requests.
>
> I would memoize account rows, use stable callbacks, and keep API state out of the global expansion state. When an account is removed, I would cancel its in-flight queries and clear its cached data.
>
> Finally, I would use native buttons and ARIA attributes for accessibility, and enforce all account-level permissions on the backend.

## **Next senior-level challenge**

**Scenario: Permission revoked while an API request is in progress.**

A customer opens Transaction History for Account A.

1. React starts the transaction API request.
2. The administrator revokes the customer's permission.
3. The backend returns a permission-revoked event through WebSocket.
4. The transaction API response arrives almost simultaneously.
5. The user still has Account A expanded.
6. The transaction data may already be in the TanStack Query cache.

**How would you guarantee that revoked transaction data is not displayed again?**

Consider query cancellation, cache removal, React state, WebSocket events, stale responses, and backend authorization.

# **Senior React Scenario: Permission Revoked During an API Request**

This is a **time-of-check vs. time-of-use (TOCTOU)** problem combined with asynchronous API responses and client-side cache invalidation.

The key principle is:

**Once transaction permission is revoked, the frontend must immediately stop displaying protected transaction data, regardless of whether an API request is still running or its response arrives later.**

I would implement this using WebSocket events, TanStack Query cancellation, cache removal, authorization state, and backend enforcement.

## **1. Understand the race condition**

Consider this sequence:

1. **T1 – User opens Transaction History**

   React starts `GET /accounts/A/transactions`.
2. **T2 – Backend starts processing**

   The request is authorized.
3. **T3 – Administrator revokes permission**

   Authorization service publishes a permission-revoked event.
4. **T4 – WebSocket event reaches React**

   Frontend immediately blocks the transaction panel and invalidates its authorization state.
5. **T5 – API response arrives**

   The old request may still return transaction data.
6. **T6 – Frontend receives the response**

   It must not display or retain the revoked data.

The important issue is that `AbortController` alone is not enough. A response may already have completed, or the server may have already processed the request.

## **2. Architecture**

I would separate authorization state from transaction data state.

**Authorization Service**

Permission revocation event

WebSocket / SSE

**React Authorization Store**

Permission state + authorization version

**TanStack Query**

Cancel requests and remove cached data

**Accordion UI**

Hide protected content immediately

**Backend Authorization Middleware**

Revalidate permissions on every protected request

## **3. Define authorization state**

Maintain a separate authorization state.

```javascript
{
  accountId: "A",
  permissions: {
    transactionRead: false
  },
  authorizationVersion: 12
}
```

When permission is revoked:

```javascript
{
  accountId: "A",
  permissions: {
    transactionRead: false
  },
  authorizationVersion: 13
}
```

The authorization version helps identify stale requests and stale cached data.

## **4. Handle the WebSocket event immediately**

Example event:

```javascript
{
  type: "PERMISSION_REVOKED",
  accountId: "A",
  permission: "transaction:read",
  authorizationVersion: 13
}
```

React event handler:

```javascript
function usePermissionRevocation(
  queryClient,
  setAuthorization
) {
  useEffect(() => {
    const socket = new WebSocket(
      "wss://api.example.com/permissions"
    );

    socket.onmessage = async (message) => {
      const event = JSON.parse(message.data);

      if (event.type !== "PERMISSION_REVOKED") {
        return;
      }

      // Immediately block protected UI.
      setAuthorization((previous) => ({
        ...previous,
        [event.accountId]: {
          transactionRead: false,
          authorizationVersion:
            event.authorizationVersion
        }
      }));

      const queryKey = [
        "transactions",
        event.accountId
      ];

      // Cancel in-flight transaction requests.
      await queryClient.cancelQueries({
        queryKey,
        exact: true
      });

      // Remove cached transaction data.
      queryClient.removeQueries({
        queryKey,
        exact: true
      });
    };

    return () => socket.close();
  }, [queryClient, setAuthorization]);
}
```

**Important implementation detail:** The permission state update happens before awaiting query cancellation. This means the UI can stop rendering the protected content immediately.

In production, the event handler should also validate the event schema, authenticated user/session, authorization version, and event ordering.

## **5. Use AbortController in the API layer**

TanStack Query supplies an `AbortSignal` to the query function.

```javascript
async function fetchTransactions({
  accountId,
  signal
}) {
  const response = await fetch(
    `/api/accounts/${accountId}/transactions`,
    {
      method: "GET",
      signal
    }
  );

  if (!response.ok) {
    throw new Error("Unable to fetch transactions");
  }

  return response.json();
}
```

Query implementation:

```javascript
function useTransactions(accountId, canRead) {
  return useQuery({
    queryKey: ["transactions", accountId],

    queryFn: ({ signal }) =>
      fetchTransactions({
        accountId,
        signal
      }),

    enabled: Boolean(accountId && canRead),

    staleTime: 30_000
  });
}
```

When `cancelQueries()` is called, TanStack Query cancels the matching query and aborts the underlying request if the query function consumes its signal.

However, cancellation is not a substitute for authorization enforcement on the server.

## **6. Prevent stale data from rendering**

This is one of the most important parts.

Even after cancellation and cache removal, the UI must check authorization before rendering protected data.

```javascript
function TransactionPanel({
  accountId,
  authorization
}) {
  const canRead =
    authorization[accountId]?.transactionRead === true;

  const { data, isLoading, error } =
    useTransactions(accountId, canRead);

  if (!canRead) {
    return (
      <div>
        You no longer have permission
        to view transactions.
      </div>
    );
  }

  if (isLoading) {
    return <div>Loading transactions...</div>;
  }

  if (error) {
    return <div>Unable to load transactions.</div>;
  }

  return (
    <TransactionList transactions={data ?? []} />
  );
}
```

The authorization check must happen before rendering the data.

**Never rely only on hiding the accordion panel with CSS.** The protected data should not be present in the rendered UI or retained in application state after revocation.

## **7. Handle the response arriving before the WebSocket event**

This is a particularly important race.

Imagine:

1. API response arrives.
2. TanStack Query caches transaction data.
3. Permission is revoked.
4. WebSocket event arrives.

The event handler must remove the cached data.

But consider the reverse:

1. WebSocket event arrives.
2. Cache is removed.
3. A delayed response attempts to update the cache.

To defend against this, use an authorization version and a request-generation check.

Conceptually:

```javascript
const requestVersion = authorizationVersion;

// Fetch transaction data...

if (
  requestVersion !==
  currentAuthorizationVersion
) {
  throw new Error("Authorization changed");
}
```

In production, `currentAuthorizationVersion` must come from an authoritative shared store or request coordinator, not a stale closure.

Also, do not manually write the result into the query cache after permission has been revoked.

For especially sensitive data, use a request coordinator that checks the current permission version immediately before accepting a response.

## **8. Clear all related cached data**

Removing only one query may be insufficient.

For example:

```javascript
queryClient.removeQueries({
  queryKey: ["transactions", accountId]
});
```

You should also consider:

- Transaction summaries.
- Transaction details.
- Cached exports.
- Account-level dashboards containing transaction information.
- Optimistic mutation data.
- Local component state.
- Persisted query caches.

A query-key strategy helps:

```javascript
const transactionKeys = {
  all: ["transactions"],

  account: (accountId) => [
    "transactions",
    accountId
  ],

  detail: (accountId, transactionId) => [
    "transactions",
    accountId,
    "detail",
    transactionId
  ]
};
```

On revocation:

```javascript
await queryClient.cancelQueries({
  queryKey: transactionKeys.account(accountId)
});

queryClient.removeQueries({
  queryKey: transactionKeys.account(accountId)
});
```

For persisted caches, remove the corresponding persisted entries too. For highly sensitive banking data, avoid persisting transaction queries in browser storage unless there is a strong, reviewed security requirement.

## **9. Backend authorization is mandatory**

Frontend protection is not security enforcement.

Every transaction API must validate current authorization.

```javascript
async function getTransactions(req, res) {
  const accountId = req.params.accountId;

  const allowed =
    await authorizationService.hasPermission({
      userId: req.user.id,
      accountId,
      permission: "transaction:read"
    });

  if (!allowed) {
    return res.status(403).json({
      message: "Permission denied"
    });
  }

  const transactions =
    await Transaction.find({ accountId });

  return res.json(transactions);
}
```

The backend must not assume that a request authorized before revocation can always complete.

For strict revocation guarantees, authorization validation and sensitive data access need an appropriate consistency boundary. A permission check at request start alone does not prevent a concurrent revocation from racing with the database read.

For highly sensitive operations, serialize access and revocation using a shared authorization guard, version check, or equivalent strongly consistent mechanism.

## **10. What if the WebSocket event is missed?**

WebSocket delivery is not guaranteed.

I would add:

- Revalidate permissions when the browser tab becomes visible.
- Revalidate after reconnecting the WebSocket.
- Check authorization version periodically for sensitive views.
- Use server-side authorization on every API request.
- Clear sensitive cache when the session expires.
- Treat missing or uncertain authorization as denied for sensitive data.

A WebSocket event is a fast notification mechanism, not the ultimate source of authorization truth.

## **Final production flow**

**1. Permission revoked**

Backend changes authorization version from 12 to 13.

**2. WebSocket notification**

React receives the revocation event.

**3. Immediately block UI**

Authorization state changes to denied.

**4. Cancel and clear**

Abort request, remove query cache, clear local protected state.

**5. Reject stale responses**

Validate authorization version before accepting or rendering data.

**6. Backend enforcement**

Reject subsequent unauthorized requests.

## **Interview-ready answer**

"I would treat permission revocation as an immediate security-state transition, not just a UI update.

When the WebSocket event arrives, I first update the authorization store so the transaction panel stops rendering sensitive data. Then I cancel matching TanStack Query requests using `cancelQueries`, remove cached transaction data using `removeQueries`, and clear any related local or persisted state.

I would use AbortController through TanStack Query's AbortSignal and authorization versions to prevent stale responses from being accepted.

However, frontend cancellation cannot guarantee that the backend has stopped processing a request. Therefore, the backend must enforce authorization on every request and use appropriate consistency controls for concurrent permission revocation and data access.

Finally, I would revalidate permissions after WebSocket reconnects or missed events. The backend remains the authority; the frontend provides immediate protection and cache cleanup."

# **Next senior-level challenge**

**Scenario: Permission revoked while transaction data is already being rendered and copied into another component's cache.**

A banking dashboard has three components:

1. Transaction History accordion.
2. Recent Transactions widget.
3. Monthly Spending Chart.

All three use the same transaction API, but each has a different TanStack Query key.

An administrator revokes `transaction:read`.

The WebSocket event reaches the browser, but:

- Transaction History removes its cache.
- Recent Transactions still has cached data.
- Monthly Spending Chart has already copied transaction data into local `useState`.
- Another browser tab is still open.
- One API response is still in progress.

**How would you design centralized permission-aware cache invalidation so that no component or browser tab can continue displaying revoked transaction data?**

# **Senior-level solution: Centralized permission-aware cache invalidation**

I would solve this using a **centralized authorization manager**, rather than allowing each React component to manage permission revocation independently.

The most important design decision is:

**All transaction data must belong to one security boundary, regardless of which component fetched or displayed it.**

That means invalidation must cover:

- Every TanStack Query key containing transaction data.
- Component-local React state.
- In-flight API requests.
- Derived data, including charts and summaries.
- Other browser tabs.
- Persisted browser caches, if used.

I would use a combination of centralized permission state, query-cache cleanup, a shared data-access layer, and cross-tab notifications.

## **1. Proposed architecture**

**Authorization Service**

Revocation + authorization version 14

**Central Authorization Manager**

Permission state, version, revocation handling

**TanStack Query**

All transaction queries

**Local state manager**

Charts, widgets, derived data

**Request manager**

Abort and reject stale responses

**BroadcastChannel**

Other browser tabs

**Backend authorization**

Authoritative permission enforcement

## **2. Use a centralized query-key strategy**

Do not create unrelated query keys across components.

Create a common query-key factory:

```javascript
export const transactionKeys = {
  all: ["transactions"],

  lists: () => [
    ...transactionKeys.all,
    "list"
  ],

  history: (accountId) => [
    ...transactionKeys.lists(),
    "history",
    accountId
  ],

  recent: (accountId) => [
    ...transactionKeys.lists(),
    "recent",
    accountId
  ],

  monthly: (accountId, year) => [
    ...transactionKeys.all,
    "monthly",
    accountId,
    year
  ]
};
```

Now every transaction-related query shares the `transactions` namespace.

For example:

```javascript
useQuery({
  queryKey: transactionKeys.history("A"),
  queryFn: fetchHistory
});
```

```javascript
useQuery({
  queryKey: transactionKeys.recent("A"),
  queryFn: fetchRecent
});
```

```javascript
useQuery({
  queryKey: transactionKeys.monthly("A", 2026),
  queryFn: fetchMonthlySummary
});
```

This gives us a single invalidation boundary.

## **3. Create a centralized permission manager**

I would maintain authorization state separately from server data.

Example:

```javascript
{
  transactionRead: false,
  authorizationVersion: 14
}
```

Use Redux Toolkit, Zustand, or Context with an appropriate subscription model.

For a larger banking application, I would generally use Redux Toolkit or another centralized external store because multiple components need consistent permission updates.

Example action:

```javascript
permissionRevoked({
  permission: "transaction:read",
  authorizationVersion: 14
});
```

All components subscribe to this state.

The UI must stop rendering protected information as soon as this state changes.

## **4. Centralize the revocation operation**

This is the most important implementation.

When permission is revoked, perform these operations in this order:

1. Mark permission as denied immediately.
2. Increment the local authorization generation.
3. Cancel every transaction-related query.
4. Remove all transaction-related cached data.
5. Clear derived/local sensitive data.
6. Notify other browser tabs.

Example:

```javascript
async function revokeTransactionAccess({
  accountId,
  authorizationVersion,
  permissionStore,
  queryClient
}) {
  // 1. Immediately block the UI.
  permissionStore.getState().revokeTransactionAccess(
    accountId,
    authorizationVersion
  );

  // 2. Cancel all transaction-related requests.
  await queryClient.cancelQueries({
    queryKey: transactionKeys.all
  });

  // 3. Remove all transaction-related cached data.
  queryClient.removeQueries({
    queryKey: transactionKeys.all
  });

  // 4. Clear derived transaction state.
  permissionStore.getState().clearTransactionDerivedData(
    accountId
  );
}
```

Notice that I am removing the entire transaction namespace, not just the Transaction History query.

For account-specific permissions, the query-key hierarchy can be refined to remove only the affected account's data.

**Important:** The permission update must happen synchronously before the first `await`. Otherwise, a component could continue rendering sensitive information while cancellation is pending.

## **5. Do not copy sensitive query data into component state**

This is a major architectural issue in the scenario.

Consider:

```javascript
const { data } = useQuery({
  queryKey: transactionKeys.monthly("A", 2026),
  queryFn: fetchMonthlyTransactions
});

const [chartData, setChartData] = useState([]);

useEffect(() => {
  setChartData(data);
}, [data]);
```

Now there are two copies:

- TanStack Query cache.
- Component-local `chartData`.

Removing the query cache does not automatically remove `chartData`.

### **Better approach: derive the chart data**

```javascript
function MonthlySpendingChart({ accountId }) {
  const canRead = useCanReadTransactions(accountId);

  const { data } = useQuery({
    queryKey: transactionKeys.monthly(accountId, 2026),
    queryFn: fetchMonthlyTransactions,
    enabled: canRead
  });

  const chartData = useMemo(() => {
    if (!canRead) return [];

    return transformTransactions(data ?? []);
  }, [data, canRead]);

  if (!canRead) {
    return <AccessDenied />;
  }

  return <SpendingChart data={chartData} />;
}
```

This eliminates unnecessary duplicate state.

If the permission becomes false, the derived chart data becomes empty and the protected component stops rendering.

**Senior-level rule:** Server state should remain in the server-state cache. Do not duplicate it in local component state unless there is a specific reason.

## **6. Handle the three components centrally**

All three components should use the same permission-aware data-access layer.

| Component              | Query key                     | Revocation behavior                   |
| ---------------------- | ----------------------------- | ------------------------------------- |
| Transaction History    | `transactions/history/A`      | Cancel and remove                     |
| Recent Transactions    | `transactions/list/recent/A`  | Cancel and remove                     |
| Monthly Spending Chart | `transactions/monthly/A/2026` | Cancel, remove and clear derived data |

A shared hook can enforce authorization:

```javascript
function useAccountTransactions(
  accountId,
  queryType,
  queryFn
) {
  const canRead = useCanReadTransactions(accountId);

  return useQuery({
    queryKey: [
      ...transactionKeys.all,
      queryType,
      accountId
    ],

    queryFn: ({ signal }) =>
      queryFn({ accountId, signal }),

    enabled: Boolean(accountId && canRead)
  });
}
```

Now components cannot accidentally bypass the standard authorization-aware query pattern if the application enforces use of this hook.

## **7. Prevent stale API responses from entering the UI**

There are two separate protections:

**Protection A – Abort the request**

```javascript
async function fetchTransactions({
  accountId,
  signal
}) {
  const response = await fetch(
    `/api/accounts/${accountId}/transactions`,
    { signal }
  );

  if (!response.ok) {
    throw new Error("Transaction request failed");
  }

  return response.json();
}
```

**Protection B – Validate the authorization generation**

Imagine a request starts at version 13, but permission is revoked at version 14.

The old request must not be accepted as current data.

Conceptually:

```javascript
async function secureTransactionQuery({
  accountId,
  signal,
  permissionStore
}) {
  const startVersion =
    permissionStore.getState()
      .getAuthorizationVersion(accountId);

  const result = await fetchTransactions({
    accountId,
    signal
  });

  const currentState = permissionStore.getState();

  const stillAllowed =
    currentState.canReadTransactions(accountId);

  const currentVersion =
    currentState.getAuthorizationVersion(accountId);

  if (
    !stillAllowed ||
    currentVersion !== startVersion
  ) {
    throw new Error("Authorization changed");
  }

  return result;
}
```

This is a conceptual request guard. In production, the version should also be checked by the backend, and the client should use a properly synchronized authorization store.

A query key can additionally include the authorization version:

```javascript
[
  "transactions",
  accountId,
  authorizationVersion
]
```

This prevents a new permission generation from reusing an old generation's cache entry. It does not replace cache removal.

## **8. Synchronize permission revocation across browser tabs**

This scenario has another browser tab open.

I would use `BroadcastChannel` to distribute the revocation notification.

Example:

```javascript
const permissionChannel = new BroadcastChannel(
  "authorization-events"
);
```

When the first tab receives the WebSocket event:

```javascript
permissionChannel.postMessage({
  type: "PERMISSION_REVOKED",
  accountId: "A",
  permission: "transaction:read",
  authorizationVersion: 14
});
```

Other tabs listen:

```javascript
permissionChannel.onmessage = async (event) => {
  const message = event.data;

  if (message.type !== "PERMISSION_REVOKED") {
    return;
  }

  await revokeTransactionAccess({
    accountId: message.accountId,
    authorizationVersion: message.authorizationVersion,
    permissionStore,
    queryClient
  });
};
```

Important considerations:

- Broadcast only the revocation metadata, never transaction data.
- Ignore duplicate or older authorization versions.
- Each tab must independently clear its own query cache and local sensitive state.
- Use a session/user identifier to prevent messages from affecting another signed-in user.
- Close the channel when the application session ends.

**What if a browser tab is suspended and misses the event?**

On `visibilitychange`, reconnect, and `pageshow`, the application should revalidate its authorization state with the backend before displaying sensitive data again.

BroadcastChannel is a notification mechanism, not the authoritative permission database.

## **9. Handle persisted caches and other data copies**

If the application uses persisted TanStack Query caches, clearing the in-memory cache is insufficient.

I would:

1. Remove transaction-related persisted entries.
2. Clear any transaction data in Redux/Zustand.
3. Clear chart datasets and derived summaries.
4. Clear any relevant service-worker or application-managed cache.
5. Prevent old persisted data from hydrating into a newly authorized session.

For sensitive banking data, I would avoid persisting transaction query data in browser storage unless there is a compelling requirement and a carefully reviewed design.

Also, JavaScript cannot guarantee that every previously delivered copy of data is erased from browser memory, developer tools, screenshots, or other external copies. The security objective is to prevent the application from retaining, redisplaying, or serving revoked data.

## **10. Backend must remain the final security boundary**

Suppose the browser misses the WebSocket notification.

A user might still attempt:

```http
GET /api/accounts/A/transactions
```

The backend must independently validate the current permission.

For sensitive operations, authorization and data access must have an appropriate consistency boundary.

A basic permission check at request start can still race with a concurrent revocation. For stronger guarantees, use a shared authorization guard/version and serialize the protected read with revocation, or use an equivalent strongly consistent mechanism.

The backend must never trust:

- React permission state.
- TanStack Query cache.
- WebSocket messages.
- Client-provided authorization versions.
- Hidden or disabled UI elements.

# **Complete centralized architecture**

**Administrator revokes permission**

Backend commits authorization version 14

**WebSocket → Central permission manager**

Set denied and advance authorization generation

**Query cache**

Cancel and remove all transaction queries

**React state**

Clear derived and local data

**Request manager**

Abort and reject stale responses

**Other tabs**

Broadcast revocation and purge locally

**Backend authorization enforcement**

Reject unauthorized requests independently

## **Testing strategy**

I would write integration tests for these cases:

| Test scenario                          | Expected result                                 |
| -------------------------------------- | ----------------------------------------------- |
| Permission revoked while history loads | Request cancelled; data not displayed           |
| Recent Transactions has cached data    | Cache removed                                   |
| Chart has derived data                 | Chart stops displaying it                       |
| Two tabs are open                      | Both tabs clear their data                      |
| API response arrives after revocation  | Response rejected or ignored                    |
| WebSocket event is duplicated          | No incorrect state transition                   |
| Old event version arrives              | Event ignored                                   |
| Browser reconnects after missing event | Permissions revalidated                         |
| User switches accounts                 | Previous account's sensitive data is not reused |

## **Interview-ready answer**

"I would introduce a centralized permission-aware data layer. All transaction queries would follow a common query-key hierarchy and use a shared authorization-aware hook.

When a permission-revoked event arrives, the central permission manager first marks access as denied and advances the authorization version. It then cancels all matching in-flight queries, removes the entire transaction cache namespace, and clears any derived sensitive state.

I would avoid copying server data into component-local state. Components such as charts should derive their data from TanStack Query and check authorization before rendering.

For multiple browser tabs, I would distribute revocation notifications through BroadcastChannel, with authorization-version checks to reject stale events. Suspended tabs would revalidate permissions when they become visible again.

Finally, the backend independently enforces authorization. Frontend cache invalidation protects the user interface, but backend authorization and appropriate consistency controls provide the actual security guarantee."

## **Next senior-level challenge**

**Scenario: Permission is revoked, then granted again while an old API response is still in progress.**

1. User has transaction permission at authorization version 20.
2. Transaction API request starts.
3. Administrator revokes permission — version 21.
4. React cancels the request and removes the cache.
5. Administrator grants permission again — version 22.
6. React enables the transaction query again.
7. The old version-20 API response arrives late.
8. The new version-22 API response also arrives.

**Question:** How would you guarantee that the old version-20 response cannot overwrite or contaminate the newly authorized version-22 data?

Consider authorization generations, query keys, request IDs, cache writes, and backend version validation.
