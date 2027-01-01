# The Anatomy of Senior-Level Slip-ups

Senior frontend interviews use deceptively simple tasks like a Dice Roller to expose whether an engineer relies on habit and luck or understands foundational math, state modeling, event handling, and accessibility.

---

### The Anatomy of Senior-Level Slip-ups

```text
1. Math Range Arithmetic:
   Math.random()               ──▶ [0, 1)
   Math.random() * 6           ──▶ [0, 6)
   Math.floor(...)             ──▶ {0, 1, 2, 3, 4, 5}  (Equal bucket width: 1.0)
   Math.floor(...) + 1         ──▶ {1, 2, 3, 4, 5, 6}  (Equal probability: ~16.67% each)

   Why Math.round() breaks:
   Math.round(Math.random() * 5) + 1:
   - Bucket for 1: [0.0, 0.5)  ──▶ Width 0.5  (Half probability: ~8.33%)
   - Bucket for 2: [0.5, 1.5)  ──▶ Width 1.0  (Standard probability: ~16.67%)
   - Bucket for 6: [4.5, 5.0)  ──▶ Width 0.5  (Half probability: ~8.33%)

```

- **Uniform Distribution (`Math.floor` vs. `Math.round`):** `Math.round` compresses the edge cases into half-sized intervals, making 1 and 6 appear half as often as numbers 2 through 5. `Math.floor(Math.random() * 6) + 1` ensures every integer has an identical $[x, x + 1)$ slice of the random space.

- **Single Source of Truth:** Never store duplicate representations like `const [roll, setRoll] = useState(4)` alongside `const [pipPattern, setPipPattern] = useState(...)`. Store the numeric value alone; derive the visual pip layout during render.

- **Causality in Event Handlers:** Rolls happen in response to user clicks, not lifecycle mounts or prop synchronizations. Moving random generation into a `useEffect` triggers unnecessary extra renders, causes hydration mismatches in SSR, and misuses an effect designed for external synchronization.

- **State Equality (`Object.is` bailouts):** Rolling a 4 followed by another 4 is statistically expected. React bails out of re-rendering when the primitive state value does not change (`Object.is(4, 4) === true`). Trying to force a different number or treating identical consecutive rolls as a bug breaks true randomness.

- **Scalable State Modeling:** Moving from 1 die to $N$ dice requires switching from a nullable primitive (`number | null`) to an array (`number[]`).

---

### Production Implementation

This implementation handles the single-to-multi-dice scaling, derives pip coordinates purely during render, and integrates screen-reader live regions for assistive technologies.

```js
import React, { useState } from 'react';

// Pip positions across a 3x3 grid [row (1-3), col (1-3)]
const PIP_COORDINATES: Record<number, Array<[number, number]>> = {
  1: [[2, 2]],
  2: [[1, 1], [3, 3]],
  3: [[1, 1], [2, 2], [3, 3]],
  4: [[1, 1], [1, 3], [3, 1], [3, 3]],
  5: [[1, 1], [1, 3], [2, 2], [3, 1], [3, 3]],
  6: [[1, 1], [1, 3], [2, 1], [2, 3], [3, 1], [3, 3]],
};

function getRandomDieValue(): number {
  return Math.floor(Math.random() * 6) + 1;
}

interface DieFaceProps {
  value: number;
}

function DieFace({ value }: DieFaceProps) {
  // Purely derived: calculates pip layout directly during render without extra state
  const pips = PIP_COORDINATES[value] ?? [];

  return (
    <div
      className="die-face"
      role="img"
      aria-label={`Die showing ${value}`}
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gridTemplateRows: 'repeat(3, 1fr)',
        width: 80,
        height: 80,
        padding: 8,
        borderRadius: 12,
        backgroundColor: '#ffffff',
        border: '2px solid #1f2937',
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
      }}
    >
      {pips.map(([row, col], index) => (
        <span
          key={`${row}-${col}-${index}`}
          style={{
            gridRow: row,
            gridColumn: col,
            width: 14,
            height: 14,
            borderRadius: '50%',
            backgroundColor: '#111827',
            justifySelf: 'center',
            alignSelf: 'center',
          }}
        />
      ))}
    </div>
  );
}

export function DiceRoller() {
  const [diceCount, setDiceCount] = useState<number>(1);
  // Nullable state cleanly isolates the "unrolled" initial screen from real results
  const [rolls, setRolls] = useState<number[] | null>(null);

  // Interaction-driven: logic executes directly within the user click handler
  const handleRoll = () => {
    const nextRolls = Array.from({ length: diceCount }, () => getRandomDieValue());
    setRolls(nextRolls);
  };

  const handleReset = () => {
    setRolls(null);
  };

  // Derived calculations: no redundant state or synchronization effects
  const totalScore = rolls ? rolls.reduce((acc, curr) => acc + curr, 0) : 0;

  return (
    <main style={{ maxWidth: 480, margin: '40px auto', fontFamily: 'sans-serif', textAlign: 'center' }}>
      <h1>Dice Roller</h1>

      <div style={{ marginBottom: 20 }}>
        <label htmlFor="dice-count" style={{ marginRight: 8, fontWeight: 600 }}>
          Number of dice (1–12):
        </label>
        <input
          id="dice-count"
          type="number"
          min={1}
          max={12}
          value={diceCount}
          onChange={(e) => {
            const val = Math.max(1, Math.min(12, Number(e.target.value) || 1));
            setDiceCount(val);
          }}
          style={{ width: 60, padding: 6, fontSize: 16 }}
        />
      </div>

      <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginBottom: 24 }}>
        <button
          type="button"
          onClick={handleRoll}
          style={{
            padding: '10px 24px',
            fontSize: 16,
            fontWeight: 600,
            borderRadius: 8,
            border: 'none',
            backgroundColor: '#0071e3',
            color: '#fff',
            cursor: 'pointer',
          }}
        >
          {rolls === null ? 'Roll Dice' : 'Roll Again'}
        </button>

        {rolls !== null && (
          <button
            type="button"
            onClick={handleReset}
            style={{
              padding: '10px 16px',
              fontSize: 16,
              borderRadius: 8,
              border: '1px solid #d1d5db',
              backgroundColor: '#f9fafb',
              cursor: 'pointer',
            }}
          >
            Reset
          </button>
        )}
      </div>

      {/* Screen reader live region ensures announcements fire on successive identical rolls */}
      <div aria-live="polite" className="sr-only" style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden' }}>
        {rolls ? `Rolled ${rolls.join(', ')}. Total is ${totalScore}.` : 'No dice rolled yet.'}
      </div>

      {rolls === null ? (
        <p style={{ color: '#6b7280' }}>Click "Roll Dice" to generate a roll.</p>
      ) : (
        <>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 16,
              justifyItems: 'center',
              margin: '24px 0',
            }}
          >
            {rolls.map((val, idx) => (
              <DieFace key={idx} value={val} />
            ))}
          </div>

          <div style={{ fontSize: 18, fontWeight: 600, color: '#374151' }}>
            Total: <span>{totalScore}</span>
          </div>
        </>
      )}
    </main>
  );
}

```
