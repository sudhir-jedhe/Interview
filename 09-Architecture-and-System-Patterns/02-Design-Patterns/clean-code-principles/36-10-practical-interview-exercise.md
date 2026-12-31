# **10. Practical interview exercise**

Identify which clean-code principle is being violated.

**Test your understanding**

5/5 answered

**1. The same tax calculation is copied into five different React components.**

KISS

DRY

YAGNI

Composition

**Correct answer: DRY**

The same business rule has multiple implementations. Centralize the authoritative calculation.

**2. A developer creates a complex plugin architecture for a simple profile page that only needs to display three fields.**

YAGNI

DRY

SRP

LSP

**Correct answer: YAGNI**

The architecture includes speculative functionality that is not required.

**3. A component uses deeply nested conditions for a simple eligibility check.**

Composition

KISS

DRY

DIP

**Correct answer: KISS**

The implementation can be simplified without changing the business rule.

**4. One component handles API communication, validation, calculations, and rendering.**

YAGNI

Composition

Separation of Concerns

OCP

**Correct**

Unrelated application responsibilities are mixed together.

**5. A dashboard uses a large inheritance hierarchy for reusable cards, even though the cards mostly differ in content.**

DRY

KISS

Composition over Inheritance

YAGNI

**Correct**

The layout can be reused through composition and children rather than a rigid hierarchy.

# **Score: 2/5**

Retry quiz

