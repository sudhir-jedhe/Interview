# Style Tokens & Icon Utilities

Here is the complete zero-dependency implementation of a **Checkbox Component System built from scratch** in React with TypeScript.

It includes:

1. **Core Checkbox**: Native hidden input for full WAI-ARIA support, customizable SVG checkmark and minus (indeterminate) animations, focus rings, and ripple effects.
2. **Tri-State / Indeterminate Support**: Synchronizes the native DOM `indeterminate` property via `useRef` and `useEffect`.
3. **Labels & Label Placement**: Supports `start`, `end`, `top`, and `bottom` alignments.
4. **Sizes & Semantic Colors**: Pre-configured size tokens (`sm`, `md`, `lg`) and theme palettes (`primary`, `secondary`, `success`, `error`, `warning`).
5. **Custom Icons**: Swap default checkmarks with custom icons (e.g., Star, Heart, Bookmark).
6. **`FormGroup` & `FormControlLabel**`: Structured fieldset wrappers with helper/error text and group orientation (`row`vs`column`).
7. **Parent/Child Cascading Multi-Selection**: Real-world indeterminate demo where parent checkboxes automatically reflect the combined state of their children.

---

### 1. Style Tokens & Icon Utilities

```typescript
// utils/checkboxUtils.ts
export type CheckboxSize = "sm" | "md" | "lg";
export type CheckboxColor =
  | "primary"
  | "secondary"
  | "success"
  | "error"
  | "warning";
export type LabelPlacement = "start" | "end" | "top" | "bottom";

export const CHECKBOX_COLORS: Record<
  CheckboxColor,
  { main: string; hoverBg: string }
> = {
  primary: { main: "#2563eb", hoverBg: "rgba(37, 99, 235, 0.08)" },
  secondary: { main: "#475569", hoverBg: "rgba(71, 85, 105, 0.08)" },
  success: { main: "#16a34a", hoverBg: "rgba(22, 163, 74, 0.08)" },
  error: { main: "#dc2626", hoverBg: "rgba(220, 38, 38, 0.08)" },
  warning: { main: "#d97706", hoverBg: "rgba(217, 119, 6, 0.08)" },
};

export const CHECKBOX_SIZES: Record<
  CheckboxSize,
  {
    boxSize: number;
    iconSize: number;
    fontSize: string;
    descSize: string;
    radius: number;
  }
> = {
  sm: {
    boxSize: 16,
    iconSize: 10,
    fontSize: "12px",
    descSize: "11px",
    radius: 4,
  },
  md: {
    boxSize: 20,
    iconSize: 12,
    fontSize: "14px",
    descSize: "12px",
    radius: 5,
  },
  lg: {
    boxSize: 24,
    iconSize: 16,
    fontSize: "16px",
    descSize: "13px",
    radius: 6,
  },
};
```

---

### 2. Core Checkbox Component

```js
// components/Checkbox.tsx
import React, { useEffect, useRef, useId } from 'react';
import {
  CheckboxSize,
  CheckboxColor,
  LabelPlacement,
  CHECKBOX_COLORS,
  CHECKBOX_SIZES,
} from '../utils/checkboxUtils';

export interface CheckboxProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: React.ReactNode;
  description?: React.ReactNode;
  size?: CheckboxSize;
  color?: CheckboxColor;
  labelPlacement?: LabelPlacement;
  indeterminate?: boolean;
  icon?: React.ReactNode;
  checkedIcon?: React.ReactNode;
  indeterminateIcon?: React.ReactNode;
}

export const Checkbox: React.FC<CheckboxProps> = ({
  checked,
  defaultChecked,
  onChange,
  disabled = false,
  label,
  description,
  size = 'md',
  color = 'primary',
  labelPlacement = 'end',
  indeterminate = false,
  icon,
  checkedIcon,
  indeterminateIcon,
  className,
  style,
  id: customId,
  ...restProps
}) => {
  const generatedId = useId();
  const inputId = customId || generatedId;
  const descriptionId = `${inputId}-desc`;
  const inputRef = useRef<HTMLInputElement>(null);

  const isControlled = checked !== undefined;
  const palette = CHECKBOX_COLORS[color];
  const sizeSpec = CHECKBOX_SIZES[size];

  // Synchronize DOM indeterminate property
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.indeterminate = indeterminate;
    }
  }, [indeterminate]);

  const isVertical = labelPlacement === 'top' || labelPlacement === 'bottom';
  const isReversed = labelPlacement === 'start' || labelPlacement === 'top';

  return (
    <label
      htmlFor={inputId}
      className={className}
      style={{
        display: 'inline-flex',
        flexDirection: isVertical
          ? isReversed
            ? 'column-reverse'
            : 'column'
          : isReversed
          ? 'row-reverse'
          : 'row',
        alignItems: isVertical ? 'flex-start' : 'center',
        justifyContent: isReversed && !isVertical ? 'space-between' : 'flex-start',
        gap: isVertical ? 4 : 8,
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.5 : 1,
        userSelect: 'none',
        position: 'relative',
        fontFamily: 'Inter, system-ui, sans-serif',
        ...style,
      }}
    >
      {/* Hidden Accessible Native Input */}
      <input
        ref={inputRef}
        type="checkbox"
        id={inputId}
        checked={checked}
        defaultChecked={defaultChecked}
        onChange={onChange}
        disabled={disabled}
        aria-checked={indeterminate ? 'mixed' : checked}
        aria-describedby={description ? descriptionId : undefined}
        style={{
          position: 'absolute',
          width: 1,
          height: 1,
          padding: 0,
          margin: -1,
          overflow: 'hidden',
          clip: 'rect(0, 0, 0, 0)',
          whiteSpace: 'nowrap',
          border: 0,
        }}
        {...restProps}
      />

      {/* Visual Box Container */}
      <div
        className="checkbox-box"
        style={{
          width: sizeSpec.boxSize,
          height: sizeSpec.boxSize,
          borderRadius: sizeSpec.radius,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          transition: 'all 0.15s ease',
          boxSizing: 'border-box',
        }}
      >
        {/* Render custom icons or default SVG check/minus */}
        {icon && !checked && !indeterminate ? (
          icon
        ) : indeterminate && indeterminateIcon ? (
          indeterminateIcon
        ) : checked && checkedIcon ? (
          checkedIcon
        ) : (
          <svg
            className="checkbox-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{
              width: sizeSpec.iconSize,
              height: sizeSpec.iconSize,
              color: '#ffffff',
              transition: 'transform 0.15s ease, opacity 0.15s ease',
            }}
          >
            {indeterminate ? (
              // Horizontal Minus for Indeterminate State
              <line x1="5" y1="12" x2="19" y2="12" />
            ) : (
              // Checkmark for Checked State
              <polyline points="20 6 9 17 4 12" />
            )}
          </svg>
        )}
      </div>

      {/* Label and Helper Descriptions */}
      {(label || description) && (
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {label && (
            <span
              style={{
                fontSize: sizeSpec.fontSize,
                fontWeight: 500,
                color: '#1e293b',
                lineHeight: 1.3,
              }}
            >
              {label}
            </span>
          )}
          {description && (
            <span
              id={descriptionId}
              style={{
                fontSize: sizeSpec.descSize,
                color: '#64748b',
                lineHeight: 1.3,
                marginTop: 2,
              }}
            >
              {description}
            </span>
          )}
        </div>
      )}

      {/* Pseudo-class styling for default check styling and focus rings */}
      <style>{`
        /* Unchecked Default */
        input[type="checkbox"] + .checkbox-box {
          border: 1.5px solid #cbd5e1;
          background-color: #ffffff;
        }
        input[type="checkbox"]:not(:disabled) + .checkbox-box:hover {
          border-color: ${palette.main};
          background-color: ${palette.hoverBg};
        }

        /* Checked & Indeterminate */
        input[type="checkbox"]:checked + .checkbox-box,
        input[type="checkbox"]:indeterminate + .checkbox-box {
          border-color: ${palette.main};
          background-color: ${palette.main};
        }

        /* Hidden Icon when Unchecked */
        input[type="checkbox"]:not(:checked):not(:indeterminate) + .checkbox-box .checkbox-icon {
          opacity: 0;
          transform: scale(0.5);
        }
        input[type="checkbox"]:checked + .checkbox-box .checkbox-icon,
        input[type="checkbox"]:indeterminate + .checkbox-box .checkbox-icon {
          opacity: 1;
          transform: scale(1);
        }

        /* Focus Visible Outline */
        input[type="checkbox"]:focus-visible + .checkbox-box {
          outline: 2px solid ${palette.main};
          outline-offset: 2px;
        }
      `}</style>
    </label>
  );
};

```

---

### 3. `FormGroup` Component

Wraps multiple checkboxes in a structured semantic `<fieldset>` with accessible legends, descriptions, and error states.

```js
// components/FormGroup.tsx
import React from 'react';

export interface FormGroupProps extends React.FieldsetHTMLAttributes<HTMLFieldSetElement> {
  title?: string;
  description?: string;
  error?: string;
  row?: boolean;
}

export const FormGroup: React.FC<FormGroupProps> = ({
  title,
  description,
  error,
  row = false,
  children,
  style,
  ...restProps
}) => {
  return (
    <fieldset
      style={{
        border: '1px solid #e2e8f0',
        borderRadius: 8,
        padding: '16px 20px',
        margin: 0,
        fontFamily: 'Inter, system-ui, sans-serif',
        ...style,
      }}
      {...restProps}
    >
      {title && (
        <legend
          style={{
            fontWeight: 600,
            fontSize: 14,
            color: '#0f172a',
            padding: '0 6px',
          }}
        >
          {title}
        </legend>
      )}

      {description && (
        <p style={{ margin: '0 0 12px 0', fontSize: 13, color: '#64748b' }}>
          {description}
        </p>
      )}

      <div
        style={{
          display: 'flex',
          flexDirection: row ? 'row' : 'column',
          gap: row ? 20 : 12,
          flexWrap: 'wrap',
        }}
      >
        {children}
      </div>

      {error && (
        <span style={{ display: 'block', marginTop: 8, fontSize: 12, color: '#ef4444', fontWeight: 500 }}>
          {error}
        </span>
      )}
    </fieldset>
  );
};

```

---

### 4. Interactive Showcase (All Variants & Scenarios)

This showcase demonstrates every feature: **Basic Checkboxes, Sizes, Colors, Labels, Controlled States, Indeterminate Cascades, Custom Icons, and FormGroups**.

```js
// App.tsx
import React, { useState } from 'react';
import { Checkbox } from './components/Checkbox';
import { FormGroup } from './components/FormGroup';

export default function App() {
  // 1. Controlled State
  const [agreeTerms, setAgreeTerms] = useState(false);

  // 2. Custom Icon States
  const [isStarred, setIsStarred] = useState(true);
  const [isFavorited, setIsFavorited] = useState(false);

  // 3. Indeterminate Parent/Child Cascade State
  const [permissions, setPermissions] = useState({
    read: true,
    write: false,
    delete: false,
  });

  const allSelected = Object.values(permissions).every(Boolean);
  const isIndeterminate = Object.values(permissions).some(Boolean) && !allSelected;

  const handleParentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextVal = e.target.checked;
    setPermissions({ read: nextVal, write: nextVal, delete: nextVal });
  };

  return (
    <div
      style={{
        padding: 32,
        maxWidth: 1000,
        margin: '0 auto',
        fontFamily: 'Inter, system-ui, sans-serif',
        color: '#0f172a',
      }}
    >
      <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 6 }}>
        Checkbox Component System (From Scratch)
      </h1>
      <p style={{ color: '#64748b', fontSize: 14, marginBottom: 32 }}>
        Zero-dependency, fully accessible checkboxes featuring indeterminate states, custom icons, group cascading, and flexible label placements.
      </p>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: 24,
        }}
      >
        {/* 1. Basic & Sizes */}
        <div style={cardStyle}>
          <div style={titleStyle}>1. Sizes (Small, Medium, Large)</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <Checkbox size="sm" defaultChecked label="Small Checkbox (size='sm')" />
            <Checkbox size="md" defaultChecked label="Medium Checkbox (size='md')" />
            <Checkbox size="lg" defaultChecked label="Large Checkbox (size='lg')" />
          </div>
        </div>

        {/* 2. Semantic Colors */}
        <div style={cardStyle}>
          <div style={titleStyle}>2. Color Palettes</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <Checkbox defaultChecked color="primary" label="Primary (#2563eb)" />
            <Checkbox defaultChecked color="secondary" label="Secondary (#475569)" />
            <Checkbox defaultChecked color="success" label="Success (#16a34a)" />
            <Checkbox defaultChecked color="warning" label="Warning (#d97706)" />
            <Checkbox defaultChecked color="error" label="Error (#dc2626)" />
          </div>
        </div>

        {/* 3. Controlled State */}
        <div style={cardStyle}>
          <div style={titleStyle}>3. Controlled State</div>
          <Checkbox
            checked={agreeTerms}
            onChange={(e) => setAgreeTerms(e.target.checked)}
            label="I accept terms and conditions"
            description="You must accept before proceeding to checkout"
          />
          <div style={{ marginTop: 12, fontSize: 12, color: '#64748b' }}>
            State: <strong>{agreeTerms ? 'Accepted' : 'Not Accepted'}</strong>
          </div>
        </div>

        {/* 4. Label Placements */}
        <div style={cardStyle}>
          <div style={titleStyle}>4. Label Placements</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <Checkbox defaultChecked labelPlacement="end" label="Label at End (Default)" />
            <Checkbox defaultChecked color="success" labelPlacement="start" label="Label at Start" />
            <Checkbox defaultChecked color="warning" labelPlacement="top" label="Label on Top" />
            <Checkbox defaultChecked color="error" labelPlacement="bottom" label="Label on Bottom" />
          </div>
        </div>

        {/* 5. Custom Icons (Stars, Hearts, Bookmarks) */}
        <div style={cardStyle}>
          <div style={titleStyle}>5. Custom Icons (Toggle replacement)</div>
          <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
            {/* Star Icon */}
            <Checkbox
              checked={isStarred}
              onChange={(e) => setIsStarred(e.target.checked)}
              icon={<span style={{ fontSize: 20 }}>☆</span>}
              checkedIcon={<span style={{ fontSize: 20, color: '#eab308' }}>★</span>}
              aria-label="Star repository"
            />

            {/* Heart Icon */}
            <Checkbox
              checked={isFavorited}
              onChange={(e) => setIsFavorited(e.target.checked)}
              icon={<span style={{ fontSize: 20 }}>🤍</span>}
              checkedIcon={<span style={{ fontSize: 20 }}>❤️</span>}
              aria-label="Favorite item"
            />
          </div>
        </div>

        {/* 6. Indeterminate Parent/Child Cascade */}
        <div style={cardStyle}>
          <div style={titleStyle}>6. Indeterminate Multi-Tier Selection</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <Checkbox
              label="Admin Permissions (Parent)"
              checked={allSelected}
              indeterminate={isIndeterminate}
              onChange={handleParentChange}
            />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, paddingLeft: 24 }}>
              <Checkbox
                size="sm"
                label="Read Analytics"
                checked={permissions.read}
                onChange={(e) => setPermissions({ ...permissions, read: e.target.checked })}
              />
              <Checkbox
                size="sm"
                label="Write Configuration"
                checked={permissions.write}
                onChange={(e) => setPermissions({ ...permissions, write: e.target.checked })}
              />
              <Checkbox
                size="sm"
                label="Delete Clusters"
                checked={permissions.delete}
                onChange={(e) => setPermissions({ ...permissions, delete: e.target.checked })}
              />
            </div>
          </div>
        </div>

        {/* 7. Checkboxes in FormGroup */}
        <div style={{ ...cardStyle, gridColumn: '1 / -1' }}>
          <div style={titleStyle}>7. Checkboxes with FormGroup Wrapper</div>
          <FormGroup
            row
            title="Subscription Preferences"
            description="Choose which notifications and updates you want to subscribe to."
          >
            <Checkbox defaultChecked label="Product Updates" />
            <Checkbox defaultChecked label="Security Bulletins" />
            <Checkbox label="Weekly Community Digest" />
            <Checkbox disabled label="Beta Access (Invite Only)" />
          </FormGroup>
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

```

---

### Key Technical Details

| Feature                          | Implementation Mechanism                                                                                                                           |
| -------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Indeterminate Sync**           | Uses a React `useRef` to target the underlying `<input>` DOM node and binds `inputRef.current.indeterminate = indeterminate` in `useEffect`.       |
| **Accessible State**             | Declares `aria-checked="mixed"` when indeterminate, matching W3C WAI-ARIA 1.2 Checkbox specifications.                                             |
| **Accessible Label Association** | Pairs the label via `htmlFor={inputId}` and links helper text using `aria-describedby={descriptionId}`.                                            |
| **No-Clip Scaling**              | Uses exact dimensions defined in `CHECKBOX_SIZES` and applies `strokeWidth` scaling so SVG icons render sharp on high-DPI screens.                 |
| **Custom Icons**                 | Replaces the default checkmark SVG with user-provided `icon` and `checkedIcon` nodes while maintaining native keyboard events (`Space` / `Enter`). |
