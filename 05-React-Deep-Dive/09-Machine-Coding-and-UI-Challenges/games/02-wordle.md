# The Duplicate-Letter Algorithm

Here is a complete, production-ready Wordle game implemented in React and TypeScript.

It handles the classic 6-guess $\times$ 5-letter grid, physical and on-screen keyboard synchronization, exact duplicate-letter evaluation (avoiding false-positive yellows), shake/pop animations, and screen reader announcements.

---

### 1. The Duplicate-Letter Algorithm

A common bug in Wordle clones is incorrect yellow highlighting when a guess contains duplicate letters.

- Target: `ROBIN`
- Guess: `BOBBY`
- If the second `B` is green (`index 2`), the first `B` (`index 0`) must **not** be yellow if the target only contains one `B`.

The evaluation requires a **two-pass frequency balance**:

1. **Pass 1:** Mark all `correct` (green) matches and decrement their available counts in the target frequency map.
2. **Pass 2:** For the remaining non-green slots, mark `present` (yellow) only if the letter count in the frequency map is $> 0$, then decrement. Otherwise, mark `absent` (gray).

```typescript
// wordleEngine.ts
export type LetterStatus = "correct" | "present" | "absent" | "empty";

export const WORD_LENGTH = 5;
export const MAX_GUESSES = 6;

export function evaluateGuess(guess: string, target: string): LetterStatus[] {
  const result: LetterStatus[] = new Array(WORD_LENGTH).fill("absent");
  const targetChars = target.toUpperCase().split("");
  const guessChars = guess.toUpperCase().split("");

  // Frequency map of available letters in the solution
  const letterCounts: Record<string, number> = {};
  for (const char of targetChars) {
    letterCounts[char] = (letterCounts[char] || 0) + 1;
  }

  // Pass 1: Identify all exact matches (Green)
  for (let i = 0; i < WORD_LENGTH; i++) {
    if (guessChars[i] === targetChars[i]) {
      result[i] = "correct";
      letterCounts[guessChars[i]] -= 1;
    }
  }

  // Pass 2: Identify partial matches (Yellow) and absences (Gray)
  for (let i = 0; i < WORD_LENGTH; i++) {
    if (result[i] === "correct") continue;

    const char = guessChars[i];
    if (letterCounts[char] && letterCounts[char] > 0) {
      result[i] = "present";
      letterCounts[char] -= 1;
    } else {
      result[i] = "absent";
    }
  }

  return result;
}
```

---

### 2. State & Component Implementation

```js
// Wordle.tsx
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { evaluateGuess, LetterStatus, WORD_LENGTH, MAX_GUESSES } from './wordleEngine';

const SOLUTION = 'REACT'; // Example solution; dynamically inject in production
const VALID_KEYS = 'QWERTYUIOPASDFGHJKLZXCVBNM';

const KEYBOARD_ROWS = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['ENTER', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', 'BACKSPACE'],
];

type GameStatus = 'playing' | 'won' | 'lost';

export function Wordle() {
  const [guesses, setGuesses] = useState<string[]>([]);
  const [currentGuess, setCurrentGuess] = useState<string>('');
  const [gameStatus, setGameStatus] = useState<GameStatus>('playing');
  const [isInvalidShake, setIsInvalidShake] = useState<boolean>(false);
  const [announcement, setAnnouncement] = useState<string>('');

  // Key status mapping for the on-screen keyboard: 'correct' > 'present' > 'absent'
  const keyboardStatuses = useMemo(() => {
    const statuses: Record<string, LetterStatus> = {};
    const priority = { correct: 3, present: 2, absent: 1, empty: 0 };

    guesses.forEach((guess) => {
      const evaluation = evaluateGuess(guess, SOLUTION);
      guess.split('').forEach((letter, idx) => {
        const current = statuses[letter] || 'empty';
        const candidate = evaluation[idx];
        if (priority[candidate] > priority[current]) {
          statuses[letter] = candidate;
        }
      });
    });

    return statuses;
  }, [guesses]);

  const handleKeyPress = useCallback(
    (key: string) => {
      if (gameStatus !== 'playing') return;

      const upperKey = key.toUpperCase();

      if (upperKey === 'BACKSPACE') {
        setCurrentGuess((prev) => prev.slice(0, -1));
        return;
      }

      if (upperKey === 'ENTER') {
        if (currentGuess.length < WORD_LENGTH) {
          setIsInvalidShake(true);
          setTimeout(() => setIsInvalidShake(false), 600);
          setAnnouncement('Not enough letters');
          return;
        }

        const nextGuesses = [...guesses, currentGuess];
        setGuesses(nextGuesses);
        setCurrentGuess('');

        if (currentGuess === SOLUTION) {
          setGameStatus('won');
          setAnnouncement(`Splendid! You guessed the word in ${nextGuesses.length} tries.`);
        } else if (nextGuesses.length >= MAX_GUESSES) {
          setGameStatus('lost');
          setAnnouncement(`Game Over. The correct word was ${SOLUTION}.`);
        }
        return;
      }

      if (VALID_KEYS.includes(upperKey) && currentGuess.length < WORD_LENGTH) {
        setCurrentGuess((prev) => prev + upperKey);
      }
    },
    [currentGuess, gameStatus, guesses]
  );

  // Synchronize physical keyboard events
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      handleKeyPress(e.key);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyPress]);

  return (
    <div className="wordle-container">
      <header>
        <h1>WORDLE</h1>
      </header>

      {/* Screen Reader Live Region for status and validation messages */}
      <div className="sr-only" aria-live="polite" role="status">
        {announcement}
      </div>

      <div className="grid-container" role="grid" aria-label="Wordle Grid">
        {Array.from({ length: MAX_GUESSES }).map((_, rowIndex) => {
          const isSubmitted = rowIndex < guesses.length;
          const isCurrent = rowIndex === guesses.length;
          const rowGuess = isSubmitted
            ? guesses[rowIndex]
            : isCurrent
            ? currentGuess
            : '';
          const evaluation = isSubmitted ? evaluateGuess(rowGuess, SOLUTION) : null;

          return (
            <div
              key={rowIndex}
              role="row"
              className={`grid-row ${isCurrent && isInvalidShake ? 'shake' : ''}`}
            >
              {Array.from({ length: WORD_LENGTH }).map((_, colIndex) => {
                const char = rowGuess[colIndex] || '';
                const status = evaluation ? evaluation[colIndex] : 'empty';

                return (
                  <div
                    key={colIndex}
                    role="gridcell"
                    aria-label={char ? `${char}, ${status}` : 'empty'}
                    className={`cell ${char ? 'pop' : ''}`}
                    data-status={status}
                  >
                    {char}
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>

      <div className="keyboard-container" role="group" aria-label="Virtual Keyboard">
        {KEYBOARD_ROWS.map((row, rIdx) => (
          <div key={rIdx} className="keyboard-row">
            {row.map((key) => {
              const status = keyboardStatuses[key] || 'empty';
              const isAction = key === 'ENTER' || key === 'BACKSPACE';

              return (
                <button
                  key={key}
                  type="button"
                  data-status={status}
                  className={`key-btn ${isAction ? 'key-wide' : ''}`}
                  onClick={() => handleKeyPress(key)}
                >
                  {key === 'BACKSPACE' ? '⌫' : key}
                </button>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

```

---

### 3. CSS Styles & Keyframe Animations

```css
/* styles.css */
:root {
  --color-correct: #538d4e;
  --color-present: #b59f3b;
  --color-absent: #3a3a3c;
  --color-empty: #121213;
  --color-border: #3a3a3c;
  --color-border-active: #565758;
  --color-key-bg: #818384;
}

body {
  margin: 0;
  background-color: var(--color-empty);
  color: #ffffff;
  font-family:
    -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial,
    sans-serif;
}

.wordle-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  max-width: 500px;
  height: 100vh;
  margin: 0 auto;
  padding: 8px;
  box-sizing: border-box;
  justify-content: space-between;
}

header h1 {
  font-size: 2rem;
  letter-spacing: 0.15em;
  margin: 8px 0;
  border-bottom: 1px solid var(--color-border);
  width: 100%;
  text-align: center;
}

/* Grid & Cells */
.grid-container {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.grid-row {
  display: flex;
  gap: 6px;
}

.cell {
  width: 58px;
  height: 58px;
  border: 2px solid var(--color-border);
  display: inline-flex;
  justify-content: center;
  align-items: center;
  font-size: 2rem;
  font-weight: bold;
  text-transform: uppercase;
  user-select: none;
}

.cell:not(:empty) {
  border-color: var(--color-border-active);
}

.cell[data-status="correct"] {
  background-color: var(--color-correct);
  border-color: var(--color-correct);
}

.cell[data-status="present"] {
  background-color: var(--color-present);
  border-color: var(--color-present);
}

.cell[data-status="absent"] {
  background-color: var(--color-absent);
  border-color: var(--color-absent);
}

/* Pop & Shake Keyframes */
.pop {
  animation: pop 0.1s ease-in-out;
}

@keyframes pop {
  0% {
    transform: scale(0.85);
  }
  50% {
    transform: scale(1.1);
  }
  100% {
    transform: scale(1);
  }
}

.shake {
  animation: shake 0.5s ease-in-out;
}

@keyframes shake {
  0%,
  100% {
    transform: translateX(0);
  }
  20%,
  60% {
    transform: translateX(-6px);
  }
  40%,
  80% {
    transform: translateX(6px);
  }
}

/* Virtual Keyboard */
.keyboard-container {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 16px;
}

.keyboard-row {
  display: flex;
  justify-content: center;
  gap: 6px;
}

.key-btn {
  background-color: var(--color-key-bg);
  border: 0;
  border-radius: 4px;
  color: #ffffff;
  font-size: 13px;
  font-weight: bold;
  height: 54px;
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  user-select: none;
}

.key-wide {
  flex: 1.5;
  font-size: 11px;
}

.key-btn[data-status="correct"] {
  background-color: var(--color-correct);
}
.key-btn[data-status="present"] {
  background-color: var(--color-present);
}
.key-btn[data-status="absent"] {
  background-color: var(--color-absent);
}

/* Screen Reader Utility */
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  border: 0;
}
```
