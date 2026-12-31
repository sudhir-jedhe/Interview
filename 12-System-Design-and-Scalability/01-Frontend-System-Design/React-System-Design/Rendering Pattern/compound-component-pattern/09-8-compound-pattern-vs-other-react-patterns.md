# 8. Compound Pattern vs Other React Patterns

Compound components solve a very specific problem.

Let’s compare.

---

## Compound vs Provider Pattern

Provider Pattern:

- Shares state globally
- Used for cross-app data

Compound Pattern:

- Shares state locally
- Used for one specific component

Compound uses Provider under the hood.

---

## Compound vs HOC Pattern

HOC:

- Wraps a component
- Adds behavior

Compound:

- Provides child slots
- Consumer composes

Compound is more declarative.

---

## Compound vs Render Props

Render Props:

- Pass function
- Get shared state via arguments

Compound:

- Use context
- Children get behavior automatically

Compound is cleaner.

---

## Compound vs Hooks Pattern

Hooks:

- Reuse logic
- No shared JSX

Compound:

- Reuse layout
- Share JSX + state

Both are used together.

---

