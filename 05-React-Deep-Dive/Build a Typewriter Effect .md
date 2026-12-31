***Build a Typewriter Effect .md***

A self-contained Typewriter component in React that handles multi-word cycling, backspacing, customizable speeds, and a blinking cursor.

### 1. Typewriter Component (`Typewriter.jsx`)

```jsx
import React, { useState, useEffect } from 'react';

export default function Typewriter({
  words = ['Developer', 'Designer', 'Problem Solver'],
  typingSpeed = 120,
  deletingSpeed = 60,
  pauseTime = 1500,
}) {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const fullText = words[currentWordIndex];

    const updateText = () => {
      if (!isDeleting) {
        // Typing forward
        setDisplayText(fullText.substring(0, displayText.length + 1));

        // When word is completely typed, pause then start deleting
        if (displayText === fullText) {
          setTimeout(() => setIsDeleting(true), pauseTime);
          return;
        }
      } else {
        // Backspacing
        setDisplayText(fullText.substring(0, displayText.length - 1));

        // When word is completely deleted, switch to next word
        if (displayText === '') {
          setIsDeleting(false);
          setCurrentWordIndex((prev) => (prev + 1) % words.length);
          return;
        }
      }
    };

    // Use deletingSpeed when erasing, typingSpeed when writing
    const currentSpeed = isDeleting ? deletingSpeed : typingSpeed;
    const timer = setTimeout(updateText, currentSpeed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, currentWordIndex, words, typingSpeed, deletingSpeed, pauseTime]);

  return (
    <span style={styles.container}>
      <span style={styles.text}>{displayText}</span>
      <span style={styles.cursor} aria-hidden="true">|</span>
    </span>
  );
}

const styles = {
  container: {
    fontFamily: 'monospace',
    fontSize: '2rem',
    fontWeight: 'bold',
    color: '#0070f3',
    display: 'inline-flex',
    alignItems: 'center',
  },
  text: {
    whiteSpace: 'pre',
  },
  cursor: {
    display: 'inline-block',
    marginLeft: '2px',
    animation: 'blink 1s step-end infinite',
    color: '#0070f3',
  },
};

```

---

### 2. Cursor Blink Animation (`index.css` or App CSS)

Add the keyframe animation to your global stylesheet to make the cursor blink:

```css
@keyframes blink {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0;
  }
}

```

---

### 3. Usage Example (`App.jsx`)

```jsx
import React from 'react';
import Typewriter from './Typewriter';

export default function App() {
  return (
    <div style={{ padding: '40px', fontFamily: 'sans-serif' }}>
      <h1>
        I am a{' '}
        <Typewriter
          words={['Full-Stack Engineer.', 'React Specialist.', 'UI/UX Enthusiast.']}
          typingSpeed={100}
          deletingSpeed={50}
          pauseTime={1200}
        />
      </h1>
    </div>
  );
}

```

---

### Core Mechanics

* **`substring()` Slicing:** Avoids string concatenation errors by indexing characters directly from `fullText` between `0` and `length ± 1`.
* **State Triad:** Tracks active word position (`currentWordIndex`), rendered string (`displayText`), and direction (`isDeleting`).
* **Clean Timer Lifecycle:** `clearTimeout(timer)` runs on every re-render to prevent race conditions or rapid speed glitches during component unmounts.

******************

Your Typewriter component is a good starting point. It demonstrates `useState`, `useEffect`, `setTimeout`, cleanup, and dynamic string manipulation.

However, there are **two important logic bugs** and several senior-level improvements worth making.

# **1. Problems in the current implementation**

### **Issue 1: Backspacing never starts correctly**

You have:

```javascript
if (displayText === fullText) {
  setTimeout(() => setIsDeleting(true), pauseTime);
  return;
}
```

The nested `setTimeout` is not stored or cleaned up.

Also, the outer effect schedules another timer while waiting for the pause. This can cause unexpected timing and stale callbacks.

**Better:** Use one timer per effect execution and select its delay based on the current state.

### **Issue 2: Word transition condition**

Your code:

```javascript
if (displayText === '') {
  setIsDeleting(false);
  setCurrentWordIndex((prev) => (prev + 1) % words.length);
  return;
}
```

This condition runs before the deletion update has completed.

When the displayed text contains one character, the component removes it. On the next render, `displayText === ''`, so the word index changes.

This works conceptually, but it makes the transition logic harder to reason about.

### **Issue 3: Empty words array**

If someone passes:

```javascript
<Typewriter words={[]} />
```

Then:

```javascript
words[currentWordIndex]
```

returns `undefined`.

You should validate the input.

### **Issue 4: Cursor animation**

Your JavaScript styles don't define the `@keyframes blink` animation. You correctly added it separately in CSS, but remember that the CSS file must be imported.

### **Issue 5: Accessibility**

Screen readers may announce every character as the text changes.

For a decorative typewriter effect, consider `aria-hidden="true"` on the animated text and provide a stable accessible description separately.

# **2. Improved Typewriter component**

This implementation fixes the timer lifecycle, handles empty inputs, supports reduced motion, and makes the typing logic easier to maintain.

**Typewriter.jsx**

```javascript

import React, { useEffect, useState } from "react";
import "./Typewriter.css";

export default function Typewriter({
  words = ["Developer", "Designer", "Problem Solver"],
  typingSpeed = 120,
  deletingSpeed = 60,
  pauseTime = 1500,
}) {
  const validWords = words.filter(
    (word) => typeof word === "string"
  );

  const [wordIndex, setWordIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (validWords.length === 0) return;

    const currentWord = validWords[wordIndex];

    let delay = isDeleting ? deletingSpeed : typingSpeed;

    if (!isDeleting && displayText === currentWord) {
      delay = pauseTime;
    }

    const timer = setTimeout(() => {
      if (!isDeleting) {
        if (displayText === currentWord) {
          setIsDeleting(true);
        } else {
          setDisplayText(
            currentWord.slice(0, displayText.length + 1)
          );
        }
      } else {
        if (displayText === "") {
          setIsDeleting(false);
          setWordIndex((prev) => (prev + 1) % validWords.length);
        } else {
          setDisplayText(
            currentWord.slice(0, displayText.length - 1)
          );
        }
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [
    displayText,
    isDeleting,
    wordIndex,
    validWords,
    typingSpeed,
    deletingSpeed,
    pauseTime,
  ]);

  if (validWords.length === 0) return null;

  return (
    <span className="typewriter-container">
      <span aria-hidden="true">{displayText}</span>
      <span className="typewriter-cursor" aria-hidden="true">
        |
      </span>
    </span>
  );
}

```

**Important implementation detail:** `validWords` is reconstructed on every render. For this example it works, but the effect will be recreated on every render. For a production implementation, stabilize the filtered words with `useMemo`, or validate the `words` prop outside the component.

# **3. CSS animation**

**Typewriter.css**

```css

.typewriter-container {
  display: inline-flex;
  align-items: center;
  font-family: monospace;
  font-size: 2rem;
  font-weight: bold;
  color: #0070f3;
}

.typewriter-cursor {
  display: inline-block;
  margin-left: 2px;
  animation: blink 1s step-end infinite;
}

@keyframes blink {
  0%, 100% {
    opacity: 1;
  }

  50% {
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .typewriter-cursor {
    animation: none;
  }
}

```

# **4. Senior-level improvements**

| Requirement                       | Recommended solution             |
| --------------------------------- | -------------------------------- |
| Avoid timer leaks                 | `clearTimeout()`                 |
| Prevent stale callbacks           | Correct effect dependencies      |
| Handle empty array                | Input validation                 |
| Support changing words            | Reset or reconcile current index |
| Avoid unnecessary effect restarts | Stable `words` reference         |
| Accessibility                     | Stable accessible text           |
| Reduced motion                    | `prefers-reduced-motion`         |
| Variable typing speed             | Configurable delay               |
| Pause before deletion             | Dedicated pause state or timer   |
| Component testing                 | Fake timers with Jest/Vitest     |

# **5. Important React interview concepts**

This component can be used to explain several React concepts.

**Q1. Why use&#x20;**`setTimeout`**&#x20;instead of&#x20;**`setInterval`**?**

`setTimeout` allows the next update to be scheduled after the previous state transition. This makes it easier to use different typing and deletion speeds and pause between words.

**Q2. Why clear the timer in&#x20;**`useEffect`**&#x20;cleanup?**

To prevent an outdated timer from updating state after the effect has been replaced or the component has unmounted.

**Q3. Why does&#x20;**`useEffect`**&#x20;run repeatedly?**

Because `displayText`, `isDeleting`, and `wordIndex` are dependencies. Every relevant state update causes React to run cleanup and schedule the next transition.

**Q4. What happens in React Strict Mode?**

In development, React may perform an additional effect setup and cleanup cycle to help detect unsafe side effects. Correct timer cleanup prevents duplicate active timers.

**Q5. Why not use&#x20;**`useMemo`**&#x20;for&#x20;**`displayText`**?**

Because `displayText` changes over time. It represents state, not a value that can simply be derived from other current state.

# **6. Additional senior-level machine-coding challenges**

1. Implement a typewriter effect with multiple sentences and punctuation-aware pauses.
2. Add a pause/resume button.
3. Add a blinking cursor that disappears during deletion.
4. Support dynamic changes to the `words` prop without restarting incorrectly.
5. Add a maximum typing duration.
6. Support Unicode characters, including emoji, without splitting surrogate pairs.
7. Add a skip-animation option for reduced-motion preferences.
8. Implement the same component using a custom `useTypewriter` hook.

**One particularly important interview detail:** JavaScript string indexing and `slice()` operate on UTF-16 code units, not complete Unicode characters. An emoji can occupy two code units. For Unicode-safe character-by-character typing, use `Array.from(currentWord)` and slice the resulting array instead.

# **Advanced React Typewriter Effect — Senior-Level Implementation**

We can implement all eight requirements using a reusable `useTypewriter` custom hook.

The key design decisions are:

* Use `Array.from()` for Unicode-safe character handling.
* Use one `setTimeout` per typing step, with cleanup.
* Use refs to preserve timer-related values without unnecessary renders.
* Keep the current word and character position when `words` changes.
* Pause the animation without losing progress.
* Use punctuation-aware delays.
* Respect the browser's reduced-motion preference.

## **1. Custom&#x20;**`useTypewriter`**&#x20;hook**

This implementation supports:

| Requirement        | Implementation                                               |
| ------------------ | ------------------------------------------------------------ |
| Multiple sentences | `words` array                                                |
| Punctuation pauses | Different delays for `.`, `!`, `?`, `,`, `;`, `:`            |
| Pause/resume       | `isPaused`, `pause()`, `resume()`                            |
| Blinking cursor    | `isDeleting` state                                           |
| Dynamic words      | Preserve the current position where possible                 |
| Maximum duration   | Complete the current sentence when its time limit is reached |
| Unicode            | `Array.from()`                                               |
| Reduced motion     | `skipAnimation` and `prefers-reduced-motion`                 |

```javascript

import { useCallback, useEffect, useRef, useState } from "react";

const DEFAULT_WORDS = [
  "Welcome to React.",
  "Building modern applications!",
  "JavaScript is powerful 🚀",
];

export function useTypewriter({
  words = DEFAULT_WORDS,
  typingSpeed = 100,
  deletingSpeed = 50,
  pauseTime = 1200,
  punctuationPauses = {
    ".": 1000,
    "!": 1000,
    "?": 1000,
    ",": 400,
    ";": 500,
    ":": 500,
  },
  skipAnimation = false,
  maxTypingDuration = 10000,
}) {
  const safeWords = Array.isArray(words)
    ? words.filter((word) => typeof word === "string")
    : [];

  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const wordStartTime = useRef(Date.now());
  const pausedDuration = useRef(0);
  const pauseStartedAt = useRef(null);
  const previousWords = useRef(safeWords);

  const currentWord = safeWords[wordIndex] ?? "";
  const characters = Array.from(currentWord);

  const displayText = characters.slice(0, charIndex).join("");

  // Handle dynamic changes to words.
  useEffect(() => {
    const previous = previousWords.current;
    const oldWord = previous[wordIndex];
    const newWord = safeWords[wordIndex];

    if (oldWord !== newWord) {
      const oldCharacters = Array.from(oldWord ?? "");
      const newCharacters = Array.from(newWord ?? "");

      // Preserve the typed prefix only when it still matches.
      const currentPrefix = oldCharacters
        .slice(0, charIndex)
        .join("");

      const newPrefix = newCharacters
        .slice(0, charIndex)
        .join("");

      if (currentPrefix !== newPrefix) {
        setCharIndex(0);
        setIsDeleting(false);
        wordStartTime.current = Date.now();
        pausedDuration.current = 0;
      } else {
        setCharIndex(
          Math.min(charIndex, newCharacters.length)
        );
      }
    }

    // If the current index no longer exists, move to the first word.
    if (wordIndex >= safeWords.length) {
      setWordIndex(0);
      setCharIndex(0);
      setIsDeleting(false);
    }

    previousWords.current = safeWords;
  }, [safeWords, wordIndex, charIndex]);

  const pause = useCallback(() => {
    setIsPaused(true);
    pauseStartedAt.current = Date.now();
  }, []);

  const resume = useCallback(() => {
    if (pauseStartedAt.current !== null) {
      pausedDuration.current +=
        Date.now() - pauseStartedAt.current;

      pauseStartedAt.current = null;
    }

    setIsPaused(false);
  }, []);

  const skipToNextWord = useCallback(() => {
    setWordIndex((index) =>
      safeWords.length ? (index + 1) % safeWords.length : 0
    );

    setCharIndex(0);
    setIsDeleting(false);
    wordStartTime.current = Date.now();
    pausedDuration.current = 0;
  }, [safeWords.length]);

  useEffect(() => {
    if (!safeWords.length || isPaused || skipAnimation) {
      return;
    }

    const fullWord = Array.from(safeWords[wordIndex] ?? "");

    if (!fullWord.length) {
      return;
    }

    // Maximum active typing duration for the current sentence.
    const elapsed =
      Date.now() -
      wordStartTime.current -
      pausedDuration.current;

    if (!isDeleting && elapsed >= maxTypingDuration) {
      setCharIndex(fullWord.length);
      setIsDeleting(true);
      return;
    }

    let delay;

    if (isDeleting) {
      delay = deletingSpeed;
    } else if (charIndex === fullWord.length) {
      delay = pauseTime;
    } else {
      const nextCharacter = fullWord[charIndex];
      delay =
        typingSpeed +
        (punctuationPauses[nextCharacter] ?? 0);
    }

    const timer = setTimeout(() => {
      if (!isDeleting) {
        if (charIndex < fullWord.length) {
          setCharIndex((index) => index + 1);
        } else {
          setIsDeleting(true);
        }
      } else {
        if (charIndex > 0) {
          setCharIndex((index) => index - 1);
        } else {
          setIsDeleting(false);

          setWordIndex((index) =>
            (index + 1) % safeWords.length
          );

          wordStartTime.current = Date.now();
          pausedDuration.current = 0;
        }
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [
    safeWords,
    wordIndex,
    charIndex,
    isDeleting,
    isPaused,
    skipAnimation,
    typingSpeed,
    deletingSpeed,
    pauseTime,
    punctuationPauses,
    maxTypingDuration,
  ]);

  // Reduced-motion mode displays the current sentence immediately.
  const finalText = skipAnimation
    ? safeWords[0] ?? ""
    : displayText;

  return {
    displayText: finalText,
    isDeleting,
    isPaused,
    pause,
    resume,
    skipToNextWord,
  };
}

```

## **2. Important improvements to the hook**

There are two details worth correcting before using this in a production project:

1. The filtered `words` array and default punctuation configuration should have stable references. Otherwise, the effect is unnecessarily restarted after renders.
2. Reduced-motion support should detect the browser preference automatically, not rely only on a manually supplied prop.

Here is the corrected hook. It replaces the implementation above.

```javascript

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

const DEFAULT_WORDS = [
  "Welcome to React.",
  "Building modern applications!",
  "JavaScript is powerful 🚀",
];

const DEFAULT_PUNCTUATION_PAUSES = {
  ".": 700,
  "!": 700,
  "?": 700,
  ",": 300,
  ";": 400,
  ":": 400,
};

export function useTypewriter({
  words = DEFAULT_WORDS,
  typingSpeed = 100,
  deletingSpeed = 50,
  pauseTime = 1200,
  punctuationPauses = DEFAULT_PUNCTUATION_PAUSES,
  skipAnimation = false,
  maxTypingDuration = 10000,
}) {
  const safeWords = useMemo(
    () =>
      Array.isArray(words)
        ? words.filter((word) => typeof word === "string")
        : [],
    [words]
  );

  const pauses = useMemo(
    () => ({
      ...DEFAULT_PUNCTUATION_PAUSES,
      ...punctuationPauses,
    }),
    [punctuationPauses]
  );

  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const wordStartTime = useRef(Date.now());
  const pausedDuration = useRef(0);
  const pauseStartedAt = useRef(null);
  const previousWords = useRef(safeWords);

  const currentWord = safeWords[wordIndex] ?? "";
  const characters = Array.from(currentWord);
  const displayText = characters.slice(0, charIndex).join("");

  // Detect the operating system/browser motion preference.
  useEffect(() => {
    const mediaQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const updatePreference = () =>
      setReducedMotion(mediaQuery.matches);

    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);

    return () =>
      mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  // Reconcile state when the words prop changes.
  useEffect(() => {
    const oldWord = previousWords.current[wordIndex];
    const newWord = safeWords[wordIndex];

    if (oldWord !== newWord) {
      const oldPrefix = Array.from(oldWord ?? "")
        .slice(0, charIndex)
        .join("");

      const newCharacters = Array.from(newWord ?? "");
      const newPrefix = newCharacters
        .slice(0, charIndex)
        .join("");

      if (oldPrefix !== newPrefix) {
        setCharIndex(0);
        setIsDeleting(false);
        wordStartTime.current = Date.now();
        pausedDuration.current = 0;
      } else {
        setCharIndex(
          Math.min(charIndex, newCharacters.length)
        );
      }
    }

    if (wordIndex >= safeWords.length) {
      setWordIndex(0);
      setCharIndex(0);
      setIsDeleting(false);
    }

    previousWords.current = safeWords;
  }, [safeWords, wordIndex, charIndex]);

  const pause = useCallback(() => {
    if (!isPaused) {
      pauseStartedAt.current = Date.now();
      setIsPaused(true);
    }
  }, [isPaused]);

  const resume = useCallback(() => {
    if (pauseStartedAt.current !== null) {
      pausedDuration.current +=
        Date.now() - pauseStartedAt.current;

      pauseStartedAt.current = null;
    }

    setIsPaused(false);
  }, []);

  const skipToNextWord = useCallback(() => {
    if (!safeWords.length) return;

    setWordIndex((index) => (index + 1) % safeWords.length);
    setCharIndex(0);
    setIsDeleting(false);

    wordStartTime.current = Date.now();
    pausedDuration.current = 0;
  }, [safeWords.length]);

  const shouldSkip = skipAnimation || reducedMotion;

  useEffect(() => {
    if (!safeWords.length || isPaused || shouldSkip) {
      return;
    }

    const fullWord = Array.from(safeWords[wordIndex] ?? "");

    if (!fullWord.length) return;

    const elapsed =
      Date.now() -
      wordStartTime.current -
      pausedDuration.current;

    // Finish the current sentence if its active typing time expires.
    if (!isDeleting && elapsed >= maxTypingDuration) {
      setCharIndex(fullWord.length);
      setIsDeleting(true);
      return;
    }

    let delay;

    if (isDeleting) {
      delay = deletingSpeed;
    } else if (charIndex === fullWord.length) {
      delay = pauseTime;
    } else {
      // Pause after punctuation before typing the next character.
      const previousCharacter =
        charIndex > 0 ? fullWord[charIndex - 1] : "";

      delay =
        typingSpeed +
        (pauses[previousCharacter] ?? 0);
    }

    const timer = setTimeout(() => {
      if (!isDeleting) {
        if (charIndex < fullWord.length) {
          setCharIndex((index) => index + 1);
        } else {
          setIsDeleting(true);
        }
      } else {
        if (charIndex > 0) {
          setCharIndex((index) => index - 1);
        } else {
          setIsDeleting(false);
          setWordIndex(
            (index) => (index + 1) % safeWords.length
          );

          wordStartTime.current = Date.now();
          pausedDuration.current = 0;
        }
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [
    safeWords,
    wordIndex,
    charIndex,
    isDeleting,
    isPaused,
    shouldSkip,
    typingSpeed,
    deletingSpeed,
    pauseTime,
    pauses,
    maxTypingDuration,
  ]);

  return {
    displayText: shouldSkip
      ? safeWords[0] ?? ""
      : displayText,
    isDeleting,
    isPaused,
    pause,
    resume,
    skipToNextWord,
  };
}

```

**Dynamic props note:** Keep the `words` array stable in the parent when possible, for example with `useMemo`. When the current sentence changes, the hook preserves the typed prefix if it still matches. Otherwise, it starts that sentence again.

## **3. Component using the custom hook**

```javascript

import React from "react";
import { useTypewriter } from "./useTypewriter";
import "./Typewriter.css";

export default function Typewriter({
  words,
  typingSpeed = 100,
  deletingSpeed = 50,
  pauseTime = 1200,
  skipAnimation = false,
  maxTypingDuration = 10000,
}) {
  const {
    displayText,
    isDeleting,
    isPaused,
    pause,
    resume,
    skipToNextWord,
  } = useTypewriter({
    words,
    typingSpeed,
    deletingSpeed,
    pauseTime,
    skipAnimation,
    maxTypingDuration,
  });

  return (
    <div className="typewriter">
      <span className="typewriter-text" aria-live="off">
        {displayText}
      </span>

      {!isDeleting && (
        <span
          className="typewriter-cursor"
          aria-hidden="true"
        >
          |
        </span>
      )}

      <div className="typewriter-controls">
        <button onClick={isPaused ? resume : pause}>
          {isPaused ? "Resume" : "Pause"}
        </button>

        <button onClick={skipToNextWord}>
          Skip
        </button>
      </div>
    </div>
  );
}

```

## **4. CSS**

```css

.typewriter {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.typewriter-text {
  font-size: 28px;
  font-weight: 600;
}

.typewriter-cursor {
  display: inline-block;
  margin-left: 3px;
  animation: blink 0.8s step-end infinite;
}

.typewriter-controls {
  display: flex;
  gap: 10px;
}

.typewriter-controls button {
  padding: 8px 14px;
  cursor: pointer;
}

@keyframes blink {
  50% {
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .typewriter-cursor {
    animation: none;
  }
}

```

## **5. Usage example**

```javascript

import React, { useMemo } from "react";
import Typewriter from "./Typewriter";

export default function App() {
  const words = useMemo(
    () => [
      "Hello, welcome to React!",
      "Building scalable applications.",
      "Let's explore JavaScript 🚀",
      "Performance matters, doesn't it?",
    ],
    []
  );

  return (
    <Typewriter
      words={words}
      typingSpeed={100}
      deletingSpeed={50}
      pauseTime={1500}
      maxTypingDuration={10000}
    />
  );
}

```

## **6. Senior-level interview explanations**

**Q1. Why use&#x20;**`Array.from()`**&#x20;instead of&#x20;**`split("")`**?**

JavaScript strings use UTF-16 encoding. Some Unicode characters, such as many emoji, use two code units.

```javascript
const text = "🚀";

console.log(text.length);          // 2
console.log(text.split("").length); // 2
console.log(Array.from(text).length); // 1
```

`Array.from()` iterates Unicode code points, so it avoids splitting a surrogate pair. Note that complex emoji made from multiple code points joined together may still need grapheme-cluster handling with `Intl.Segmenter`.

**Q2. Why use&#x20;**`setTimeout`**&#x20;instead of&#x20;**`setInterval`**?**

* Each character can have a different delay.
* Punctuation can introduce additional pauses.
* Each step can schedule the next step based on the current state.
* Cleanup is straightforward when the component unmounts or pauses.

**Q3. Why use refs for timing information?**

Values such as the start timestamp and accumulated pause duration do not need to trigger rendering. `useRef` stores them across renders without causing additional renders.

**Q4. How do you avoid stale closures?**

The effect reads the current state through its dependencies. React cleans up the previous timeout and creates a new one when those dependencies change.

**Q5. What happens in React Strict Mode?**

In development, React may run an additional effect setup/cleanup cycle. Correct timeout cleanup prevents duplicate timers from continuing.

**Q6. What does the maximum typing duration mean?**

In this implementation, it limits the active typing time for one sentence. Time spent paused is excluded. When the limit is reached, the remaining sentence is displayed and the normal deletion cycle continues.

**Q7. How should accessibility work?**

The animated text uses `aria-live="off"` to avoid announcing every character. If the text communicates important information, provide a separate stable accessible description rather than relying on the animation.

## **7. Important production edge cases**

The implementation above is an interview-ready foundation, but I would discuss these additional cases before shipping it:

1. **Empty words array:** Render an empty result and do not schedule timers.
2. **Dynamic removal of the current word:** Reset or move to a valid index.
3. **Dynamic replacement of the current sentence:** Preserve the prefix only if it still matches.
4. **Unmount during typing:** Clear the active timeout.
5. **Pause during typing:** Preserve the current character index.
6. **Very long sentence:** Apply the maximum-duration rule.
7. **Emoji and combined Unicode characters:** Use `Intl.Segmenter` if complete user-perceived characters are required.
8. **Reduced motion:** Show static text rather than running the animation.

**Interview takeaway:** The difficult part is not displaying one character at a time. It is coordinating timers, state transitions, dynamic props, Unicode, cleanup, accessibility, and user interaction without introducing race conditions.
