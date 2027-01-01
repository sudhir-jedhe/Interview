# Dynamic Multi-Slider (Click-to-Add & Double-Click-to-Remove)

Here is the complete zero-dependency implementation for **Dynamic Click-to-Add & Double-Click-to-Remove Thumbs**, an **Interactive Resource & Budget Allocation Panel**, and a **10-Band Graphic Audio Equalizer** with frequency curves and DSP presets.

---

### 1. Dynamic Multi-Slider (Click-to-Add & Double-Click-to-Remove)

This component allows clicking anywhere along an empty track to insert a new split point (automatically sorted) and double-clicking any thumb to remove it (enforcing a minimum thumb guard).

```js
// components/DynamicMultiSlider.tsx
import React, { useState, useRef, useCallback } from 'react';

export interface DynamicMultiSliderProps {
  values?: number[];
  defaultValue?: number[];
  min?: number;
  max?: number;
  step?: number;
  minDistance?: number;
  minThumbs?: number;
  maxThumbs?: number;
  colors?: string[];
  onChange?: (values: number[]) => void;
  formatValue?: (val: number) => string;
}

export const DynamicMultiSlider: React.FC<DynamicMultiSliderProps> = ({
  values: controlledValues,
  defaultValue = [25, 60],
  min = 0,
  max = 100,
  step = 1,
  minDistance = 4,
  minThumbs = 1,
  maxThumbs = 8,
  colors = ['#3b82f6', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6', '#06b6d4'],
  onChange,
  formatValue = (v) => `${v}%`,
}) => {
  const [internalValues, setInternalValues] = useState<number[]>(defaultValue);
  const [activeThumbIdx, setActiveThumbIdx] = useState<number | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const activeValues = controlledValues ?? internalValues;

  const toPct = useCallback(
    (val: number) => Math.max(0, Math.min(100, ((val - min) / (max - min)) * 100)),
    [min, max]
  );

  const commitValues = (newVals: number[]) => {
    if (controlledValues === undefined) setInternalValues(newVals);
    onChange?.(newVals);
  };

  const updateValue = (index: number, rawVal: number) => {
    const stepped = Math.round((rawVal - min) / step) * step + min;
    const lowerBound = index === 0 ? min : activeValues[index - 1] + minDistance;
    const upperBound = index === activeValues.length - 1 ? max : activeValues[index + 1] - minDistance;
    const clamped = Math.max(lowerBound, Math.min(upperBound, stepped));

    const next = [...activeValues];
    next[index] = clamped;
    commitValues(next);
  };

  // Pointer Drag Handlers
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const clickPct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const clickVal = min + clickPct * (max - min);

    // If clicking close to an existing thumb, drag it
    const threshold = ((max - min) / rect.width) * 12; // 12px hit radius
    let hitIndex = -1;
    activeValues.forEach((v, idx) => {
      if (Math.abs(v - clickVal) <= threshold) hitIndex = idx;
    });

    if (hitIndex !== -1) {
      trackRef.current.setPointerCapture(e.pointerId);
      setActiveThumbIdx(hitIndex);
    } else if (activeValues.length < maxThumbs) {
      // Dynamic Click-to-Add
      const stepped = Math.round((clickVal - min) / step) * step + min;
      const canInsert = activeValues.every((v) => Math.abs(v - stepped) >= minDistance);

      if (canInsert) {
        const next = [...activeValues, stepped].sort((a, b) => a - b);
        const newIdx = next.indexOf(stepped);
        commitValues(next);
        trackRef.current.setPointerCapture(e.pointerId);
        setActiveThumbIdx(newIdx);
      }
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (activeThumbIdx === null || !trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const val = min + pct * (max - min);
    updateValue(activeThumbIdx, val);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (trackRef.current && activeThumbIdx !== null) {
      try {
        trackRef.current.releasePointerCapture(e.pointerId);
      } catch {}
      setActiveThumbIdx(null);
    }
  };

  // Double Click to Remove
  const handleThumbDoubleClick = (e: React.MouseEvent, index: number) => {
    e.stopPropagation();
    if (activeValues.length <= minThumbs) return;
    const next = activeValues.filter((_, idx) => idx !== index);
    commitValues(next);
  };

  const boundaries = [0, ...activeValues.map(toPct), 100];

  return (
    <div style={{ width: '100%', padding: '24px 0 12px', userSelect: 'none', touchAction: 'none' }}>
      <div
        ref={trackRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        style={{
          position: 'relative',
          height: 10,
          borderRadius: 5,
          backgroundColor: '#e2e8f0',
          cursor: activeValues.length < maxThumbs ? 'crosshair' : 'pointer',
        }}
      >
        {/* Continuous Segments */}
        {boundaries.slice(0, -1).map((startPct, i) => {
          const endPct = boundaries[i + 1];
          return (
            <div
              key={`segment-${i}`}
              style={{
                position: 'absolute',
                left: `${startPct}%`,
                width: `${endPct - startPct}%`,
                height: '100%',
                backgroundColor: colors[i % colors.length],
                borderRadius: i === 0 ? '5px 0 0 5px' : i === boundaries.length - 2 ? '0 5px 5px 0' : 0,
              }}
            />
          );
        })}

        {/* Dynamic Thumbs */}
        {activeValues.map((val, idx) => {
          const pct = toPct(val);
          const isFocused = activeThumbIdx === idx;

          return (
            <div
              key={`thumb-${idx}`}
              role="slider"
              tabIndex={0}
              onDoubleClick={(e) => handleThumbDoubleClick(e, idx)}
              title="Drag to adjust | Double click to remove"
              style={{
                position: 'absolute',
                left: `${pct}%`,
                top: '50%',
                transform: 'translate(-50%, -50%)',
                width: 20,
                height: 20,
                borderRadius: '50%',
                backgroundColor: '#ffffff',
                border: `3px solid ${colors[idx % colors.length]}`,
                boxShadow: isFocused ? '0 0 0 4px rgba(59, 130, 246, 0.25)' : '0 2px 5px rgba(0,0,0,0.18)',
                outline: 'none',
                cursor: 'grab',
                zIndex: isFocused ? 10 : 5,
                transition: isFocused ? 'none' : 'box-shadow 0.15s ease',
              }}
            >
              {/* Tooltip Badge */}
              <div
                style={{
                  position: 'absolute',
                  bottom: '100%',
                  left: '50%',
                  transform: 'translate(-50%, -6px)',
                  backgroundColor: '#0f172a',
                  color: '#ffffff',
                  padding: '2px 6px',
                  borderRadius: 4,
                  fontSize: 10,
                  fontWeight: 700,
                  whiteSpace: 'nowrap',
                  pointerEvents: 'none',
                }}
              >
                {formatValue(val)}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

```

---

### 2. Interactive Resource Allocation & Budget Distribution Panel

This widget takes arbitrary segment divisions, dynamically computes monetary shares from a live total pool, and renders real-time synchronized progress cards.

```js
// components/ResourceAllocationPanel.tsx
import React, { useState } from 'react';
import { DynamicMultiSlider } from './DynamicMultiSlider';

interface AllocationBucket {
  name: string;
  color: string;
  icon: string;
}

const DEFAULT_BUCKETS: AllocationBucket[] = [
  { name: 'R&D / Core Engineering', color: '#3b82f6', icon: '💻' },
  { name: 'Marketing & Expansion', color: '#10b981', icon: '📈' },
  { name: 'Operations & Cloud Infrastructure', color: '#f59e0b', icon: '☁️' },
  { name: 'Corporate Reserve', color: '#8b5cf6', icon: '🏦' },
];

export const ResourceAllocationPanel: React.FC = () => {
  const [totalBudget, setTotalBudget] = useState<number>(500000);
  const [splits, setSplits] = useState<number[]>([30, 60, 85]); // 4 slices: 0-30%, 30-60%, 60-85%, 85-100%

  // Calculate slice percentages
  const percentages: number[] = [];
  const boundaries = [0, ...splits, 100];
  for (let i = 0; i < boundaries.length - 1; i++) {
    percentages.push(boundaries[i + 1] - boundaries[i]);
  }

  const colors = DEFAULT_BUCKETS.map((b) => b.color);

  return (
    <div
      style={{
        padding: 24,
        background: '#ffffff',
        border: '1px solid #e2e8f0',
        borderRadius: 12,
        maxWidth: 720,
        fontFamily: 'Inter, system-ui, sans-serif',
        boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)',
      }}
    >
      {/* Header & Budget Controller */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <div>
          <h3 style={{ margin: 0, fontSize: 16, color: '#0f172a' }}>Capital & Resource Allocation</h3>
          <span style={{ fontSize: 12, color: '#64748b' }}>
            Click track to split budgets • Drag handles to rebalance • Double click to merge
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ fontSize: 13, color: '#64748b' }}>Pool:</span>
          <input
            type="number"
            value={totalBudget}
            step={10000}
            onChange={(e) => setTotalBudget(Math.max(1000, Number(e.target.value)))}
            style={{
              width: 110,
              padding: '4px 8px',
              border: '1px solid #cbd5e1',
              borderRadius: 6,
              fontWeight: 700,
              fontSize: 13,
              outline: 'none',
            }}
          />
        </div>
      </div>

      {/* Multi-Slider Splitter */}
      <DynamicMultiSlider
        values={splits}
        onChange={setSplits}
        min={0}
        max={100}
        step={1}
        minDistance={5}
        maxThumbs={DEFAULT_BUCKETS.length - 1}
        colors={colors}
      />

      {/* Breakdown Cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
          gap: 12,
          marginTop: 20,
        }}
      >
        {percentages.map((pct, idx) => {
          const bucket = DEFAULT_BUCKETS[idx] || {
            name: `Division #${idx + 1}`,
            color: colors[idx % colors.length],
            icon: '📦',
          };
          const allocatedAmount = Math.round((totalBudget * pct) / 100);

          return (
            <div
              key={idx}
              style={{
                border: '1px solid #e2e8f0',
                borderTop: `4px solid ${bucket.color}`,
                borderRadius: 8,
                padding: '12px 10px',
                backgroundColor: '#f8fafc',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                <span style={{ fontSize: 14 }}>{bucket.icon}</span>
                <span style={{ fontSize: 12, fontWeight: 600, color: '#334155', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {bucket.name}
                </span>
              </div>
              <div style={{ fontSize: 18, fontWeight: 800, color: '#0f172a', margin: '4px 0 2px' }}>
                ${allocatedAmount.toLocaleString()}
              </div>
              <div style={{ fontSize: 11, fontWeight: 600, color: bucket.color }}>
                {pct}% of capital
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

```

---

### 3. 10-Band Graphic Audio Equalizer (Parallel Vertical Sliders)

A responsive audio DSP mixer with 10 standard ISO octave center frequencies (32Hz to 16kHz), dB gain markers ($-12\text{dB}$ to $+12\text{dB}$), an interactive SVG frequency curve, and EQ presets (Flat, Bass Boost, Vocal, Electronic).

```js
// components/GraphicEqualizer.tsx
import React, { useState } from 'react';
import { Slider } from './Slider';

const EQ_BANDS = ['32Hz', '64Hz', '125Hz', '250Hz', '500Hz', '1kHz', '2kHz', '4kHz', '8kHz', '16kHz'];

const EQ_PRESETS: Record<string, number[]> = {
  Flat: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  'Bass Boost': [8, 7, 5, 2, 0, 0, 0, 0, 0, 0],
  'Vocal Clarity': [-2, -1, 0, 2, 5, 6, 4, 2, 1, 0],
  Electronic: [6, 5, 2, 0, -2, 2, 4, 6, 7, 8],
  Acoustic: [4, 3, 2, 1, 2, 3, 4, 4, 3, 2],
};

export const GraphicEqualizer: React.FC = () => {
  const [gains, setGains] = useState<number[]>([3, 2, 0, -2, 1, 4, 5, 3, 2, 4]);
  const [activePreset, setActivePreset] = useState<string>('Custom');
  const [isBypassed, setIsBypassed] = useState<boolean>(false);

  const updateGain = (bandIndex: number, val: number) => {
    const next = [...gains];
    next[bandIndex] = val;
    setGains(next);
    setActivePreset('Custom');
  };

  const applyPreset = (presetName: string) => {
    if (EQ_PRESETS[presetName]) {
      setGains([...EQ_PRESETS[presetName]]);
      setActivePreset(presetName);
    }
  };

  // Generate SVG Bezier Path for Real-Time EQ Response Curve
  const svgWidth = 520;
  const svgHeight = 60;
  const points = gains.map((g, idx) => {
    const x = (idx / (gains.length - 1)) * (svgWidth - 20) + 10;
    const y = svgHeight / 2 - (g / 12) * (svgHeight / 2 - 6); // 12dB maps to top/bottom
    return { x, y };
  });

  const pathData = points.reduce((acc, pt, idx, arr) => {
    if (idx === 0) return `M ${pt.x},${pt.y}`;
    const prev = arr[idx - 1];
    const cpX = (prev.x + pt.x) / 2;
    return `${acc} C ${cpX},${prev.y} ${cpX},${pt.y} ${pt.x},${pt.y}`;
  }, '');

  return (
    <div
      style={{
        width: 600,
        backgroundColor: '#0f172a',
        color: '#f8fafc',
        borderRadius: 16,
        padding: 24,
        fontFamily: 'Inter, system-ui, sans-serif',
        boxShadow: '0 20px 25px -5px rgba(0,0,0,0.5)',
      }}
    >
      {/* Top Header & Presets */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: isBypassed ? '#ef4444' : '#10b981' }} />
          <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700, letterSpacing: '0.04em' }}>10-BAND PARAMETRIC EQ</h3>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <select
            value={activePreset}
            onChange={(e) => applyPreset(e.target.value)}
            style={{
              backgroundColor: '#1e293b',
              color: '#ffffff',
              border: '1px solid #334155',
              padding: '4px 8px',
              borderRadius: 6,
              fontSize: 12,
              outline: 'none',
              cursor: 'pointer',
            }}
          >
            <option value="Custom" disabled>Preset: Custom</option>
            {Object.keys(EQ_PRESETS).map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>

          <button
            onClick={() => setIsBypassed(!isBypassed)}
            style={{
              padding: '4px 10px',
              fontSize: 12,
              fontWeight: 600,
              borderRadius: 6,
              border: '1px solid #334155',
              backgroundColor: isBypassed ? '#ef4444' : '#1e293b',
              color: '#ffffff',
              cursor: 'pointer',
            }}
          >
            {isBypassed ? 'BYPASS ON' : 'ACTIVE'}
          </button>
        </div>
      </div>

      {/* Live Curve Visualizer */}
      <div style={{ background: '#020617', borderRadius: 8, padding: '8px 12px', marginBottom: 20, border: '1px solid #1e293b' }}>
        <svg width="100%" height={svgHeight} viewBox={`0 0 ${svgWidth} ${svgHeight}`} style={{ overflow: 'visible' }}>
          {/* Zero Line */}
          <line x1="10" y1={svgHeight / 2} x2={svgWidth - 10} y2={svgHeight / 2} stroke="#334155" strokeDasharray="3 3" />
          {/* Curved Gain Response Line */}
          <path d={pathData} fill="none" stroke={isBypassed ? '#64748b' : '#38bdf8'} strokeWidth="2.5" />
          {/* Node Glow Dots */}
          {points.map((pt, i) => (
            <circle key={i} cx={pt.x} cy={pt.y} r={3} fill={isBypassed ? '#64748b' : '#38bdf8'} />
          ))}
        </svg>
      </div>

      {/* 10 Vertical Sliders Grid */}
      <div style={{ display: 'flex', justifyContent: 'space-between', height: 180, padding: '0 8px', opacity: isBypassed ? 0.4 : 1 }}>
        {EQ_BANDS.map((band, idx) => (
          <div key={band} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%' }}>
            <span style={{ fontSize: 10, fontWeight: 700, color: gains[idx] > 0 ? '#38bdf8' : gains[idx] < 0 ? '#f43f5e' : '#94a3b8', marginBottom: 6 }}>
              {gains[idx] > 0 ? `+${gains[idx]}` : gains[idx]}dB
            </span>

            <Slider
              vertical
              min={-12}
              max={12}
              step={0.5}
              value={isBypassed ? 0 : gains[idx]}
              onChange={(v) => updateGain(idx, v)}
              disabled={isBypassed}
              color={gains[idx] >= 0 ? '#38bdf8' : '#f43f5e'}
              size="sm"
            />

            <span style={{ fontSize: 10, color: '#64748b', marginTop: 8 }}>{band}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

```

---

### 4. Consolidated Demo Showcase

```js
// App.tsx
import React from "react";
import { ResourceAllocationPanel } from "./components/ResourceAllocationPanel";
import { GraphicEqualizer } from "./components/GraphicEqualizer";

export default function App() {
  return (
    <div
      style={{
        padding: 32,
        display: "flex",
        flexDirection: "column",
        gap: 36,
        alignItems: "center",
        background: "#f1f5f9",
        minHeight: "100vh",
      }}
    >
      {/* 1. Budget & Resource Allocation */}
      <ResourceAllocationPanel />

      {/* 2. 10-Band Audio Equalizer */}
      <GraphicEqualizer />
    </div>
  );
}
```
