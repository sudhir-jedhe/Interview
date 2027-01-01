# Core Architectural Paradigms

Component architecture forms the backbone of scaleable front-end systems design. It ensures maintainability, fast feature development, and UI consistency across large engineering teams.

---

## 1. Core Architectural Paradigms

### Atomic Design Framework

Atomic Design breaks UIs down into five distinct hierarchy levels:

- **Atoms:** Unbreakable base elements (Buttons, Inputs, Icons, Typography). They hold no application business logic or state.
- **Molecules:** Simple groups of atoms functioning as a unit (e.g., a `SearchInput` composed of an `Input` atom, `Icon` atom, and `Button` atom).
- **Organisms:** Complex UI sections composed of molecules and/or atoms (e.g., `Header`, `ProductCardGrid`, `FilterSidebar`).
- **Templates:** Wireframe-level layouts that arrange organisms into a cohesive structure without concrete content.
- **Pages:** Templates populated with real dynamic data, handling route-level state and rendering.

### Container / Presentational Pattern

Separating data fetching from UI rendering prevents tight coupling:

- **Presentational (Dumb) Components:** Focus purely on _how things look_. Receive data and callbacks via props, hold minimal state (UI state only), and are highly reusable.
- **Container (Smart) Components:** Focus on _how things work_. Fetch data, manage complex application state, and pass data down to presentational components.

---

## 2. Component Design Principles

To ensure components remain isolated and robust:

1. **Single Responsibility Principle (SRP):** Each component should do one thing well. If a component manages data fetching, complex form validation, _and_ layout styling, split it up.
2. **Loose Coupling & High Cohesion:** Minimize direct dependencies between components. Communication should flow predictably down via props and up via events/callbacks.
3. **Controlled vs. Uncontrolled:**

- _Controlled:_ Parent completely manages the component state via props (e.g., `<TextInput onChange="{setVal}" value="{val}"/>`).
- _Uncontrolled:_ Component manages its own internal state via DOM refs or internal hooks, exposing key events to the parent.

1. **Composition Over Inheritance:** Utilize slots or child components (`children` prop) rather than heavy config objects to build complex layouts.

---

## 3. Practical Composition Model

```text
┌─────────────────────────────────────────────────────────────┐
│ Page / Route Container (Data Fetching, Page State)           │
│                                                             │
│   ┌─────────────────────────────────────────────────────┐   │
│   │ Organism (e.g., User Profile Card)                  │   │
│   │                                                     │   │
│   │   ┌───────────────────┐     ┌───────────────────┐   │   │
│   │   │ Molecule          │     │ Molecule          │   │   │
│   │   │ (Avatar + Label)  │     │ (Action Group)    │   │   │
│   │   │                   │     │                   │   │   │
│   │   │   [Atom] [Atom]   │     │   [Atom] [Atom]   │   │   │
│   │   └───────────────────┘     └───────────────────┘   │   │
│   └─────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘

```

---

## 4. Key Considerations for Design Systems

- **Prop Interface API:** Keep prop APIs intuitive and standardized (e.g., consistent naming for `variant`, `size`, `isDisabled`).
- **Accessibility (a11y):** Build keyboard navigation, ARIA attributes, and focus management directly into low-level Atoms and Molecules so all derivative components inherit them.
- **Styling Architecture:** Standardize design tokens (spacing, colors, typography) using CSS-in-JS, Tailwind, or CSS Modules to prevent style leakage.
- **Testing Strategy:** Unit test low-level Atoms for rendering variants, integration test Molecules/Organisms for interactions, and visual regression test components in isolated environments like Storybook.

Here is a complete, production-ready React implementation built from scratch that brings every principle in your architecture guide together—**Atomic Design**, **Container/Presentational separation**, **Controlled vs. Uncontrolled patterns**, **Composition via slots/children**, **Design Tokens**, and **Built-in Accessibility (a11y)**.

---

### Recommended Folder Structure

```text
src/
├── tokens/
│   └── theme.css               # Design tokens (spacing, colors, typography)
├── components/
│   ├── atoms/                  # Base elements, zero business logic
│   │   ├── Button.jsx
│   │   ├── Input.jsx
│   │   ├── Avatar.jsx
│   │   └── Text.jsx
│   ├── molecules/              # Functional groups of atoms
│   │   ├── SearchInput.jsx     # Controlled & Uncontrolled support
│   │   ├── UserIdentity.jsx    # Avatar + Text composition
│   │   └── ActionGroup.jsx     # Slot-based button wrapper
│   ├── organisms/              # Complex UI sections (Presentational)
│   │   ├── Header.jsx
│   │   └── UserProfileCard.jsx
│   └── templates/              # Wireframe layouts using slots
│       └── DashboardTemplate.jsx
├── pages/                      # Smart Containers (Data fetching & state)
│   └── TeamDirectoryPage.jsx
└── App.jsx

```

---

### 1. Styling Architecture: Design Tokens (`src/tokens/theme.css`)

Centralizing design tokens prevents style leakage and enforces visual consistency across all Atomic levels.

```css
:root {
  /* Color Palette */
  --color-primary: #2563eb;
  --color-primary-hover: #1d4ed8;
  --color-secondary: #f1f5f9;
  --color-secondary-hover: #e2e8f0;
  --color-danger: #dc2626;
  --color-surface: #ffffff;
  --color-bg: #f8fafc;
  --color-border: #cbd5e1;
  --color-text-main: #0f172a;
  --color-text-muted: #64748b;

  /* Spacing Scale */
  --space-xs: 0.25rem;
  --space-sm: 0.5rem;
  --space-md: 1rem;
  --space-lg: 1.5rem;
  --space-xl: 2rem;

  /* Typography & Radii */
  --font-sans: system-ui, -apple-system, sans-serif;
  --radius-sm: 0.375rem;
  --radius-md: 0.5rem;
  --radius-full: 9999px;
  --focus-ring: 0 0 0 3px rgba(37, 99, 235, 0.4);
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: var(--font-sans);
  background-color: var(--color-bg);
  color: var(--color-text-main);
  line-height: 1.5;
}
```

---

### 2. Atoms (`src/components/atoms/`)

Atoms enforce standardized prop APIs (`variant`, `size`, `isDisabled`) and bake in **ARIA attributes** and **keyboard focus states** so higher-level components inherit accessibility automatically.

#### `Button.jsx`

```js
import React from "react";

export const Button = ({
  children,
  variant = "primary", // 'primary' | 'secondary' | 'ghost'
  size = "md", // 'sm' | 'md'
  isDisabled = false,
  onClick,
  type = "button",
  ariaLabel,
}) => {
  const styles = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "var(--space-xs)",
    borderRadius: "var(--radius-sm)",
    fontWeight: 600,
    cursor: isDisabled ? "not-allowed" : "pointer",
    opacity: isDisabled ? 0.5 : 1,
    border: variant === "secondary" ? "1px solid var(--color-border)" : "none",
    padding: size === "sm" ? "0.35rem 0.75rem" : "0.5rem 1rem",
    fontSize: size === "sm" ? "0.875rem" : "1rem",
    backgroundColor:
      variant === "primary"
        ? "var(--color-primary)"
        : variant === "secondary"
          ? "var(--color-secondary)"
          : "transparent",
    color: variant === "primary" ? "#ffffff" : "var(--color-text-main)",
    transition: "all 0.15s ease",
  };

  return (
    <button
      type={type}
      style={styles}
      disabled={isDisabled}
      aria-disabled={isDisabled}
      aria-label={ariaLabel}
      onClick={isDisabled ? undefined : onClick}
    >
      {children}
    </button>
  );
};
```

#### `Input.jsx`

```js
import React, { forwardRef } from "react";

// Supports both Controlled (value/onChange) and Uncontrolled (defaultValue/ref)
export const Input = forwardRef(
  (
    {
      id,
      value,
      defaultValue,
      onChange,
      placeholder,
      isDisabled = false,
      ariaLabel,
      type = "text",
    },
    ref,
  ) => {
    const styles = {
      width: "100%",
      padding: "0.5rem 0.75rem",
      borderRadius: "var(--radius-sm)",
      border: "1px solid var(--color-border)",
      fontSize: "0.95rem",
      backgroundColor: isDisabled
        ? "var(--color-secondary)"
        : "var(--color-surface)",
      color: "var(--color-text-main)",
      outline: "none",
    };

    return (
      <input
        ref={ref}
        id={id}
        type={type}
        value={value}
        defaultValue={defaultValue}
        onChange={onChange}
        placeholder={placeholder}
        disabled={isDisabled}
        aria-label={ariaLabel}
        style={styles}
      />
    );
  },
);

Input.displayName = "Input";
```

#### `Avatar.jsx` & `Text.jsx`

```js
// src/components/atoms/Avatar.jsx
import React from "react";

export const Avatar = ({ src, alt, fallbackInitials, size = "md" }) => {
  const dimension = size === "sm" ? "36px" : size === "lg" ? "64px" : "48px";

  const style = {
    width: dimension,
    height: dimension,
    borderRadius: "var(--radius-full)",
    backgroundColor: "var(--color-primary)",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 700,
    fontSize: size === "sm" ? "0.8rem" : "1rem",
    overflow: "hidden",
    flexShrink: 0,
  };

  return (
    <div style={style} role="img" aria-label={alt}>
      {src ? (
        <img
          src={src}
          alt={alt}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      ) : (
        <span>{fallbackInitials}</span>
      )}
    </div>
  );
};
```

```js
// src/components/atoms/Text.jsx
import React from "react";

export const Text = ({ as: Component = "p", variant = "body", children }) => {
  const styles = {
    h1: {
      fontSize: "1.5rem",
      fontWeight: 700,
      color: "var(--color-text-main)",
    },
    h2: {
      fontSize: "1.125rem",
      fontWeight: 600,
      color: "var(--color-text-main)",
    },
    body: { fontSize: "0.95rem", color: "var(--color-text-main)" },
    caption: { fontSize: "0.825rem", color: "var(--color-text-muted)" },
  }[variant];

  return <Component style={styles}>{children}</Component>;
};
```

---

### 3. Molecules (`src/components/molecules/`)

Molecules combine Atoms into focused, single-responsibility units.

#### `SearchInput.jsx` (Demonstrates Controlled vs. Uncontrolled Hybrid)

```js
import React, { useRef } from "react";
import { Input } from "../atoms/Input";
import { Button } from "../atoms/Button";

export const SearchInput = ({
  value, // Provided if Controlled
  onChange, // Provided if Controlled
  onSearchSubmit, // Fired when search button or Enter is pressed
  placeholder = "Search...",
}) => {
  const internalRef = useRef(null);
  const isControlled = value !== undefined;

  const handleSubmit = (e) => {
    e.preventDefault();
    const currentVal = isControlled ? value : internalRef.current?.value || "";
    onSearchSubmit?.(currentVal);
  };

  return (
    <form
      onSubmit={handleSubmit}
      role="search"
      style={{
        display: "flex",
        gap: "var(--space-sm)",
        width: "100%",
        maxWidth: "400px",
      }}
    >
      <Input
        ref={isControlled ? null : internalRef}
        value={isControlled ? value : undefined}
        onChange={isControlled ? (e) => onChange?.(e.target.value) : undefined}
        placeholder={placeholder}
        ariaLabel={placeholder}
      />
      <Button type="submit" variant="primary">
        Search
      </Button>
    </form>
  );
};
```

#### `UserIdentity.jsx` & `ActionGroup.jsx` (Practical Composition Model)

```js
// src/components/molecules/UserIdentity.jsx
import React from "react";
import { Avatar } from "../atoms/Avatar";
import { Text } from "../atoms/Text";

export const UserIdentity = ({ name, role, avatarUrl }) => {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();

  return (
    <div
      style={{ display: "flex", alignItems: "center", gap: "var(--space-md)" }}
    >
      <Avatar
        src={avatarUrl}
        alt={`${name}'s avatar`}
        fallbackInitials={initials}
      />
      <div>
        <Text as="h3" variant="h2">
          {name}
        </Text>
        <Text variant="caption">{role}</Text>
      </div>
    </div>
  );
};
```

```js
// src/components/molecules/ActionGroup.jsx
import React from "react";

// Composition over inheritance: renders any passed Atom buttons via children
export const ActionGroup = ({ children, align = "flex-end" }) => {
  return (
    <div
      role="group"
      aria-label="Item actions"
      style={{
        display: "flex",
        gap: "var(--space-sm)",
        justifyContent: align,
        flexWrap: "wrap",
      }}
    >
      {children}
    </div>
  );
};
```

---

### 4. Organisms (`src/components/organisms/`)

Organisms are **Presentational (Dumb)** components. They receive data and callbacks via props, contain zero API calls, and arrange Molecules into complete UI blocks.

#### `UserProfileCard.jsx`

```js
import React from "react";
import { UserIdentity } from "../molecules/UserIdentity";
import { ActionGroup } from "../molecules/ActionGroup";
import { Button } from "../atoms/Button";
import { Text } from "../atoms/Text";

export const UserProfileCard = ({
  user,
  isFollowing,
  onToggleFollow,
  onMessageClick,
}) => {
  return (
    <article
      style={{
        backgroundColor: "var(--color-surface)",
        border: "1px solid var(--color-border)",
        borderRadius: "var(--radius-md)",
        padding: "var(--space-lg)",
        display: "flex",
        flexDirection: "column",
        gap: "var(--space-md)",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          gap: "1rem",
          flexWrap: "wrap",
        }}
      >
        <UserIdentity
          name={user.name}
          role={user.role}
          avatarUrl={user.avatarUrl}
        />

        <ActionGroup>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => onMessageClick(user.id)}
          >
            Message
          </Button>
          <Button
            variant={isFollowing ? "secondary" : "primary"}
            size="sm"
            onClick={() => onToggleFollow(user.id)}
          >
            {isFollowing ? "Following" : "Follow"}
          </Button>
        </ActionGroup>
      </div>

      <Text variant="body">{user.bio}</Text>
    </article>
  );
};
```

#### `Header.jsx`

```js
import React from "react";
import { Text } from "../atoms/Text";

// Uses slot props (actions) instead of rigid configuration objects
export const Header = ({ title, subtitle, actions }) => {
  return (
    <header
      style={{
        backgroundColor: "var(--color-surface)",
        borderBottom: "1px solid var(--color-border)",
        padding: "var(--space-md) var(--space-xl)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "var(--space-md)",
      }}
    >
      <div>
        <Text as="h1" variant="h1">
          {title}
        </Text>
        {subtitle && <Text variant="caption">{subtitle}</Text>}
      </div>
      {actions && <div>{actions}</div>}
    </header>
  );
};
```

---

### 5. Templates (`src/components/templates/`)

Templates define spatial structure and responsive grids using slots, remaining completely agnostic of real data.

#### `DashboardTemplate.jsx`

```js
import React from "react";

export const DashboardTemplate = ({ headerSlot, toolbarSlot, contentSlot }) => {
  return (
    <div
      style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}
    >
      {headerSlot}

      <main
        style={{
          width: "100%",
          maxWidth: "1024px",
          margin: "0 auto",
          padding: "var(--space-xl) var(--space-md)",
          display: "flex",
          flexDirection: "column",
          gap: "var(--space-lg)",
        }}
      >
        {toolbarSlot && (
          <section aria-label="Filters and search">{toolbarSlot}</section>
        )}

        <section
          aria-label="Main content"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
            gap: "var(--space-md)",
          }}
        >
          {contentSlot}
        </section>
      </main>
    </div>
  );
};
```

---

### 6. Pages / Smart Containers (`src/pages/TeamDirectoryPage.jsx`)

Pages act as **Container (Smart)** components. They handle asynchronous data fetching, state transitions, and business logic, passing clean props down into the Template and Organisms.

```js
import React, { useState, useEffect, useMemo } from "react";
import { DashboardTemplate } from "../components/templates/DashboardTemplate";
import { Header } from "../components/organisms/Header";
import { UserProfileCard } from "../components/organisms/UserProfileCard";
import { SearchInput } from "../components/molecules/SearchInput";
import { Button } from "../components/atoms/Button";
import { Text } from "../components/atoms/Text";

// Simulated API call
const fetchTeamMembers = () =>
  new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        {
          id: "u1",
          name: "Aarav Patel",
          role: "Principal Systems Architect",
          bio: "Designing scalable micro-frontends and resilient design systems.",
        },
        {
          id: "u2",
          name: "Meera Nair",
          role: "Staff Accessibility Engineer",
          bio: "Focused on WCAG compliance, keyboard navigation, and inclusive UI primitives.",
        },
        {
          id: "u3",
          name: "Rohan Deshmukh",
          role: "Frontend Platform Lead",
          bio: "Maintaining build tooling, component testing pipelines, and design tokens.",
        },
      ]);
    }, 400);
  });

export const TeamDirectoryPage = () => {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState(""); // Controlled state
  const [followedIds, setFollowedIds] = useState(new Set(["u2"]));

  useEffect(() => {
    let active = true;
    fetchTeamMembers().then((data) => {
      if (active) {
        setUsers(data);
        setIsLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  // Derived filtered list
  const filteredUsers = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return users;
    return users.filter(
      (u) =>
        u.name.toLowerCase().includes(q) || u.role.toLowerCase().includes(q),
    );
  }, [users, searchQuery]);

  // Event handlers flowing up from Presentational components
  const handleToggleFollow = (userId) => {
    setFollowedIds((prev) => {
      const next = new Set(prev);
      next.has(userId) ? next.delete(userId) : next.add(userId);
      return next;
    });
  };

  const handleMessage = (userId) => {
    const target = users.find((u) => u.id === userId);
    alert(`Opening direct message channel with ${target?.name}`);
  };

  return (
    <DashboardTemplate
      headerSlot={
        <Header
          title="Engineering Directory"
          subtitle={`Following ${followedIds.size} team members`}
          actions={
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setSearchQuery("")}
            >
              Reset Filters
            </Button>
          }
        />
      }
      toolbarSlot={
        <SearchInput
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder="Filter by name or role..."
        />
      }
      contentSlot={
        isLoading ? (
          <Text variant="body">Loading directory...</Text>
        ) : filteredUsers.length === 0 ? (
          <Text variant="body">No engineers match "{searchQuery}".</Text>
        ) : (
          filteredUsers.map((user) => (
            <UserProfileCard
              key={user.id}
              user={user}
              isFollowing={followedIds.has(user.id)}
              onToggleFollow={handleToggleFollow}
              onMessageClick={handleMessage}
            />
          ))
        )
      }
    />
  );
};
```

---

### 7. Entry Point (`src/App.jsx`)

```js
import React from "react";
import "./tokens/theme.css";
import { TeamDirectoryPage } from "./pages/TeamDirectoryPage";

export default function App() {
  return <TeamDirectoryPage />;
}
```

### Architectural Highlights in This Implementation

- **Strict Dependency Flow:** `Pages` import `Templates`, `Organisms`, `Molecules`, and `Atoms`. Low-level `Atoms` never import anything from higher layers, preventing circular dependencies.
- **Slot Composition:** `DashboardTemplate`, `Header`, and `ActionGroup` accept `children` or named JSX slots (`headerSlot`, `toolbarSlot`, `actions`) rather than brittle configuration props.
- **Testability Alignment:**
- **Atoms (`Button`, `Input`)** can be unit-tested in isolation for `isDisabled` and ARIA attributes.
- **Organisms (`UserProfileCard`)** can be rendered directly in Storybook with mock JSON objects without mocking network requests.
- **Pages (`TeamDirectoryPage`)** can be integration-tested end-to-end by mocking `fetchTeamMembers`.
