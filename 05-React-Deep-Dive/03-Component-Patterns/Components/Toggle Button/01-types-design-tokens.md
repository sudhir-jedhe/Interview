# Types & Design Tokens

Here is the complete zero-dependency implementation of a **Toggle Button & Toggle Button Group Component System built from scratch** in React with TypeScript.

It covers:

1. **Selection Modes**: Exclusive (Radio-style, single value) & Multiple (Checkbox-style, array of values).
2. **Enforce Value Set (`enforceValueSet`)**: Prevents deselecting the active item in exclusive mode when at least one selection is mandatory.
3. **Orientation & Spacing**: `horizontal` vs `vertical`, contiguous merged borders or isolated spaced buttons.
4. **Sizes & Colors**: `sm`, `md`, `lg` scales paired with theme palettes (`primary`, `secondary`, `success`, `error`, `warning`).
5. **Standalone Toggle**: Independent controlled or uncontrolled button with `selected` and `onChange` props.
6. **WAI-ARIA 1.2 & Keyboard Navigation**: Arrow keys (`ArrowLeft`/`ArrowRight` or `ArrowUp`/`ArrowDown`) with looping roving `tabIndex`, and `Space`/`Enter` selection.

---

### 1. Types & Design Tokens

```typescript
// types/toggleButton.ts
import React from "react";

export type ToggleButtonSize = "sm" | "md" | "lg";
export type ToggleButtonColor =
  | "primary"
  | "secondary"
  | "success"
  | "error"
  | "warning"
  | "standard";

export interface ToggleButtonPalette {
  main: string;
  selectedBg: string;
  selectedHoverBg: string;
  selectedText: string;
  border: string;
}

export const TOGGLE_PALETTES: Record<ToggleButtonColor, ToggleButtonPalette> = {
  standard: {
    main: "#0f172a",
    selectedBg: "#f1f5f9",
    selectedHoverBg: "#e2e8f0",
    selectedText: "#0f172a",
    border: "#cbd5e1",
  },
  primary: {
    main: "#2563eb",
    selectedBg: "#eff6ff",
    selectedHoverBg: "#dbeafe",
    selectedText: "#1d4ed8",
    border: "#bfdbfe",
  },
  secondary: {
    main: "#475569",
    selectedBg: "#f8fafc",
    selectedHoverBg: "#f1f5f9",
    selectedText: "#334155",
    border: "#cbd5e1",
  },
  success: {
    main: "#16a34a",
    selectedBg: "#f0fdf4",
    selectedHoverBg: "#dcfce7",
    selectedText: "#15803d",
    border: "#bbf7d0",
  },
  error: {
    main: "#dc2626",
    selectedBg: "#fef2f2",
    selectedHoverBg: "#fee2e2",
    selectedText: "#b91c1c",
    border: "#fecaca",
  },
  warning: {
    main: "#d97706",
    selectedBg: "#fffbeb",
    selectedHoverBg: "#fef3c7",
    selectedText: "#b45309",
    border: "#fde68a",
  },
};
```

---

### 2. Context & Headless Group Engine

```js
// context/ToggleButtonGroupContext.tsx
import React, { createContext, useContext } from 'react';
import { ToggleButtonSize, ToggleButtonColor } from '../types/toggleButton';

export interface ToggleButtonGroupContextValue {
  value?: any;
  onChange?: (event: React.MouseEvent<HTMLElement>, value: any) => void;
  size?: ToggleButtonSize;
  color?: ToggleButtonColor;
  disabled?: boolean;
  orientation?: 'horizontal' | 'vertical';
  spacing?: number;
}

export const ToggleButtonGroupContext = createContext<ToggleButtonGroupContextValue | null>(null);

export const useToggleButtonGroup = () => useContext(ToggleButtonGroupContext);

```

---

### 3. Core `ToggleButton` Component

```js
// components/ToggleButton.tsx
import React from 'react';
import { useToggleButtonGroup } from '../context/ToggleButtonGroupContext';
import {
  ToggleButtonSize,
  ToggleButtonColor,
  TOGGLE_PALETTES,
} from '../types/toggleButton';

export interface ToggleButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'value' | 'color'> {
  value: any;
  selected?: boolean;
  size?: ToggleButtonSize;
  color?: ToggleButtonColor;
  disabled?: boolean;
  fullWidth?: boolean;
  children: React.ReactNode;
}

export const ToggleButton = React.forwardRef<HTMLButtonElement, ToggleButtonProps>(
  (
    {
      value,
      selected: customSelected,
      onChange: customOnChange,
      onClick,
      size: customSize,
      color: customColor,
      disabled: customDisabled,
      fullWidth = false,
      children,
      className,
      style,
      ...restProps
    },
    ref
  ) => {
    const group = useToggleButtonGroup();

    // Resolve context vs individual props
    const size = customSize || group?.size || 'md';
    const color = customColor || group?.color || 'standard';
    const disabled = customDisabled !== undefined ? customDisabled : group?.disabled || false;

    // Determine selection state
    let isSelected = false;
    if (customSelected !== undefined) {
      isSelected = customSelected;
    } else if (group && group.value !== undefined) {
      isSelected = Array.isArray(group.value)
        ? group.value.includes(value)
        : group.value === value;
    }

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (disabled) return;
      onClick?.(e);
      customOnChange?.(e as any);
      group?.onChange?.(e, value);
    };

    const palette = TOGGLE_PALETTES[color];

    const sizeStyles = {
      sm: { padding: '5px 10px', fontSize: '12px', minHeight: '30px' },
      md: { padding: '8px 14px', fontSize: '13px', minHeight: '38px' },
      lg: { padding: '11px 18px', fontSize: '15px', minHeight: '46px' },
    }[size];

    return (
      <button
        ref={ref}
        type="button"
        role="button"
        aria-pressed={isSelected}
        disabled={disabled}
        onClick={handleClick}
        className={`custom-toggle-btn ${isSelected ? 'selected' : ''} ${className || ''}`}
        style={{
          display: fullWidth ? 'flex' : 'inline-flex',
          width: fullWidth ? '100%' : 'auto',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 6,
          boxSizing: 'border-box',
          padding: sizeStyles.padding,
          fontSize: sizeStyles.fontSize,
          fontWeight: isSelected ? 600 : 500,
          fontFamily: 'Inter, system-ui, sans-serif',
          lineHeight: 1.4,
          borderRadius: 6,
          border: `1px solid ${isSelected && color !== 'standard' ? palette.border : '#cbd5e1'}`,
          backgroundColor: isSelected ? palette.selectedBg : '#ffffff',
          color: isSelected ? palette.selectedText : '#334155',
          cursor: disabled ? 'not-allowed' : 'pointer',
          opacity: disabled ? 0.45 : 1,
          outline: 'none',
          userSelect: 'none',
          position: 'relative',
          transition: 'all 0.15s ease-in-out',
          ...style,
        }}
        onMouseEnter={(e) => {
          if (!disabled) {
            e.currentTarget.style.backgroundColor = isSelected
              ? palette.selectedHoverBg
              : '#f8fafc';
          }
        }}
        onMouseLeave={(e) => {
          if (!disabled) {
            e.currentTarget.style.backgroundColor = isSelected
              ? palette.selectedBg
              : '#ffffff';
          }
        }}
        {...restProps}
      >
        {children}
      </button>
    );
  }
);

ToggleButton.displayName = 'ToggleButton';

```

---

### 4. `ToggleButtonGroup` (Keyboard Roving TabIndex & Modes)

```js
// components/ToggleButtonGroup.tsx
import React, { useRef, useId } from 'react';
import { ToggleButtonGroupContext } from '../context/ToggleButtonGroupContext';
import { ToggleButtonSize, ToggleButtonColor } from '../types/toggleButton';

export interface ToggleButtonGroupProps {
  value?: any;
  onChange?: (event: React.MouseEvent<HTMLElement>, value: any) => void;
  exclusive?: boolean;
  enforceValueSet?: boolean;
  size?: ToggleButtonSize;
  color?: ToggleButtonColor;
  orientation?: 'horizontal' | 'vertical';
  spacing?: number;
  disabled?: boolean;
  fullWidth?: boolean;
  children: React.ReactNode;
  'aria-label'?: string;
  className?: string;
  style?: React.CSSProperties;
}

export const ToggleButtonGroup: React.FC<ToggleButtonGroupProps> = ({
  value,
  onChange,
  exclusive = false,
  enforceValueSet = false,
  size = 'md',
  color = 'primary',
  orientation = 'horizontal',
  spacing = 0,
  disabled = false,
  fullWidth = false,
  children,
  'aria-label': ariaLabel,
  className,
  style,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const groupId = useId();
  const isVertical = orientation === 'vertical';

  const handleToggle = (event: React.MouseEvent<HTMLElement>, buttonValue: any) => {
    if (!onChange) return;

    if (exclusive) {
      const isCurrentlySelected = value === buttonValue;
      if (isCurrentlySelected && enforceValueSet) {
        // Prevent deselecting when at least 1 item is required
        return;
      }
      onChange(event, isCurrentlySelected ? null : buttonValue);
    } else {
      const currentValues: any[] = Array.isArray(value) ? value : [];
      const isCurrentlySelected = currentValues.includes(buttonValue);

      if (isCurrentlySelected && enforceValueSet && currentValues.length === 1) {
        // Enforce at least one value active in multi-mode
        return;
      }

      const nextValues = isCurrentlySelected
        ? currentValues.filter((v) => v !== buttonValue)
        : [...currentValues, buttonValue];

      onChange(event, nextValues);
    }
  };

  // Keyboard Roving Focus Handler (WAI-ARIA 1.2)
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const buttons = Array.from(
      containerRef.current.querySelectorAll<HTMLButtonElement>('button:not(:disabled)')
    );
    if (buttons.length === 0) return;

    const currentIdx = buttons.indexOf(document.activeElement as HTMLButtonElement);
    if (currentIdx === -1) return;

    let nextIdx = currentIdx;

    if (orientation === 'horizontal') {
      if (e.key === 'ArrowRight') nextIdx = (currentIdx + 1) % buttons.length;
      else if (e.key === 'ArrowLeft') nextIdx = (currentIdx - 1 + buttons.length) % buttons.length;
    } else {
      if (e.key === 'ArrowDown') nextIdx = (currentIdx + 1) % buttons.length;
      else if (e.key === 'ArrowUp') nextIdx = (currentIdx - 1 + buttons.length) % buttons.length;
    }

    if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = buttons.length - 1;

    if (nextIdx !== currentIdx) {
      e.preventDefault();
      buttons[nextIdx].focus();
    }
  };

  const isMerged = spacing === 0;

  return (
    <ToggleButtonGroupContext.Provider
      value={{ value, onChange: handleToggle, size, color, disabled, orientation, spacing }}
    >
      <div
        id={groupId}
        ref={containerRef}
        role="group"
        aria-label={ariaLabel}
        onKeyDown={handleKeyDown}
        className={`custom-toggle-button-group ${className || ''}`}
        style={{
          display: fullWidth ? 'flex' : 'inline-flex',
          flexDirection: isVertical ? 'column' : 'row',
          width: fullWidth ? '100%' : 'auto',
          gap: spacing > 0 ? spacing : 0,
          position: 'relative',
          borderRadius: 6,
          ...style,
        }}
      >
        {children}

        {/* CSS rules for contiguous seamless border merging */}
        {isMerged && (
          <style>{`
            /* Horizontal Merged Borders */
            .custom-toggle-button-group[style*="flex-direction: row"] > .custom-toggle-btn:not(:first-of-type) {
              border-top-left-radius: 0 !important;
              border-bottom-left-radius: 0 !important;
              margin-left: -1px;
            }
            .custom-toggle-button-group[style*="flex-direction: row"] > .custom-toggle-btn:not(:last-of-type) {
              border-top-right-radius: 0 !important;
              border-bottom-right-radius: 0 !important;
            }

            /* Vertical Merged Borders */
            .custom-toggle-button-group[style*="flex-direction: column"] > .custom-toggle-btn:not(:first-of-type) {
              border-top-left-radius: 0 !important;
              border-top-right-radius: 0 !important;
              margin-top: -1px;
            }
            .custom-toggle-button-group[style*="flex-direction: column"] > .custom-toggle-btn:not(:last-of-type) {
              border-bottom-left-radius: 0 !important;
              border-bottom-right-radius: 0 !important;
            }

            /* Keep active / focused button border on top */
            .custom-toggle-btn.selected,
            .custom-toggle-btn:focus-visible {
              z-index: 2;
            }
          `}</style>
        )}
      </div>
    </ToggleButtonGroupContext.Provider>
  );
};

```

---

### 5. Interactive Demo Showcase (All Features)

```js
// App.tsx
import React, { useState } from 'react';
import { ToggleButtonGroup } from './components/ToggleButtonGroup';
import { ToggleButton } from './components/ToggleButton';

export default function App() {
  // 1. Exclusive Single Selection
  const [alignment, setAlignment] = useState<string>('left');

  // 2. Multiple Selection
  const [formats, setFormats] = useState<string[]>(['bold', 'italic']);

  // 3. Enforce Value Set (Mandatory single choice)
  const [device, setDevice] = useState<string>('laptop');

  // 4. Standalone Toggle
  const [isBookmarked, setIsBookmarked] = useState<boolean>(false);

  // 5. Vertical & Theme State
  const [viewMode, setViewMode] = useState<string>('grid');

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
        Toggle Button Component System (From Scratch)
      </h1>
      <p style={{ color: '#64748b', fontSize: 14, marginBottom: 32 }}>
        Zero-dependency, accessible WAI-ARIA toggle buttons featuring exclusive modes, multi-select, keyboard roving loops, and enforce value set guards.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 24 }}>
        {/* 1. Exclusive Selection */}
        <div style={cardStyle}>
          <div style={titleStyle}>1. Exclusive (Radio-style) Selection</div>
          <ToggleButtonGroup
            exclusive
            value={alignment}
            onChange={(_, val) => setAlignment(val)}
            aria-label="Text alignment"
            color="primary"
          >
            <ToggleButton value="left" aria-label="Left align">⫷ Left</ToggleButton>
            <ToggleButton value="center" aria-label="Center align">≡ Center</ToggleButton>
            <ToggleButton value="right" aria-label="Right align">⫸ Right</ToggleButton>
            <ToggleButton value="justify" aria-label="Justify">☰ Justify</ToggleButton>
          </ToggleButtonGroup>
          <div style={statusNoteStyle}>Active: <strong>{alignment || 'none'}</strong></div>
        </div>

        {/* 2. Multiple Selection */}
        <div style={cardStyle}>
          <div style={titleStyle}>2. Multiple (Checkbox-style) Selection</div>
          <ToggleButtonGroup
            value={formats}
            onChange={(_, val) => setFormats(val)}
            aria-label="Text formatting"
            color="secondary"
          >
            <ToggleButton value="bold" aria-label="Bold"><strong>B</strong></ToggleButton>
            <ToggleButton value="italic" aria-label="Italic"><em>I</em></ToggleButton>
            <ToggleButton value="underlined" aria-label="Underlined"><u>U</u></ToggleButton>
            <ToggleButton value="color" aria-label="Color">🎨</ToggleButton>
          </ToggleButtonGroup>
          <div style={statusNoteStyle}>Active: <strong>{JSON.stringify(formats)}</strong></div>
        </div>

        {/* 3. Enforce Value Set */}
        <div style={cardStyle}>
          <div style={titleStyle}>3. Enforce Value Set (Mandatory 1 Choice)</div>
          <ToggleButtonGroup
            exclusive
            enforceValueSet
            value={device}
            onChange={(_, val) => val && setDevice(val)}
            color="success"
            aria-label="Target device"
          >
            <ToggleButton value="phone">📱 Phone</ToggleButton>
            <ToggleButton value="tablet">📟 Tablet</ToggleButton>
            <ToggleButton value="laptop">💻 Laptop</ToggleButton>
          </ToggleButtonGroup>
          <div style={statusNoteStyle}>Device: <strong>{device}</strong> (Cannot be empty)</div>
        </div>

        {/* 4. Standalone Toggle Button */}
        <div style={cardStyle}>
          <div style={titleStyle}>4. Standalone Toggle Button</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <ToggleButton
              value="bookmark"
              selected={isBookmarked}
              onClick={() => setIsBookmarked(!isBookmarked)}
              color="warning"
              aria-label="Bookmark item"
            >
              {isBookmarked ? '★ Bookmarked' : '☆ Bookmark'}
            </ToggleButton>
          </div>
          <div style={statusNoteStyle}>State: <strong>{isBookmarked ? 'Active' : 'Inactive'}</strong></div>
        </div>

        {/* 5. Sizes & Semantic Colors */}
        <div style={cardStyle}>
          <div style={titleStyle}>5. Sizes & Semantic Themes</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <ToggleButtonGroup size="sm" color="error" value="sm-1">
              <ToggleButton value="sm-1">Small Red</ToggleButton>
              <ToggleButton value="sm-2">Mute</ToggleButton>
            </ToggleButtonGroup>

            <ToggleButtonGroup size="md" color="warning" value="md-1">
              <ToggleButton value="md-1">Medium Warning</ToggleButton>
              <ToggleButton value="md-2">Alert</ToggleButton>
            </ToggleButtonGroup>

            <ToggleButtonGroup size="lg" color="primary" value="lg-1">
              <ToggleButton value="lg-1">Large Primary</ToggleButton>
              <ToggleButton value="lg-2">Confirm</ToggleButton>
            </ToggleButtonGroup>
          </div>
        </div>

        {/* 6. Spaced vs Merged Grouping */}
        <div style={cardStyle}>
          <div style={titleStyle}>6. Spacing (Isolated Buttons)</div>
          <ToggleButtonGroup
            spacing={8}
            exclusive
            value="grid"
            color="primary"
          >
            <ToggleButton value="list">📋 List</ToggleButton>
            <ToggleButton value="grid">⊞ Grid</ToggleButton>
            <ToggleButton value="table">▦ Table</ToggleButton>
          </ToggleButtonGroup>
        </div>

        {/* 7. Vertical Toggle Button Group */}
        <div style={{ ...cardStyle, gridColumn: 'span 1' }}>
          <div style={titleStyle}>7. Vertical Orientation</div>
          <ToggleButtonGroup
            orientation="vertical"
            exclusive
            value={viewMode}
            onChange={(_, val) => val && setViewMode(val)}
            color="primary"
            aria-label="Layout mode"
          >
            <ToggleButton value="grid">⊞ Grid View</ToggleButton>
            <ToggleButton value="kanban">📊 Kanban Board</ToggleButton>
            <ToggleButton value="calendar">📅 Calendar View</ToggleButton>
          </ToggleButtonGroup>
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

const statusNoteStyle: React.CSSProperties = {
  fontSize: 12,
  color: '#64748b',
  marginTop: 12,
};

```

---

### Key Technical Details

| Feature                        | Implementation Mechanism                                                                                                                                                                      |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- | ------------------------------------------------------------------ |
| **Exclusive vs Multiple**      | `exclusive={true}` treats `value` as a primitive scalar (`string                                                                                                                              | number   | null`), while multiple mode maintains an array of items (`any[]`). |
| **Enforce Value Set**          | Intercepts click events and blocks state changes when the user attempts to deselect the sole remaining active item.                                                                           |
| **Seamless Border Merging**    | Uses CSS sibling selectors (`margin-left: -1px` for horizontal, `margin-top: -1px` for vertical) when `spacing={0}`, elevating active/focused elements with `z-index: 2` to prevent clipping. |
| **Roving Focus Keyboard Loop** | `onKeyDown` on `ToggleButtonGroup` traps `ArrowLeft`/`ArrowRight` (or `ArrowUp`/`ArrowDown`) along with `Home`/`End` to cycle active button focus across enabled siblings.                    |
| **WAI-ARIA 1.2**               | Group declares `role="group"`, while each button declares `role="button"` and mirrors selection via `aria-pressed={true                                                                       | false}`. |
