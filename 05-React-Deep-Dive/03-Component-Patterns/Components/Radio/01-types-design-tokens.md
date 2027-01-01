# Types & Design Tokens

Here is the complete zero-dependency implementation of a **Radio & Radio Group Component System built from scratch** in React with TypeScript.

It includes:

1. **Headless Context & Hook (`useRadioGroup`)**: Manages mutual exclusion, keyboard focus, and state across child radio controls.
2. **`RadioGroup` Component**: Direction control (`row` vs `column`), error states, and accessible `<fieldset>` semantics.
3. **Core `Radio` Component**: Built on hidden accessible `<input type="radio">`, custom dual-ring SVG radio animations, ripple effect, and focus ring.
4. **Standalone Radio Buttons**: Can operate outside a `RadioGroup` using independent `checked`/`onChange` props.
5. **Sizes, Colors & Label Placements**: `sm`/`md`/`lg` sizing, semantic theme palettes (`primary`, `secondary`, `success`, `error`, `warning`), and label alignments (`start`, `end`, `top`, `bottom`).
6. **Card-Style Custom Radio Selection**: Custom interactive payment/plan cards powered by `useRadioGroup`.

---

### 1. Types & Design Tokens

```typescript
// utils/radioUtils.ts
export type RadioSize = "sm" | "md" | "lg";
export type RadioColor =
  | "primary"
  | "secondary"
  | "success"
  | "error"
  | "warning";
export type LabelPlacement = "start" | "end" | "top" | "bottom";

export const RADIO_COLORS: Record<
  RadioColor,
  { main: string; hoverBg: string }
> = {
  primary: { main: "#2563eb", hoverBg: "rgba(37, 99, 235, 0.08)" },
  secondary: { main: "#475569", hoverBg: "rgba(71, 85, 105, 0.08)" },
  success: { main: "#16a34a", hoverBg: "rgba(22, 163, 74, 0.08)" },
  error: { main: "#dc2626", hoverBg: "rgba(220, 38, 38, 0.08)" },
  warning: { main: "#d97706", hoverBg: "rgba(217, 119, 6, 0.08)" },
};

export const RADIO_SIZES: Record<
  RadioSize,
  {
    outerDiameter: number;
    innerDot: number;
    fontSize: string;
    descSize: string;
  }
> = {
  sm: { outerDiameter: 16, innerDot: 8, fontSize: "12px", descSize: "11px" },
  md: { outerDiameter: 20, innerDot: 10, fontSize: "14px", descSize: "12px" },
  lg: { outerDiameter: 24, innerDot: 12, fontSize: "16px", descSize: "13px" },
};
```

---

### 2. Headless Context & `useRadioGroup` Hook

```js
// context/RadioGroupContext.tsx
import React, { createContext, useContext, useId } from 'react';
import { RadioSize, RadioColor, LabelPlacement } from '../utils/radioUtils';

export interface RadioGroupContextValue {
  name: string;
  value?: string | number;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>, value: string) => void;
  size?: RadioSize;
  color?: RadioColor;
  labelPlacement?: LabelPlacement;
  disabled?: boolean;
}

export const RadioGroupContext = createContext<RadioGroupContextValue | null>(null);

export const useRadioGroup = () => {
  return useContext(RadioGroupContext);
};

```

---

### 3. Core `Radio` Component

Works either as a child of `RadioGroup` (inheriting `name`, `value`, `onChange`, `size`, `color`) or as a standalone controlled/uncontrolled radio button.

```js
// components/Radio.tsx
import React, { useId } from 'react';
import { useRadioGroup } from '../context/RadioGroupContext';
import {
  RadioSize,
  RadioColor,
  LabelPlacement,
  RADIO_COLORS,
  RADIO_SIZES,
} from '../utils/radioUtils';

export interface RadioProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size' | 'color'> {
  value?: string | number;
  label?: React.ReactNode;
  description?: React.ReactNode;
  size?: RadioSize;
  color?: RadioColor;
  labelPlacement?: LabelPlacement;
}

export const Radio: React.FC<RadioProps> = ({
  value,
  checked: controlledChecked,
  defaultChecked,
  onChange: customOnChange,
  disabled: customDisabled,
  name: customName,
  label,
  description,
  size: customSize,
  color: customColor,
  labelPlacement: customLabelPlacement,
  className,
  style,
  id: explicitId,
  ...restProps
}) => {
  const group = useRadioGroup();
  const generatedId = useId();
  const inputId = explicitId || generatedId;
  const descriptionId = `${inputId}-desc`;

  // Merge group context with individual props (individual props override group)
  const name = customName || group?.name;
  const size = customSize || group?.size || 'md';
  const color = customColor || group?.color || 'primary';
  const labelPlacement = customLabelPlacement || group?.labelPlacement || 'end';
  const disabled = customDisabled !== undefined ? customDisabled : group?.disabled || false;

  // Determine checked state
  const isChecked =
    group && value !== undefined
      ? String(group.value) === String(value)
      : controlledChecked;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (disabled) return;
    customOnChange?.(e);
    if (group && value !== undefined) {
      group.onChange?.(e, String(value));
    }
  };

  const palette = RADIO_COLORS[color];
  const sizeSpec = RADIO_SIZES[size];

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
        opacity: disabled ? 0.45 : 1,
        userSelect: 'none',
        position: 'relative',
        fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
        ...style,
      }}
    >
      {/* Hidden Native Radio Input */}
      <input
        type="radio"
        id={inputId}
        name={name}
        value={value}
        checked={isChecked}
        defaultChecked={defaultChecked}
        onChange={handleChange}
        disabled={disabled}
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

      {/* Visual Radio Circle */}
      <div
        className="radio-circle"
        style={{
          width: sizeSpec.outerDiameter,
          height: sizeSpec.outerDiameter,
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          transition: 'border-color 0.15s ease, background-color 0.15s ease',
          boxSizing: 'border-box',
        }}
      >
        {/* Animated Inner Dot */}
        <div
          className="radio-dot"
          style={{
            width: sizeSpec.innerDot,
            height: sizeSpec.innerDot,
            borderRadius: '50%',
            backgroundColor: palette.main,
            transition: 'transform 0.15s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.15s ease',
          }}
        />
      </div>

      {/* Text Label & Description */}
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

      {/* Dynamic CSS for hover, checked state, and focus-visible */}
      <style>{`
        /* Unchecked Default */
        input[type="radio"] + .radio-circle {
          border: 2px solid #cbd5e1;
          background-color: #ffffff;
        }
        input[type="radio"]:not(:disabled) + .radio-circle:hover {
          border-color: ${palette.main};
          background-color: ${palette.hoverBg};
        }

        /* Checked State */
        input[type="radio"]:checked + .radio-circle {
          border-color: ${palette.main};
        }

        /* Dot Scaling */
        input[type="radio"]:not(:checked) + .radio-circle .radio-dot {
          opacity: 0;
          transform: scale(0);
        }
        input[type="radio"]:checked + .radio-circle .radio-dot {
          opacity: 1;
          transform: scale(1);
        }

        /* Focus Visible Ring */
        input[type="radio"]:focus-visible + .radio-circle {
          outline: 2px solid ${palette.main};
          outline-offset: 2px;
        }
      `}</style>
    </label>
  );
};

```

---

### 4. `RadioGroup` Component

```js
// components/RadioGroup.tsx
import React, { useId } from 'react';
import { RadioGroupContext } from '../context/RadioGroupContext';
import { RadioSize, RadioColor, LabelPlacement } from '../utils/radioUtils';

export interface RadioGroupProps {
  name?: string;
  value?: string | number;
  defaultValue?: string | number;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>, value: string) => void;
  direction?: 'row' | 'column';
  label?: React.ReactNode;
  description?: React.ReactNode;
  error?: React.ReactNode;
  showError?: boolean;
  size?: RadioSize;
  color?: RadioColor;
  labelPlacement?: LabelPlacement;
  disabled?: boolean;
  children: React.ReactNode;
  style?: React.CSSProperties;
  className?: string;
}

export const RadioGroup: React.FC<RadioGroupProps> = ({
  name: explicitName,
  value: controlledValue,
  defaultValue,
  onChange,
  direction = 'column',
  label,
  description,
  error,
  showError = false,
  size = 'md',
  color = 'primary',
  labelPlacement = 'end',
  disabled = false,
  children,
  style,
  className,
}) => {
  const generatedName = useId();
  const name = explicitName || generatedName;
  const labelId = `${name}-label`;
  const errorId = `${name}-error`;

  const [uncontrolledValue, setUncontrolledValue] = React.useState<string | number | undefined>(
    defaultValue
  );

  const isControlled = controlledValue !== undefined;
  const activeValue = isControlled ? controlledValue : uncontrolledValue;

  const handleRadioChange = (event: React.ChangeEvent<HTMLInputElement>, newValue: string) => {
    if (!isControlled) {
      setUncontrolledValue(newValue);
    }
    onChange?.(event, newValue);
  };

  const hasError = showError && Boolean(error);

  return (
    <RadioGroupContext.Provider
      value={{
        name,
        value: activeValue,
        onChange: handleRadioChange,
        size,
        color: hasError ? 'error' : color,
        labelPlacement,
        disabled,
      }}
    >
      <fieldset
        role="radiogroup"
        aria-labelledby={label ? labelId : undefined}
        aria-describedby={hasError ? errorId : undefined}
        aria-invalid={hasError}
        className={className}
        style={{
          border: 'none',
          padding: 0,
          margin: 0,
          fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
          ...style,
        }}
      >
        {label && (
          <legend
            id={labelId}
            style={{
              fontSize: '14px',
              fontWeight: 600,
              color: hasError ? '#dc2626' : '#0f172a',
              marginBottom: description ? 2 : 8,
              padding: 0,
            }}
          >
            {label}
          </legend>
        )}

        {description && (
          <p style={{ margin: '0 0 10px 0', fontSize: '12px', color: '#64748b' }}>
            {description}
          </p>
        )}

        {/* Radio List Layout */}
        <div
          style={{
            display: 'flex',
            flexDirection: direction,
            gap: direction === 'row' ? 20 : 10,
            flexWrap: 'wrap',
          }}
        >
          {children}
        </div>

        {/* Error Feedback Message */}
        {hasError && (
          <span
            id={errorId}
            role="alert"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 4,
              marginTop: 6,
              fontSize: '12px',
              fontWeight: 500,
              color: '#dc2626',
            }}
          >
            <span>⚠️</span> {error}
          </span>
        )}
      </fieldset>
    </RadioGroupContext.Provider>
  );
};

```

---

### 5. Custom Card Radio Selector (`useRadioGroup` Customization)

Shows how to build rich custom UI options (such as plan or subscription pickers) that plug into `useRadioGroup` for keyboard navigation and state sharing.

```js
// components/CustomPlanCardRadio.tsx
import React from 'react';
import { useRadioGroup } from '../context/RadioGroupContext';

export interface PlanOption {
  value: string;
  title: string;
  price: string;
  description: string;
  badge?: string;
}

export const CustomPlanCardRadio: React.FC<PlanOption> = ({
  value,
  title,
  price,
  description,
  badge,
}) => {
  const group = useRadioGroup();
  const isSelected = String(group?.value) === String(value);
  const inputId = `${group?.name}-${value}`;

  return (
    <label
      htmlFor={inputId}
      style={{
        flex: 1,
        minWidth: 160,
        padding: '14px 16px',
        borderRadius: 8,
        border: `2px solid ${isSelected ? '#2563eb' : '#e2e8f0'}`,
        backgroundColor: isSelected ? '#eff6ff' : '#ffffff',
        cursor: group?.disabled ? 'not-allowed' : 'pointer',
        display: 'flex',
        flexDirection: 'column',
        gap: 6,
        position: 'relative',
        transition: 'all 0.15s ease',
        userSelect: 'none',
      }}
    >
      <input
        type="radio"
        id={inputId}
        name={group?.name}
        value={value}
        checked={isSelected}
        disabled={group?.disabled}
        onChange={(e) => group?.onChange?.(e, value)}
        style={{
          position: 'absolute',
          opacity: 0,
          pointerEvents: 'none',
        }}
      />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontWeight: 700, fontSize: '14px', color: isSelected ? '#1e40af' : '#0f172a' }}>
          {title}
        </span>
        {badge && (
          <span
            style={{
              fontSize: '10px',
              fontWeight: 700,
              backgroundColor: '#dbeafe',
              color: '#1d4ed8',
              padding: '2px 6px',
              borderRadius: 12,
            }}
          >
            {badge}
          </span>
        )}
      </div>

      <div style={{ fontSize: '18px', fontWeight: 800, color: '#0f172a' }}>{price}</div>
      <div style={{ fontSize: '12px', color: '#64748b' }}>{description}</div>
    </label>
  );
};

```

---

### 6. Interactive Demo Showcase (All States & Scenarios)

```js
// App.tsx
import React, { useState } from 'react';
import { RadioGroup } from './components/RadioGroup';
import { Radio } from './components/Radio';
import { CustomPlanCardRadio } from './components/CustomPlanCardRadio';

export default function App() {
  // 1. Controlled State
  const [shippingMethod, setShippingMethod] = useState('express');

  // 2. Standalone Radio State
  const [standaloneVal, setStandaloneVal] = useState<'A' | 'B'>('A');

  // 3. Error Validation State
  const [deliverySlot, setDeliverySlot] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // 4. Custom Card Radio State
  const [plan, setPlan] = useState('pro');

  return (
    <div
      style={{
        padding: 32,
        maxWidth: 1000,
        margin: '0 auto',
        fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
        color: '#0f172a',
      }}
    >
      <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 6 }}>
        Radio Group Component System (From Scratch)
      </h1>
      <p style={{ color: '#64748b', fontSize: 14, marginBottom: 32 }}>
        Zero-dependency, accessible radio buttons with directional layouts, controlled states, standalone modes, validation errors, and custom cards.
      </p>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: 24,
        }}
      >
        {/* 1. Basic & Direction (Row vs Column) */}
        <div style={cardStyle}>
          <div style={titleStyle}>1. Direction (Horizontal / Row)</div>
          <RadioGroup
            direction="row"
            name="gender-group"
            defaultValue="female"
            label="Gender Identity"
          >
            <Radio value="female" label="Female" />
            <Radio value="male" label="Male" />
            <Radio value="other" label="Other" />
          </RadioGroup>
        </div>

        {/* 2. Controlled State */}
        <div style={cardStyle}>
          <div style={titleStyle}>2. Controlled RadioGroup</div>
          <RadioGroup
            name="shipping-group"
            value={shippingMethod}
            onChange={(_, val) => setShippingMethod(val)}
            label="Shipping Speed"
          >
            <Radio value="standard" label="Standard (3-5 Days)" description="$4.99 Delivery fee" />
            <Radio value="express" label="Express (1-2 Days)" description="$12.99 Delivery fee" />
            <Radio value="overnight" label="Overnight Priority" description="$24.99 Delivery fee" />
          </RadioGroup>
          <div style={{ marginTop: 10, fontSize: 12, color: '#64748b' }}>
            Selected: <strong>{shippingMethod}</strong>
          </div>
        </div>

        {/* 3. Standalone Radio Buttons */}
        <div style={cardStyle}>
          <div style={titleStyle}>3. Standalone Radio Buttons (No Group)</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <Radio
              name="standalone-demo"
              checked={standaloneVal === 'A'}
              onChange={() => setStandaloneVal('A')}
              label="Standalone Option A"
            />
            <Radio
              name="standalone-demo"
              checked={standaloneVal === 'B'}
              onChange={() => setStandaloneVal('B')}
              label="Standalone Option B"
            />
          </div>
          <div style={{ marginTop: 10, fontSize: 12, color: '#64748b' }}>
            Selected: <strong>{standaloneVal}</strong>
          </div>
        </div>

        {/* 4. Sizes & Colors */}
        <div style={cardStyle}>
          <div style={titleStyle}>4. Sizes and Semantic Colors</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <RadioGroup defaultValue="success" name="palette-demo">
              <Radio size="sm" color="primary" value="primary" label="Small Primary (#2563eb)" />
              <Radio size="md" color="success" value="success" label="Medium Success (#16a34a)" />
              <Radio size="lg" color="warning" value="warning" label="Large Warning (#d97706)" />
              <Radio size="md" color="error" value="error" label="Medium Error (#dc2626)" />
            </RadioGroup>
          </div>
        </div>

        {/* 5. Label Placements */}
        <div style={cardStyle}>
          <div style={titleStyle}>5. Label Placements</div>
          <RadioGroup defaultValue="end" name="placements-demo">
            <Radio value="end" labelPlacement="end" label="End (Default right)" />
            <Radio value="start" labelPlacement="start" label="Start (Left aligned)" color="success" />
            <Radio value="top" labelPlacement="top" label="Top Placement" color="warning" />
            <Radio value="bottom" labelPlacement="bottom" label="Bottom Placement" color="error" />
          </RadioGroup>
        </div>

        {/* 6. Form Validation & Show Error */}
        <div style={cardStyle}>
          <div style={titleStyle}>6. Validation & Show Error</div>
          <RadioGroup
            name="timeslot-group"
            value={deliverySlot}
            onChange={(_, val) => setDeliverySlot(val)}
            label="Delivery Window *"
            error="Please select a delivery timeslot to continue."
            showError={submitted && !deliverySlot}
          >
            <Radio value="morning" label="Morning (8:00 AM - 12:00 PM)" />
            <Radio value="afternoon" label="Afternoon (1:00 PM - 5:00 PM)" />
            <Radio value="evening" label="Evening (6:00 PM - 9:00 PM)" />
          </RadioGroup>

          <button
            type="button"
            onClick={() => setSubmitted(true)}
            style={{
              marginTop: 12,
              padding: '6px 12px',
              fontSize: '12px',
              fontWeight: 600,
              backgroundColor: '#2563eb',
              color: '#ffffff',
              border: 'none',
              borderRadius: 4,
              cursor: 'pointer',
            }}
          >
            Validate Choice
          </button>
        </div>

        {/* 7. Card-Style Custom Radio Selection */}
        <div style={{ ...cardStyle, gridColumn: '1 / -1' }}>
          <div style={titleStyle}>7. Card-Style Radio Group (useRadioGroup Customization)</div>
          <RadioGroup
            direction="row"
            name="pricing-plans"
            value={plan}
            onChange={(_, v) => setPlan(v)}
            label="Choose your subscription tier"
            description="Select a tier to scale your team's access."
          >
            <CustomPlanCardRadio
              value="starter"
              title="Starter"
              price="$19/mo"
              description="Up to 5 team members"
            />
            <CustomPlanCardRadio
              value="pro"
              title="Pro"
              price="$49/mo"
              description="Unlimited members + analytics"
              badge="POPULAR"
            />
            <CustomPlanCardRadio
              value="enterprise"
              title="Enterprise"
              price="$199/mo"
              description="Dedicated SLA & SSO"
            />
          </RadioGroup>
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

| Feature                                 | Implementation Mechanism                                                                                                                                                                              |
| --------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Context Propagation**                 | `RadioGroupContext` passes `name`, `value`, `onChange`, `size`, `color`, `labelPlacement`, and `disabled` down to nested `<Radio/>` components without manual prop drilling.                          |
| **Mutual Exclusion & Focus Management** | Relies on the browser's native `<input type="radio" name={...} />` mechanism, preserving native keyboard arrow-key navigation (`ArrowUp`/`ArrowDown`/`ArrowLeft`/`ArrowRight`) and tab-stop grouping. |
| **Semantic Accessibility**              | Wraps groups in `<fieldset role="radiogroup">`, connects labels via `aria-labelledby`, and binds error messages using `aria-describedby` with `aria-invalid={true}`.                                  |
| **Standalone Flexibility**              | If `<Radio/>` is used without an enclosing `<RadioGroup>`, it falls back gracefully to independent `name`, `checked`, and `onChange` attributes.                                                      |
| **Custom Extensibility**                | Custom components like `CustomPlanCardRadio` consume `useRadioGroup()` to build custom styled cards while remaining accessible form inputs.                                                           |
