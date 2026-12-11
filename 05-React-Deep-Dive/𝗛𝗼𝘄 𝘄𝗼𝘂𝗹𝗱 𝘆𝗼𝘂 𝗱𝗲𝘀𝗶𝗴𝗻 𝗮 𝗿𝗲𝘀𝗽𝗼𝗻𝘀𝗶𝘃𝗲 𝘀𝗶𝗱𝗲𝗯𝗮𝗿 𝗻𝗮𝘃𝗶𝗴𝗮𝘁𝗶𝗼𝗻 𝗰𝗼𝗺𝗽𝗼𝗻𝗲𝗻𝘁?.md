𝟯. 𝗛𝗼𝘄 𝘄𝗼𝘂𝗹𝗱 𝘆𝗼𝘂 𝗱𝗲𝘀𝗶𝗴𝗻 𝗮 𝗿𝗲𝘀𝗽𝗼𝗻𝘀𝗶𝘃𝗲 𝘀𝗶𝗱𝗲𝗯𝗮𝗿 𝗻𝗮𝘃𝗶𝗴𝗮𝘁𝗶𝗼𝗻 𝗰𝗼𝗺𝗽𝗼𝗻𝗲𝗻𝘁?

- Explain your strategy for mobile vs desktop responsiveness and conditional rendering.
- How would you handle submenu toggling, animations, and route linking?

Designing a responsive, production-ready sidebar navigation component (like those found in modern dashboards or SaaS products) requires addressing **mobile vs. desktop layout shifts, accessible submenu toggling, smooth CSS/framer-motion animations, and active route highlighting**.

Below is a complete System Design and Low-Level Design (LLD) breakdown, followed by a full production TypeScript and React implementation.

---

# 1. Responsiveness Strategy & Architecture

```text
 ┌────────────────────────────────────────────────────────────────────────┐
 │                              VIEWPORT                                  │
 ├────────────────────────────────────┬───────────────────────────────────┤
 │        DESKTOP (≥ 768px)           │           MOBILE (< 768px)        │
 ├────────────────────────────────────┼───────────────────────────────────┤
 │ • Fixed/Sticky Sidebar             │ • Off-canvas Sliding Drawer       │
 │ • Expanded (250px) OR              │ • Triggered via Hamburger Button  │
 │   Collapsed Icon-Only (64px)       │ • Rendered via React Portal       │
 │ • Permanent DOM Presence           │ • Backdrop overlay dims background│
 └────────────────────────────────────┴───────────────────────────────────┘

```

### Key Architectural Decisions

1. **Avoid Conditional Rendering for Layout Shifts:**

- **Anti-Pattern:** Using JS window-resize listeners (`window.innerWidth < 768`) to conditionally unmount the desktop sidebar and mount the mobile drawer causes layout thrashing and hydrations bugs in Server-Side Rendering (SSR) frameworks like Next.js.

- **Best Practice:** Keep the same DOM structure and toggle layout states using **CSS Media Queries** and **CSS Variables** or utility classes (e.g., Tailwind `md:block hidden`).

1. **Mobile Overlay via React Portals:**
When open on mobile screens, render the sidebar backdrop and off-canvas drawer via `createPortal(..., document.body)` so `z-index` stacking contexts or `overflow: hidden` rules on parent layout containers never clip the mobile navigation drawer.
2. **Accessibility (a11y) & Keyboard Navigation:**

- Use `<nav>` semantic markup.

- Bind `aria-expanded` and `aria-controls` to collapsible submenus.
- Close the mobile drawer on `Escape` key press or when the user navigates to a new route.

---

# 2. Complete Implementation (TypeScript, React & CSS)

### Step 1: Types & Navigation Config (`sidebar.types.ts`)

```typescript
export interface NavItem {
  id: string;
  label: string;
  icon?: string;
  path?: string;
  children?: NavItem[]; // Submenu items
}

export interface SidebarProps {
  navConfig: NavItem[];
  activePath: string;
  onNavigate: (path: string) => void;
}

```

---

### Step 2: Recursive Sidebar Item Component (`SidebarItem.tsx`)

Handles recursive rendering of multi-level submenus, collapse animations, and active state route matching.

```tsx
import React, { useState, useEffect } from 'react';
import { NavItem } from './sidebar.types';

interface SidebarItemProps {
  item: NavItem;
  activePath: string;
  onNavigate: (path: string) => void;
  isSidebarCollapsed: boolean;
  depth?: number;
}

export const SidebarItem: React.FC<SidebarItemProps> = ({
  item,
  activePath,
  onNavigate,
  isSidebarCollapsed,
  depth = 0,
}) => {
  const hasChildren = Boolean(item.children && item.children.length > 0);
  
  // Check if current path or any nested child path matches active route
  const isChildActive = (nodes?: NavItem[]): boolean => {
    if (!nodes) return false;
    return nodes.some((child) => child.path === activePath || isChildActive(child.children));
  };

  const isActive = item.path === activePath;
  const isParentOfActive = isChildActive(item.children);

  // Auto-expand submenu if a child route is active
  const [isOpen, setIsOpen] = useState<boolean>(isParentOfActive);

  useEffect(() => {
    if (isParentOfActive) {
      setIsOpen(true);
    }
  }, [isParentOfActive, activePath]);

  const handleClick = () => {
    if (hasChildren) {
      // Toggle submenu open/close if icon-only mode is inactive
      if (!isSidebarCollapsed) {
        setIsOpen((prev) => !prev);
      }
    } else if (item.path) {
      onNavigate(item.path);
    }
  };

  return (
    <li className="sidebar-item-container">
      <button
        onClick={handleClick}
        className={`sidebar-link ${isActive ? 'active' : ''} ${isParentOfActive ? 'child-active' : ''}`}
        style={{ paddingLeft: `${depth * 16 + 12}px` }}
        aria-expanded={hasChildren ? isOpen : undefined}
      >
        <span className="sidebar-icon">{item.icon || '•'}</span>
        
        {/* Hide label text when sidebar is in collapsed icon-only mode */}
        {!isSidebarCollapsed && (
          <span className="sidebar-label">{item.label}</span>
        )}

        {hasChildren && !isSidebarCollapsed && (
          <span className={`sidebar-arrow ${isOpen ? 'open' : ''}`}>
            ▾
          </span>
        )}
      </button>

      {/* SUBMENU ANIMATED TOGGLE */}
      {hasChildren && !isSidebarCollapsed && (
        <div className={`submenu-wrapper ${isOpen ? 'expanded' : 'collapsed'}`}>
          <ul className="submenu-list">
            {item.children!.map((child) => (
              <SidebarItem
                key={child.id}
                item={child}
                activePath={activePath}
                onNavigate={onNavigate}
                isSidebarCollapsed={isSidebarCollapsed}
                depth={depth + 1}
              />
            ))}
          </ul>
        </div>
      )}
    </li>
  );
};

```

---

### Step 3: Main Responsive Sidebar Component (`Sidebar.tsx`)

Combines Desktop Collapsible Sidebar and Mobile Off-Canvas Drawer with Backdrop Portal.

```tsx
import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { SidebarProps } from './sidebar.types';
import { SidebarItem } from './SidebarItem';

export const ResponsiveSidebar: React.FC<SidebarProps> = ({
  navConfig,
  activePath,
  onNavigate,
}) => {
  // State for Desktop Sidebar Collapse (Expanded: 250px vs Collapsed: 64px)
  const [isDesktopCollapsed, setIsDesktopCollapsed] = useState(false);

  // State for Mobile Drawer Open/Close
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  // Close mobile drawer on route change
  const handleNavigate = (path: string) => {
    onNavigate(path);
    setIsMobileOpen(false);
  };

  // Close mobile drawer when pressing ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isMobileOpen) {
        setIsMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMobileOpen]);

  const sidebarContent = (
    <aside
      className={`sidebar-root ${
        isDesktopCollapsed ? 'desktop-collapsed' : 'desktop-expanded'
      } ${isMobileOpen ? 'mobile-open' : ''}`}
    >
      {/* Header / Brand Logo */}
      <div className="sidebar-header">
        {!isDesktopCollapsed && <span className="brand-title">Dashboard</span>}
        <button
          className="collapse-toggle-btn desktop-only"
          onClick={() => setIsDesktopCollapsed(!isDesktopCollapsed)}
          aria-label="Toggle Sidebar Collapse"
        >
          {isDesktopCollapsed ? '➔' : ''}
        </button>
      </div>

      {/* Navigation List */}
      <nav className="sidebar-nav">
        <ul>
          {navConfig.map((item) => (
            <SidebarItem
              key={item.id}
              item={item}
              activePath={activePath}
              onNavigate={handleNavigate}
              isSidebarCollapsed={isDesktopCollapsed}
            />
          ))}
        </ul>
      </nav>
    </aside>
  );

  return (
    <>
      {/* Mobile Top Navigation Bar with Hamburger Toggle */}
      <header className="mobile-header mobile-only">
        <button
          className="hamburger-btn"
          onClick={() => setIsMobileOpen(true)}
          aria-label="Open Navigation Menu"
        >
          ☰
        </button>
        <span className="brand-title">Dashboard</span>
      </header>

      {/* Main Sidebar Render */}
      <div className="sidebar-wrapper">
        {sidebarContent}

        {/* Mobile Backdrop Overlay (Rendered via Portal) */}
        {isMobileOpen &&
          createPortal(
            <div
              className="mobile-backdrop mobile-only"
              onClick={() => setIsMobileOpen(false)}
              aria-hidden="true"
            />,
            document.body
          )}
      </div>
    </>
  );
};

```

---

### Step 4: CSS Styles & Smooth Animations (`sidebar.css`)

Handles CSS variables, layout transitions, CSS grid auto-height animations for submenus, and mobile media queries.

```css
:root {
  --sidebar-width-expanded: 250px;
  --sidebar-width-collapsed: 64px;
  --sidebar-bg: #1e293b;
  --sidebar-text: #94a3b8;
  --sidebar-hover: #334155;
  --sidebar-active: #3b82f6;
  --transition-speed: 0.3s;
}

/* Base Desktop Styles */
.sidebar-root {
  position: fixed;
  top: 0;
  left: 0;
  height: 100vh;
  background-color: var(--sidebar-bg);
  color: var(--sidebar-text);
  display: flex;
  flex-direction: column;
  transition: width var(--transition-speed) ease;
  z-index: 100;
}

.sidebar-root.desktop-expanded {
  width: var(--sidebar-width-expanded);
}

.sidebar-root.desktop-collapsed {
  width: var(--sidebar-width-collapsed);
}

.sidebar-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px;
  height: 64px;
  border-bottom: 1px solid #334155;
}

.sidebar-nav {
  flex: 1;
  overflow-y: auto;
  padding: 12px 0;
}

.sidebar-nav ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

/* Nav Link Styling */
.sidebar-link {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 16px;
  background: none;
  border: none;
  color: var(--sidebar-text);
  font-size: 14px;
  cursor: pointer;
  text-align: left;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.sidebar-link:hover {
  background-color: var(--sidebar-hover);
  color: #fff;
}

.sidebar-link.active {
  background-color: var(--sidebar-active);
  color: #fff;
  font-weight: 600;
}

.sidebar-arrow {
  margin-left: auto;
  transition: transform 0.2s ease;
}

.sidebar-arrow.open {
  transform: rotate(180deg);
}

/* Smooth Submenu CSS Grid Height Animation */
.submenu-wrapper {
  display: grid;
  transition: grid-template-rows var(--transition-speed) ease;
}

.submenu-wrapper.collapsed {
  grid-template-rows: 0fr;
}

.submenu-wrapper.expanded {
  grid-template-rows: 1fr;
}

.submenu-list {
  overflow: hidden;
}

/* Responsive Media Queries */
@media (min-width: 768px) {
  .mobile-only {
    display: none !important;
  }
}

@media (max-width: 767px) {
  .desktop-only {
    display: none !important;
  }

  .sidebar-root {
    transform: translateX(-100%);
    width: var(--sidebar-width-expanded) !important;
    transition: transform var(--transition-speed) ease;
  }

  .sidebar-root.mobile-open {
    transform: translateX(0);
  }

  .mobile-header {
    display: flex;
    align-items: center;
    gap: 12px;
    height: 56px;
    padding: 0 16px;
    background-color: var(--sidebar-bg);
    color: #fff;
  }

  .mobile-backdrop {
    position: fixed;
    inset: 0;
    background-color: rgba(0, 0, 0, 0.5);
    z-index: 99;
  }
}

```

---

# 3. Usage Example Configuration

```tsx
import React, { useState } from 'react';
import { ResponsiveSidebar } from './Sidebar';
import { NavItem } from './sidebar.types';

const navigationConfig: NavItem[] = [
  { id: '1', label: 'Dashboard', icon: '📊', path: '/dashboard' },
  {
    id: '2',
    label: 'Analytics',
    icon: '📈',
    children: [
      { id: '2-1', label: 'Overview', path: '/analytics/overview' },
      { id: '2-2', label: 'Real-Time', path: '/analytics/realtime' },
    ],
  },
  {
    id: '3',
    label: 'Settings',
    icon: '⚙️',
    children: [
      { id: '3-1', label: 'Profile', path: '/settings/profile' },
      { id: '3-2', label: 'Security', path: '/settings/security' },
    ],
  },
];

export const App = () => {
  const [activePath, setActivePath] = useState('/analytics/overview');

  return (
    <div className="app-container">
      <ResponsiveSidebar
        navConfig={navigationConfig}
        activePath={activePath}
        onNavigate={(path) => setActivePath(path)}
      />
      <main className="main-content" style={{ marginLeft: '250px', padding: '24px' }}>
        <h1>Active Route: {activePath}</h1>
      </main>
    </div>
  );
};

```

---

# Key Interview Takeaways

1. **Zero Layout Shift (CLS):** Media queries shift the sidebar off-screen on mobile viewports without forcing React to unmount component trees.
2. **Smooth Collapsible Submenus:** Uses the CSS Grid `grid-template-rows: 0fr` to `1fr` transition trick, avoiding fixed `max-height` hacks for dynamic heights.
3. **Route Auto-Expand:** The `useEffect` hook inspects child routes and automatically expands parent submenus when navigating directly to a deep URL path.
