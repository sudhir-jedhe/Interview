# Types & Headless Context Engine

Here is the complete, zero-dependency, production-ready **Tabs Component System built from scratch** in React and TypeScript.

This covers:

1. **Core Architecture**: `Tabs`, `Tab`, `TabPanel`, `TabContext`, and `TabList`.
2. **Layout & Alignment**: Fixed, Full-Width, Centered, Vertical, and Wrapped Multi-Line Labels.
3. **Scrollable Tabs**: Smooth scroll container with Automatic, Forced, and Prevented scroll chevron buttons.
4. **Icons & Positioning**: Top, Bottom, Start, and End icon placements.
5. **Theme Colors, Disabled States, and Custom Indicators**: Dynamic sliding underline/pill indicator computed via DOM rects.
6. **Third-Party Router Integration**: Polymorphic `as` prop supporting React Router / TanStack Router links.
7. **WAI-ARIA 1.2 Tabs Spec**: `role="tablist"`, `role="tab"`, `role="tabpanel"`, `aria-selected`, `aria-controls`, and circular roving keyboard traversal (`ArrowLeft`/`ArrowRight` or `ArrowUp`/`ArrowDown`, `Home`, `End`).

---

### 1. Types & Headless Context Engine

```js
// types/tabs.ts
import React from 'react';

export type TabsOrientation = 'horizontal' | 'vertical';
export type TabsVariant = 'standard' | 'scrollable' | 'fullWidth';
export type ScrollButtonsSetting = 'auto' | true | false;
export type TabIconPosition = 'top' | 'bottom' | 'start' | 'end';
export type TabColor = 'primary' | 'secondary' | 'success' | 'error' | 'warning' | 'purple';

export interface TabsContextValue {
  value: any;
  onChange: (event: React.SyntheticEvent, value: any) => void;
  orientation: TabsOrientation;
  textColor: string;
  indicatorColor: string;
  registerTab: (val: any, el: HTMLButtonElement | null) => void;
  tabElements: Map<any, HTMLButtonElement>;
}

```

```js
// context/TabsContext.tsx
import React, { createContext, useContext } from "react";
import { TabsContextValue } from "../types/tabs";

export const TabsContext = (createContext < TabsContextValue) | (null > null);

export const useTabsContext = () => {
  const ctx = useContext(TabsContext);
  if (!ctx)
    throw new Error(
      "Tab components must be rendered within a <Tabs /> container.",
    );
  return ctx;
};
```

---

### 2. Core Tabs & Sliding Indicator Engine

```js
// components/Tabs.tsx
import React, { useState, useRef, useEffect, useCallback, useId } from 'react';
import { TabsContext } from '../context/TabsContext';
import {
  TabsOrientation,
  TabsVariant,
  ScrollButtonsSetting,
  TabColor,
} from '../types/tabs';

const COLOR_MAP: Record<TabColor, { text: string; indicator: string }> = {
  primary: { text: '#2563eb', indicator: '#2563eb' },
  secondary: { text: '#475569', indicator: '#475569' },
  success: { text: '#16a34a', indicator: '#16a34a' },
  error: { text: '#dc2626', indicator: '#dc2626' },
  warning: { text: '#d97706', indicator: '#d97706' },
  purple: { text: '#7c3aed', indicator: '#7c3aed' },
};

export interface TabsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'> {
  value: any;
  onChange: (event: React.SyntheticEvent, value: any) => void;
  orientation?: TabsOrientation;
  variant?: TabsVariant;
  centered?: boolean;
  scrollButtons?: ScrollButtonsSetting;
  color?: TabColor;
  customTextColor?: string;
  customIndicatorColor?: string;
  children: React.ReactNode;
}

export const Tabs: React.FC<TabsProps> = ({
  value,
  onChange,
  orientation = 'horizontal',
  variant = 'standard',
  centered = false,
  scrollButtons = 'auto',
  color = 'primary',
  customTextColor,
  customIndicatorColor,
  children,
  style,
  className,
  ...restProps
}) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const tabElementsRef = useRef<Map<any, HTMLButtonElement>>(new Map());
  const [indicatorStyle, setIndicatorStyle] = useState<React.CSSProperties>({ opacity: 0 });
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const isVertical = orientation === 'vertical';
  const isScrollable = variant === 'scrollable';
  const resolvedColor = COLOR_MAP[color] || COLOR_MAP.primary;
  const textColor = customTextColor || resolvedColor.text;
  const indicatorColor = customIndicatorColor || resolvedColor.indicator;

  const registerTab = useCallback((val: any, el: HTMLButtonElement | null) => {
    if (el) tabElementsRef.current.set(val, el);
    else tabElementsRef.current.delete(val);
  }, []);

  // Compute Active Tab Indicator Position
  const updateIndicator = useCallback(() => {
    const activeTabNode = tabElementsRef.current.get(value);
    const containerNode = scrollContainerRef.current;
    if (!activeTabNode || !containerNode) {
      setIndicatorStyle({ opacity: 0 });
      return;
    }

    const containerRect = containerNode.getBoundingClientRect();
    const tabRect = activeTabNode.getBoundingClientRect();

    if (isVertical) {
      const top = tabRect.top - containerRect.top + containerNode.scrollTop;
      setIndicatorStyle({
        top,
        height: tabRect.height,
        right: 0,
        width: 2.5,
        opacity: 1,
      });
    } else {
      const left = tabRect.left - containerRect.left + containerNode.scrollLeft;
      setIndicatorStyle({
        left,
        width: tabRect.width,
        bottom: 0,
        height: 2.5,
        opacity: 1,
      });
    }
  }, [value, isVertical]);

  // Update Scroll Button Visibilities
  const checkScrollability = useCallback(() => {
    if (!isScrollable || !scrollContainerRef.current || isVertical) return;
    const el = scrollContainerRef.current;
    setCanScrollLeft(el.scrollLeft > 1);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 1);
  }, [isScrollable, isVertical]);

  useEffect(() => {
    updateIndicator();
    checkScrollability();
    const handleResize = () => {
      updateIndicator();
      checkScrollability();
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [updateIndicator, checkScrollability]);

  // Scroll active tab into view
  useEffect(() => {
    const activeTab = tabElementsRef.current.get(value);
    if (activeTab && isScrollable && scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const cRect = container.getBoundingClientRect();
      const tRect = activeTab.getBoundingClientRect();

      if (tRect.left < cRect.left) {
        container.scrollLeft -= cRect.left - tRect.left + 24;
      } else if (tRect.right > cRect.right) {
        container.scrollLeft += tRect.right - cRect.right + 24;
      }
    }
  }, [value, isScrollable]);

  const handleScroll = (dir: 'left' | 'right') => {
    if (!scrollContainerRef.current) return;
    const scrollAmount = 180;
    scrollContainerRef.current.scrollBy({
      left: dir === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  };

  // Keyboard navigation across tabs
  const handleKeyDown = (e: React.KeyboardEvent) => {
    const tabs = Array.from(tabElementsRef.current.values()).filter((t) => !t.disabled);
    const activeIndex = tabs.findIndex((t) => t === document.activeElement);
    if (activeIndex === -1) return;

    let nextIndex = activeIndex;

    if (isVertical) {
      if (e.key === 'ArrowDown') nextIndex = (activeIndex + 1) % tabs.length;
      else if (e.key === 'ArrowUp') nextIndex = (activeIndex - 1 + tabs.length) % tabs.length;
    } else {
      if (e.key === 'ArrowRight') nextIndex = (activeIndex + 1) % tabs.length;
      else if (e.key === 'ArrowLeft') nextIndex = (activeIndex - 1 + tabs.length) % tabs.length;
    }

    if (e.key === 'Home') nextIndex = 0;
    else if (e.key === 'End') nextIndex = tabs.length - 1;

    if (nextIndex !== activeIndex) {
      e.preventDefault();
      tabs[nextIndex].focus();
      tabs[nextIndex].click();
    }
  };

  const showLeftButton =
    isScrollable && !isVertical && (scrollButtons === true || (scrollButtons === 'auto' && canScrollLeft));
  const showRightButton =
    isScrollable && !isVertical && (scrollButtons === true || (scrollButtons === 'auto' && canScrollRight));

  return (
    <TabsContext.Provider
      value={{
        value,
        onChange,
        orientation,
        textColor,
        indicatorColor,
        registerTab,
        tabElements: tabElementsRef.current,
      }}
    >
      <div
        className={`tabs-root ${className || ''}`}
        style={{
          display: 'flex',
          alignItems: 'center',
          flexDirection: isVertical ? 'column' : 'row',
          position: 'relative',
          borderBottom: isVertical ? 'none' : '1px solid #e2e8f0',
          borderRight: isVertical ? '1px solid #e2e8f0' : 'none',
          fontFamily: 'Inter, system-ui, sans-serif',
          ...style,
        }}
        {...restProps}
      >
        {/* Left Scroll Button */}
        {showLeftButton && (
          <button
            type="button"
            aria-label="Scroll tabs left"
            disabled={!canScrollLeft}
            onClick={() => handleScroll('left')}
            style={scrollBtnStyle(!canScrollLeft)}
          >
            ‹
          </button>
        )}

        {/* Tab List Scroll Viewport */}
        <div
          ref={scrollContainerRef}
          role="tablist"
          aria-orientation={orientation}
          onKeyDown={handleKeyDown}
          onScroll={checkScrollability}
          style={{
            display: 'flex',
            flexDirection: isVertical ? 'column' : 'row',
            justifyContent: centered && !isVertical ? 'center' : 'flex-start',
            width: isVertical ? 'auto' : '100%',
            overflowX: isScrollable && !isVertical ? 'auto' : 'hidden',
            overflowY: isScrollable && isVertical ? 'auto' : 'hidden',
            position: 'relative',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
          }}
        >
          {children}

          {/* Animated Active Indicator */}
          <div
            className="tabs-indicator"
            style={{
              position: 'absolute',
              backgroundColor: indicatorColor,
              transition: 'all 0.22s cubic-bezier(0.4, 0, 0.2, 1)',
              zIndex: 1,
              ...indicatorStyle,
            }}
          />
        </div>

        {/* Right Scroll Button */}
        {showRightButton && (
          <button
            type="button"
            aria-label="Scroll tabs right"
            disabled={!canScrollRight}
            onClick={() => handleScroll('right')}
            style={scrollBtnStyle(!canScrollRight)}
          >
            ›
          </button>
        )}
      </div>
    </TabsContext.Provider>
  );
};

const scrollBtnStyle = (disabled: boolean): React.CSSProperties => ({
  background: 'none',
  border: 'none',
  fontSize: 20,
  fontWeight: 700,
  color: disabled ? '#cbd5e1' : '#475569',
  cursor: disabled ? 'not-allowed' : 'pointer',
  padding: '0 8px',
  height: '100%',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  outline: 'none',
  userSelect: 'none',
});

```

---

### 3. Core `Tab` Component (Polymorphic, Icons, Wrapped Labels)

```js
// components/Tab.tsx
import React, { forwardRef, useEffect, useRef } from 'react';
import { useTabsContext } from '../context/TabsContext';
import { TabIconPosition } from '../types/tabs';

type AsProp<C extends React.ElementType> = {
  as?: C;
};

type PropsToOmit<C extends React.ElementType, P> = keyof (AsProp<C> & P);

type PolymorphicProps<C extends React.ElementType, Props = {}> = React.PropsWithChildren<
  Props & AsProp<C>
> &
  Omit<React.ComponentPropsWithoutRef<C>, PropsToOmit<C, Props>>;

export interface BaseTabProps {
  value: any;
  label?: React.ReactNode;
  icon?: React.ReactNode;
  iconPosition?: TabIconPosition;
  disabled?: boolean;
  wrapped?: boolean;
  fullWidth?: boolean;
}

export type TabProps<C extends React.ElementType = 'button'> = PolymorphicProps<C, BaseTabProps>;

export const Tab = forwardRef(
  <C extends React.ElementType = 'button'>(
    {
      as,
      value,
      label,
      icon,
      iconPosition = 'top',
      disabled = false,
      wrapped = false,
      fullWidth = false,
      onClick,
      style,
      className,
      ...restProps
    }: TabProps<C>,
    ref: React.Ref<any>
  ) => {
    const Component = as || 'button';
    const { value: selectedValue, onChange, textColor, registerTab, orientation } = useTabsContext();
    const internalBtnRef = useRef<HTMLButtonElement | null>(null);

    const isSelected = selectedValue === value;
    const isVertical = orientation === 'vertical';

    const setRefs = (el: any) => {
      internalBtnRef.current = el;
      registerTab(value, el);
      if (typeof ref === 'function') ref(el);
      else if (ref) (ref as any).current = el;
    };

    const handleClick = (e: React.SyntheticEvent) => {
      if (disabled) return;
      onClick?.(e as any);
      onChange(e, value);
    };

    // Calculate Flex Direction for Icon Position
    const getFlexDirection = () => {
      switch (iconPosition) {
        case 'bottom':
          return 'column-reverse';
        case 'start':
          return 'row';
        case 'end':
          return 'row-reverse';
        case 'top':
        default:
          return 'column';
      }
    };

    return (
      <Component
        ref={setRefs}
        role="tab"
        id={`tab-${value}`}
        aria-selected={isSelected}
        aria-controls={`tabpanel-${value}`}
        tabIndex={isSelected ? 0 : -1}
        disabled={Component === 'button' ? disabled : undefined}
        aria-disabled={disabled}
        onClick={handleClick}
        className={`custom-tab ${isSelected ? 'active' : ''} ${className || ''}`}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: getFlexDirection(),
          gap: 6,
          flex: fullWidth && !isVertical ? '1 1 0px' : 'none',
          minWidth: isVertical ? 120 : 80,
          maxWidth: wrapped ? 160 : 'none',
          padding: '10px 16px',
          fontSize: '13px',
          fontWeight: isSelected ? 600 : 500,
          color: disabled ? '#94a3b8' : isSelected ? textColor : '#64748b',
          backgroundColor: 'transparent',
          border: 'none',
          cursor: disabled ? 'not-allowed' : 'pointer',
          outline: 'none',
          userSelect: 'none',
          textDecoration: 'none',
          whiteSpace: wrapped ? 'normal' : 'nowrap',
          textAlign: 'center',
          lineHeight: 1.3,
          boxSizing: 'border-box',
          transition: 'color 0.15s ease',
          ...style,
        }}
        {...restProps}
      >
        {icon && <span style={{ display: 'inline-flex', fontSize: 18 }}>{icon}</span>}
        {label && <span>{label}</span>}
      </Component>
    );
  }
);

Tab.displayName = 'Tab';

```

---

### 4. `TabPanel` & `TabContext` (Experimental Compound Pattern)

```js
// components/TabPanel.tsx
import React, { createContext, useContext } from 'react';

// --- Tab Context for Container Providers ---
interface StandaloneTabContextValue {
  value: any;
}
const StandaloneTabContext = createContext<StandaloneTabContextValue | null>(null);

export const TabContext: React.FC<{ value: any; children: React.ReactNode }> = ({
  value,
  children,
}) => {
  return (
    <StandaloneTabContext.Provider value={{ value }}>
      {children}
    </StandaloneTabContext.Provider>
  );
};

// --- TabPanel ---
export interface TabPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  value: any;
  currentValue?: any;
  children: React.ReactNode;
}

export const TabPanel: React.FC<TabPanelProps> = ({
  value,
  currentValue,
  children,
  style,
  className,
  ...restProps
}) => {
  const standaloneContext = useContext(StandaloneTabContext);
  const activeValue = currentValue !== undefined ? currentValue : standaloneContext?.value;
  const isSelected = activeValue === value;

  if (!isSelected) return null;

  return (
    <div
      role="tabpanel"
      id={`tabpanel-${value}`}
      aria-labelledby={`tab-${value}`}
      tabIndex={0}
      className={`tab-panel ${className || ''}`}
      style={{
        padding: '16px 4px',
        outline: 'none',
        fontFamily: 'Inter, system-ui, sans-serif',
        ...style,
      }}
      {...restProps}
    >
      {children}
    </div>
  );
};

```

---

### 5. Third-Party Router Adapter Example

```js
// adapters/RouterTabLink.tsx
import React, { forwardRef } from 'react';
import { Tab } from '../components/Tab';

// Simulated SPA router link element (React Router / TanStack Router mock)
export const MockRouterLink = forwardRef<HTMLAnchorElement, any>(
  ({ to, children, ...props }, ref) => (
    <a
      ref={ref}
      href={to}
      onClick={(e) => e.preventDefault()} // Suppress full page reload
      {...props}
    >
      {children}
    </a>
  )
);
MockRouterLink.displayName = 'MockRouterLink';

```

---

### 6. Interactive Demo Showcase (All Features)

```js
// App.tsx
import React, { useState } from 'react';
import { Tabs } from './components/Tabs';
import { Tab } from './components/Tab';
import { TabPanel } from './components/TabPanel';
import { MockRouterLink } from './adapters/RouterTabLink';

export default function App() {
  // 1. Basic Tabs
  const [basicTab, setBasicTab] = useState('one');

  // 2. Full Width & Centered
  const [fullTab, setFullTab] = useState('account');

  // 3. Scrollable Tabs (12 items)
  const [scrollTab, setScrollTab] = useState(1);

  // 4. Vertical Tabs
  const [verticalTab, setVerticalTab] = useState('general');

  // 5. Icons & Positions
  const [iconPosTab, setIconPosTab] = useState('music');

  // 6. Router Nav Tabs
  const [navPath, setNavPath] = useState('/dashboard');

  return (
    <div
      style={{
        padding: 32,
        maxWidth: 1040,
        margin: '0 auto',
        fontFamily: 'Inter, system-ui, sans-serif',
        color: '#0f172a',
      }}
    >
      <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 8 }}>
        Tabs Component System (From Scratch)
      </h1>
      <p style={{ color: '#64748b', fontSize: 14, marginBottom: 32 }}>
        Zero-dependency, accessible WAI-ARIA tabs suite featuring sliding indicators, smooth scrolling buttons, vertical layouts, wrapped labels, and router polymorphism.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 24 }}>
        {/* 1. Basic & Colors */}
        <div style={cardStyle}>
          <div style={titleStyle}>1. Basics, Colored Theme & Disabled Tab</div>
          <Tabs value={basicTab} onChange={(_, val) => setBasicTab(val)} color="purple">
            <Tab value="one" label="Overview" />
            <Tab value="two" label="Analytics" />
            <Tab value="three" label="Disabled" disabled />
            <Tab value="four" label="Billing" />
          </Tabs>

          <TabPanel value="one" currentValue={basicTab}>
            <div style={panelBodyStyle}>Overview Metric Details</div>
          </TabPanel>
          <TabPanel value="two" currentValue={basicTab}>
            <div style={panelBodyStyle}>Live Analytics Stream</div>
          </TabPanel>
          <TabPanel value="four" currentValue={basicTab}>
            <div style={panelBodyStyle}>Invoices & Usage</div>
          </TabPanel>
        </div>

        {/* 2. Full-Width & Wrapped Labels */}
        <div style={cardStyle}>
          <div style={titleStyle}>2. Full-Width & Wrapped Multi-Line Labels</div>
          <Tabs
            value={fullTab}
            onChange={(_, val) => setFullTab(val)}
            variant="fullWidth"
            color="success"
          >
            <Tab value="account" label="Account Security" wrapped />
            <Tab value="integrations" label="Third-Party Webhooks & APIs" wrapped />
            <Tab value="audit" label="Audit Logs" wrapped />
          </Tabs>

          <TabPanel value="account" currentValue={fullTab}>
            <div style={panelBodyStyle}>2FA & Active Sessions</div>
          </TabPanel>
          <TabPanel value="integrations" currentValue={fullTab}>
            <div style={panelBodyStyle}>Webhook Endpoints</div>
          </TabPanel>
          <TabPanel value="audit" currentValue={fullTab}>
            <div style={panelBodyStyle}>System Event History</div>
          </TabPanel>
        </div>

        {/* 3. Scrollable Tabs with Automatic Buttons */}
        <div style={cardStyle}>
          <div style={titleStyle}>3. Scrollable Tabs (Automatic Buttons)</div>
          <Tabs
            value={scrollTab}
            onChange={(_, val) => setScrollTab(val)}
            variant="scrollable"
            scrollButtons="auto"
            color="primary"
          >
            {Array.from({ length: 12 }, (_, i) => (
              <Tab key={i + 1} value={i + 1} label={`Category ${i + 1}`} />
            ))}
          </Tabs>
          <div style={{ marginTop: 12, fontSize: 13, color: '#475569' }}>
            Selected: <strong>Category {scrollTab}</strong>
          </div>
        </div>

        {/* 4. Icon Tabs with Multi-Axis Positions */}
        <div style={cardStyle}>
          <div style={titleStyle}>4. Icon Placements (Start, Top, End)</div>
          <Tabs
            value={iconPosTab}
            onChange={(_, val) => setIconPosTab(val)}
            color="error"
          >
            <Tab value="music" label="Music" icon={<span>🎵</span>} iconPosition="start" />
            <Tab value="photos" label="Photos" icon={<span>📸</span>} iconPosition="top" />
            <Tab value="favorites" label="Favorites" icon={<span>★</span>} iconPosition="end" />
          </Tabs>
        </div>

        {/* 5. Nav Tabs with Third-Party Router Adapter */}
        <div style={cardStyle}>
          <div style={titleStyle}>5. Nav Tabs (Polymorphic as={MockRouterLink})</div>
          <Tabs value={navPath} onChange={(_, path) => setNavPath(path)} color="primary">
            <Tab as={MockRouterLink} to="/dashboard" value="/dashboard" label="Dashboard" />
            <Tab as={MockRouterLink} to="/team" value="/team" label="Team Members" />
            <Tab as={MockRouterLink} to="/settings" value="/settings" label="Settings" />
          </Tabs>
          <div style={{ marginTop: 12, fontSize: 12, color: '#64748b' }}>
            Router Route: <code>{navPath}</code>
          </div>
        </div>

        {/* 6. Vertical Tabs */}
        <div style={{ ...cardStyle, gridColumn: '1 / -1' }}>
          <div style={titleStyle}>6. Vertical Orientation Layout</div>
          <div style={{ display: 'flex', gap: 24, minHeight: 180 }}>
            <Tabs
              orientation="vertical"
              value={verticalTab}
              onChange={(_, val) => setVerticalTab(val)}
              color="primary"
            >
              <Tab value="general" label="General Info" icon={<span>ℹ️</span>} iconPosition="start" />
              <Tab value="security" label="Security & IAM" icon={<span>🔒</span>} iconPosition="start" />
              <Tab value="notifications" label="Notification Feeds" icon={<span>🔔</span>} iconPosition="start" />
              <Tab value="billing" label="Cloud Billing" icon={<span>💳</span>} iconPosition="start" />
            </Tabs>

            <div style={{ flex: 1, borderLeft: '1px solid #e2e8f0', paddingLeft: 24 }}>
              <TabPanel value="general" currentValue={verticalTab}>
                <h4 style={{ margin: '0 0 8px 0' }}>Organization Profile</h4>
                <p style={{ margin: 0, fontSize: 13, color: '#64748b' }}>Configure basic corporate settings and display names.</p>
              </TabPanel>
              <TabPanel value="security" currentValue={verticalTab}>
                <h4 style={{ margin: '0 0 8px 0' }}>Security & Keys</h4>
                <p style={{ margin: 0, fontSize: 13, color: '#64748b' }}>Rotate API tokens and enforce mandatory hardware MFA keys.</p>
              </TabPanel>
              <TabPanel value="notifications" currentValue={verticalTab}>
                <h4 style={{ margin: '0 0 8px 0' }}>Alert Preferences</h4>
                <p style={{ margin: 0, fontSize: 13, color: '#64748b' }}>Manage email digests and PagerDuty incident hooks.</p>
              </TabPanel>
              <TabPanel value="billing" currentValue={verticalTab}>
                <h4 style={{ margin: '0 0 8px 0' }}>Payment Invoices</h4>
                <p style={{ margin: 0, fontSize: 13, color: '#64748b' }}>Download PDF billing receipts and inspect compute credits.</p>
              </TabPanel>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const cardStyle: React.CSSProperties = {
  backgroundColor: '#ffffff',
  border: '1px solid #e2e8f0',
  borderRadius: 8,
  padding: 20,
  boxShadow: '0 1px 3px rgba(0, 0, 0, 0.04)',
};

const titleStyle: React.CSSProperties = {
  fontSize: 13,
  fontWeight: 700,
  color: '#334155',
  marginBottom: 14,
};

const panelBodyStyle: React.CSSProperties = {
  padding: '12px 14px',
  backgroundColor: '#f8fafc',
  borderRadius: 6,
  fontSize: 13,
  color: '#334155',
};

```

---

### Architectural & Accessibility Highlights

| Feature                     | Implementation Technique                                                                                                                                                   |
| --------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Sliding Rect Indicator**  | Binds to the DOM bounding rect of the active `<Tab/>` relative to the scroll container's `scrollLeft`/`scrollTop`, applying transitions without CSS calculation hardcodes. |
| **WAI-ARIA 1.2 Tabs**       | `role="tablist"` on container, `role="tab"` with `aria-selected` and `aria-controls` on items, and `role="tabpanel"` linked via `aria-labelledby`.                         |
| **Keyboard Traversal Loop** | `onKeyDown` tracks `ArrowLeft`/`ArrowRight` (horizontal) or `ArrowUp`/`ArrowDown` (vertical) with `Home` and `End` support, focusing and selecting tabs seamlessly.        |
| **Polymorphic Routing**     | `Tab` uses generic `as` prop typing with `forwardRef` to render router `<Link>` or `<a>` elements while preserving indicator calculations and ARIA attributes.             |
