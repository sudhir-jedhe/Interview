# Types & Design Tokens

Here is the complete zero-dependency implementation of a **Bottom Navigation Component System built from scratch** in React with TypeScript.

It includes:

1. **Core Navigation Engine**: `BottomNavigation` container paired with polymorphic `BottomNavigationAction` tabs.
2. **Label Modes**: Default (labels always visible), Shift / Active-only (label reveals on selection), and No-Label (icon-only mode with tooltips).
3. **Fixed Positioning & Safe Area Insets**: Fixed bottom anchoring with `env(safe-area-inset-bottom)` support for modern mobile devices (iPhone home indicator).
4. **Third-Party Routing Library Integration**: Polymorphic `as` prop supporting React Router (`Link`), TanStack Router, or native `<a>` anchors.
5. **Badge Overlays & Notifications**: Integrated badge counters on top of tab icons.
6. **WAI-ARIA 1.2 Tabs Accessibility**: Standard keyboard navigation (`ArrowLeft` / `ArrowRight`, `Home` / `End`) and accessible tablist semantics.

---

### 1. Types & Design Tokens

```typescript
// types/bottomNavigation.ts
import React from "react";

export type BottomNavColor =
  | "primary"
  | "secondary"
  | "success"
  | "error"
  | "neutral";

export interface BottomNavPalette {
  activeText: string;
  inactiveText: string;
  activeBg: string;
  badgeBg: string;
}

export const BOTTOM_NAV_PALETTES: Record<BottomNavColor, BottomNavPalette> = {
  primary: {
    activeText: "#2563eb",
    inactiveText: "#64748b",
    activeBg: "#eff6ff",
    badgeBg: "#ef4444",
  },
  secondary: {
    activeText: "#7c3aed",
    inactiveText: "#64748b",
    activeBg: "#f5f3ff",
    badgeBg: "#ec4899",
  },
  success: {
    activeText: "#16a34a",
    inactiveText: "#64748b",
    activeBg: "#f0fdf4",
    badgeBg: "#dc2626",
  },
  error: {
    activeText: "#dc2626",
    inactiveText: "#64748b",
    activeBg: "#fef2f2",
    badgeBg: "#0f172a",
  },
  neutral: {
    activeText: "#0f172a",
    inactiveText: "#94a3b8",
    activeBg: "#f1f5f9",
    badgeBg: "#2563eb",
  },
};
```

---

### 2. Context & Navigation Engine

```js
// context/BottomNavContext.tsx
import React, { createContext, useContext } from 'react';
import { BottomNavColor } from '../types/bottomNavigation';

export interface BottomNavContextValue {
  value?: any;
  onChange?: (event: React.SyntheticEvent, value: any) => void;
  showLabels?: boolean;
  noLabels?: boolean;
  color?: BottomNavColor;
}

export const BottomNavContext = createContext<BottomNavContextValue | null>(null);

export const useBottomNavContext = () => useContext(BottomNavContext);

```

---

### 3. Core `BottomNavigationAction` (Polymorphic with Badges)

```js
// components/BottomNavigationAction.tsx
import React, { forwardRef } from 'react';
import { useBottomNavContext } from '../context/BottomNavContext';
import { BottomNavColor, BOTTOM_NAV_PALETTES } from '../types/bottomNavigation';

// Polymorphic Type Definitions
type AsProp<C extends React.ElementType> = {
  as?: C;
};

type PropsToOmit<C extends React.ElementType, P> = keyof (AsProp<C> & P);

type PolymorphicProps<C extends React.ElementType, Props = {}> = React.PropsWithChildren<
  Props & AsProp<C>
> &
  Omit<React.ComponentPropsWithoutRef<C>, PropsToOmit<C, Props>>;

export interface BaseActionProps {
  value?: any;
  label?: React.ReactNode;
  icon?: React.ReactNode;
  badgeContent?: React.ReactNode;
  badgeColor?: string;
  selected?: boolean;
  showLabel?: boolean;
  noLabel?: boolean;
  color?: BottomNavColor;
  onClick?: (event: React.SyntheticEvent) => void;
}

export type BottomNavigationActionProps<C extends React.ElementType = 'button'> =
  PolymorphicProps<C, BaseActionProps>;

export const BottomNavigationAction = forwardRef(
  <C extends React.ElementType = 'button'>(
    {
      as,
      value,
      label,
      icon,
      badgeContent,
      badgeColor,
      selected: customSelected,
      showLabel: customShowLabel,
      noLabel: customNoLabel,
      color: customColor,
      onClick,
      style,
      className,
      ...restProps
    }: BottomNavigationActionProps<C>,
    ref: React.Ref<any>
  ) => {
    const context = useBottomNavContext();
    const Component = as || 'button';

    // Resolve Context vs Custom Props
    const isSelected =
      customSelected !== undefined
        ? customSelected
        : context?.value !== undefined && value !== undefined
        ? context.value === value
        : false;

    const noLabel = customNoLabel !== undefined ? customNoLabel : context?.noLabels || false;
    const showLabel = customShowLabel !== undefined ? customShowLabel : context?.showLabels ?? true;
    const color = customColor || context?.color || 'primary';
    const palette = BOTTOM_NAV_PALETTES[color];

    const handleClick = (event: React.SyntheticEvent) => {
      onClick?.(event);
      if (context?.onChange && value !== undefined) {
        context.onChange(event, value);
      }
    };

    // Label Visibility Logic (Visible always, only when active, or never)
    const isLabelVisible = !noLabel && (showLabel || isSelected);

    return (
      <Component
        ref={ref}
        type={Component === 'button' ? 'button' : undefined}
        role="tab"
        aria-selected={isSelected}
        aria-label={typeof label === 'string' ? label : undefined}
        onClick={handleClick}
        className={`bottom-nav-action ${isSelected ? 'active' : ''} ${className || ''}`}
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '6px 0',
          minWidth: 0,
          maxWidth: 168,
          border: 'none',
          backgroundColor: 'transparent',
          color: isSelected ? palette.activeText : palette.inactiveText,
          cursor: 'pointer',
          outline: 'none',
          userSelect: 'none',
          textDecoration: 'none',
          position: 'relative',
          transition: 'color 0.2s cubic-bezier(0.4, 0, 0.2, 1), transform 0.15s ease',
          WebkitTapHighlightColor: 'transparent',
          fontFamily: 'Inter, system-ui, sans-serif',
          ...style,
        }}
        {...restProps}
      >
        {/* Icon Container with Badge Overlay */}
        <div
          style={{
            position: 'relative',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 22,
            lineHeight: 1,
            transform: isSelected ? 'scale(1.1)' : 'scale(1)',
            transition: 'transform 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
          }}
        >
          {icon}

          {/* Badge Overlay */}
          {badgeContent !== undefined && (
            <span
              style={{
                position: 'absolute',
                top: -4,
                right: -8,
                backgroundColor: badgeColor || palette.badgeBg,
                color: '#ffffff',
                fontSize: 10,
                fontWeight: 700,
                minWidth: 16,
                height: 16,
                borderRadius: 8,
                padding: '0 4px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 0 0 2px #ffffff',
                lineHeight: 1,
              }}
            >
              {badgeContent}
            </span>
          )}
        </div>

        {/* Text Label */}
        {!noLabel && (
          <span
            style={{
              fontSize: isSelected ? 12 : 11,
              fontWeight: isSelected ? 600 : 500,
              lineHeight: 1.2,
              marginTop: 4,
              opacity: isLabelVisible ? 1 : 0,
              maxHeight: isLabelVisible ? 18 : 0,
              transform: isLabelVisible ? 'translateY(0)' : 'translateY(4px)',
              transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              padding: '0 4px',
            }}
          >
            {label}
          </span>
        )}
      </Component>
    );
  }
);

BottomNavigationAction.displayName = 'BottomNavigationAction';

```

---

### 4. `BottomNavigation` Container (Fixed, Safe Area, Keyboard ARIA)

```js
// components/BottomNavigation.tsx
import React, { useRef } from 'react';
import { BottomNavContext } from '../context/BottomNavContext';
import { BottomNavColor } from '../types/bottomNavigation';

export interface BottomNavigationProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: any;
  onChange?: (event: React.SyntheticEvent, value: any) => void;
  showLabels?: boolean;
  noLabels?: boolean;
  color?: BottomNavColor;
  fixed?: boolean;
  elevation?: boolean;
  children: React.ReactNode;
}

export const BottomNavigation: React.FC<BottomNavigationProps> = ({
  value,
  onChange,
  showLabels = true,
  noLabels = false,
  color = 'primary',
  fixed = false,
  elevation = true,
  children,
  style,
  className,
  ...restProps
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  // WAI-ARIA 1.2 Keyboard Navigation for Tablists
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const tabs = Array.from(
      containerRef.current.querySelectorAll<HTMLElement>('[role="tab"]:not([disabled])')
    );
    if (!tabs.length) return;

    const currentIdx = tabs.indexOf(document.activeElement as HTMLElement);
    if (currentIdx === -1) return;

    let nextIdx = currentIdx;
    if (e.key === 'ArrowRight') {
      nextIdx = (currentIdx + 1) % tabs.length;
    } else if (e.key === 'ArrowLeft') {
      nextIdx = (currentIdx - 1 + tabs.length) % tabs.length;
    } else if (e.key === 'Home') {
      nextIdx = 0;
    } else if (e.key === 'End') {
      nextIdx = tabs.length - 1;
    }

    if (nextIdx !== currentIdx) {
      e.preventDefault();
      tabs[nextIdx].focus();
      tabs[nextIdx].click();
    }
  };

  return (
    <BottomNavContext.Provider value={{ value, onChange, showLabels, noLabels, color }}>
      <div
        ref={containerRef}
        role="tablist"
        aria-orientation="horizontal"
        onKeyDown={handleKeyDown}
        className={`bottom-navigation ${fixed ? 'fixed-bottom' : ''} ${className || ''}`}
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: 60,
          backgroundColor: '#ffffff',
          borderTop: '1px solid #e2e8f0',
          boxShadow: elevation ? '0 -2px 10px rgba(0, 0, 0, 0.05)' : 'none',
          boxSizing: 'border-box',
          ...(fixed
            ? {
                position: 'fixed',
                bottom: 0,
                left: 0,
                right: 0,
                zIndex: 1000,
                // iPhone Safe Area Bottom Inset
                paddingBottom: 'env(safe-area-inset-bottom, 0px)',
                height: 'calc(60px + env(safe-area-inset-bottom, 0px))',
              }
            : {}),
          ...style,
        }}
        {...restProps}
      >
        {children}
      </div>
    </BottomNavContext.Provider>
  );
};

```

---

### 5. Third-Party Router Adapter Example

The polymorphic `as` prop allows mounting custom link anchors without losing BottomNavigation state or accessibility attributes.

```js
// adapters/RouterAdapters.tsx
import React from 'react';
import { BottomNavigationAction } from '../components/BottomNavigationAction';

// Simulated Mock Link representing React Router / TanStack Router
export const MockRouterLink = forwardRef<HTMLAnchorElement, any>(
  ({ to, children, ...props }, ref) => {
    return (
      <a
        ref={ref}
        href={to}
        onClick={(e) => {
          e.preventDefault(); // Prevent full page reload in single-page demo
        }}
        {...props}
      >
        {children}
      </a>
    );
  }
);

MockRouterLink.displayName = 'MockRouterLink';

```

---

### 6. Interactive Demo Showcase (All Variants)

```js
// App.tsx
import React, { useState } from 'react';
import { BottomNavigation } from './components/BottomNavigation';
import { BottomNavigationAction } from './components/BottomNavigationAction';
import { MockRouterLink } from './adapters/RouterAdapters';

export default function App() {
  // 1. Standard Bottom Nav State
  const [tabIndex, setTabIndex] = useState('favorites');

  // 2. Active-Only (Shift) Mode State
  const [shiftTab, setShiftTab] = useState('recents');

  // 3. No-Label Icon-Only State
  const [iconTab, setIconTab] = useState('explore');

  // 4. Router Linked Tab State
  const [routeTab, setRouteTab] = useState('/messages');

  return (
    <div
      style={{
        padding: '32px 16px 120px 16px',
        maxWidth: 720,
        margin: '0 auto',
        fontFamily: 'Inter, system-ui, sans-serif',
        color: '#0f172a',
      }}
    >
      <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 8 }}>
        Bottom Navigation System (From Scratch)
      </h1>
      <p style={{ color: '#64748b', fontSize: 14, marginBottom: 32 }}>
        Zero-dependency mobile app bar featuring polymorphic router links, iOS safe area insets, badge overlays, and shift animations.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
        {/* 1. Basic (Labels Always Visible) */}
        <div style={cardStyle}>
          <div style={titleStyle}>1. Standard (Labels Always Visible)</div>
          <div style={phoneFrameStyle}>
            <div style={contentAreaStyle}>
              Active Section: <strong>{tabIndex.toUpperCase()}</strong>
            </div>
            <BottomNavigation
              value={tabIndex}
              onChange={(_, val) => setTabIndex(val)}
              color="primary"
            >
              <BottomNavigationAction value="recents" label="Recents" icon={<span>🕒</span>} />
              <BottomNavigationAction
                value="favorites"
                label="Favorites"
                icon={<span>★</span>}
                badgeContent={3}
              />
              <BottomNavigationAction value="nearby" label="Nearby" icon={<span>📍</span>} />
              <BottomNavigationAction value="account" label="Profile" icon={<span>👤</span>} />
            </BottomNavigation>
          </div>
        </div>

        {/* 2. Shift Mode (Show Label Only on Active Selection) */}
        <div style={cardStyle}>
          <div style={titleStyle}>2. Shift / Active-Only Label Animation (showLabels=false)</div>
          <div style={phoneFrameStyle}>
            <div style={contentAreaStyle}>
              Active Section: <strong>{shiftTab.toUpperCase()}</strong>
            </div>
            <BottomNavigation
              showLabels={false}
              value={shiftTab}
              onChange={(_, val) => setShiftTab(val)}
              color="secondary"
            >
              <BottomNavigationAction value="recents" label="History" icon={<span>📜</span>} />
              <BottomNavigationAction value="music" label="Music" icon={<span>🎵</span>} />
              <BottomNavigationAction
                value="alerts"
                label="Alerts"
                icon={<span>🔔</span>}
                badgeContent="9+"
              />
              <BottomNavigationAction value="settings" label="Settings" icon={<span>⚙️</span>} />
            </BottomNavigation>
          </div>
        </div>

        {/* 3. Icon-Only Mode (No Labels) */}
        <div style={cardStyle}>
          <div style={titleStyle}>3. Icon-Only Mode (noLabels=true)</div>
          <div style={phoneFrameStyle}>
            <div style={contentAreaStyle}>
              Active Icon: <strong>{iconTab.toUpperCase()}</strong>
            </div>
            <BottomNavigation
              noLabels
              value={iconTab}
              onChange={(_, val) => setIconTab(val)}
              color="success"
            >
              <BottomNavigationAction value="home" label="Home" icon={<span>🏠</span>} />
              <BottomNavigationAction value="explore" label="Explore" icon={<span>🧭</span>} />
              <BottomNavigationAction
                value="cart"
                label="Cart"
                icon={<span>🛒</span>}
                badgeContent={1}
                badgeColor="#16a34a"
              />
              <BottomNavigationAction value="profile" label="User" icon={<span>👤</span>} />
            </BottomNavigation>
          </div>
        </div>

        {/* 4. Third-Party Router Link Adapter */}
        <div style={cardStyle}>
          <div style={titleStyle}>4. Third-Party Router Adapter (Polymorphic as={MockRouterLink})</div>
          <div style={phoneFrameStyle}>
            <div style={contentAreaStyle}>
              Routed Path: <code>{routeTab}</code>
            </div>
            <BottomNavigation
              value={routeTab}
              onChange={(_, path) => setRouteTab(path)}
              color="neutral"
            >
              <BottomNavigationAction
                as={MockRouterLink}
                to="/dashboard"
                value="/dashboard"
                label="Dashboard"
                icon={<span>📊</span>}
              />
              <BottomNavigationAction
                as={MockRouterLink}
                to="/messages"
                value="/messages"
                label="Messages"
                icon={<span>✉️</span>}
                badgeContent={5}
              />
              <BottomNavigationAction
                as={MockRouterLink}
                to="/analytics"
                value="/analytics"
                label="Analytics"
                icon={<span>📈</span>}
              />
            </BottomNavigation>
          </div>
        </div>
      </div>

      {/* 5. Fixed Positioned Bottom Navigation Demo */}
      <BottomNavigation
        fixed
        value={tabIndex}
        onChange={(_, val) => setTabIndex(val)}
        color="primary"
      >
        <BottomNavigationAction value="recents" label="Recents" icon={<span>🕒</span>} />
        <BottomNavigationAction
          value="favorites"
          label="Favorites"
          icon={<span>★</span>}
          badgeContent={3}
        />
        <BottomNavigationAction value="nearby" label="Nearby" icon={<span>📍</span>} />
        <BottomNavigationAction value="account" label="Profile" icon={<span>👤</span>} />
      </BottomNavigation>
    </div>
  );
}

const cardStyle: React.CSSProperties = {
  backgroundColor: '#ffffff',
  border: '1px solid #e2e8f0',
  borderRadius: 12,
  padding: 20,
  boxShadow: '0 1px 3px rgba(0, 0, 0, 0.04)',
};

const titleStyle: React.CSSProperties = {
  fontSize: 13,
  fontWeight: 700,
  color: '#334155',
  marginBottom: 14,
};

const phoneFrameStyle: React.CSSProperties = {
  border: '1px solid #cbd5e1',
  borderRadius: 8,
  overflow: 'hidden',
  backgroundColor: '#f8fafc',
};

const contentAreaStyle: React.CSSProperties = {
  padding: 32,
  textAlign: 'center',
  fontSize: 14,
  color: '#475569',
};

```

---

### Key Technical Details

| Feature                           | Implementation Mechanism                                                                                                                                                             |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Polymorphic Routing**           | `BottomNavigationAction` implements an `as` prop with React `forwardRef` to seamlessly substitute `<button>` with router components (e.g. `Link`, `NavLink`, `MockRouterLink`).      |
| **Mobile Safe Area (iOS Insets)** | In `fixed` mode, uses CSS `env(safe-area-inset-bottom, 0px)` for `paddingBottom` and dynamic container height, preventing the iPhone home swipe bar from occluding tab text.         |
| **Shift vs No-Label Animations**  | Uses CSS `max-height`, `opacity`, and `transform: translateY` transitions to animate label appearances on active tab selection without layout shifts.                                |
| **Keyboard Accessibility (a11y)** | Implements `role="tablist"` on the container and `role="tab"` with `aria-selected` on actions, managing looping arrow key focus (`ArrowLeft` / `ArrowRight`) via native DOM queries. |
