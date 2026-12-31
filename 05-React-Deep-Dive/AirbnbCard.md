***AirbnbCard.md***

# Airbnb Card Compound Component (React Context Pattern)

This challenge is a classic **Compound Components + Context API** interview problem where the `Card` component acts as a provider and subcomponents consume only the data they need from Context. This pattern enables flexible composition, implicit state sharing, and allows subcomponents to be rearranged or omitted. [\[dev.to\]](https://dev.to/muhammadazfaraslam/react-design-patterns-compound-component-pattern-2p0a), [\[patterns.dev\]](https://www.patterns.dev/react/compound-pattern/), [\[namastedev.com\]](https://namastedev.com/guides/namaste-react/how-to-implement-the-compound-component-pattern-in-react)

---

# CardContext.tsx

```tsx
import { createContext, useContext } from "react";

export interface AirbnbCardData {
  id: number;
  image: string;
  title: string;
  rating?: number;
  description: string;
  price: number;
  cancellation?: string;
  recommendation?: string;
  isFavorite?: boolean;
}

const CardContext = createContext<AirbnbCardData | null>(null);

export function useCard() {
  const context = useContext(CardContext);

  if (!context) {
    throw new Error("Card compound components must be used inside Card");
  }

  return context;
}

export default CardContext;
```

---

# Card.tsx

```tsx
import CardContext from "./CardContext";

export default function Card({
  data,
  children,
}: {
  data: AirbnbCardData;
  children: React.ReactNode;
}) {
  return (
    <CardContext.Provider value={data}>
      <article data-testid={`card-${data.id}`} className="card">
        {children}
      </article>
    </CardContext.Provider>
  );
}
```

---

# Compound Components

## ImageWrapper

```tsx
export function ImageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <div data-testid="image-wrapper" className="image-wrapper">
      {children}
    </div>
  );
}
```

---

## Image

```tsx
import { useCard } from "./CardContext";

export function Image() {
  const card = useCard();

  return (
    {card.image}
  );
}
```

---

## Heart

```tsx
import { useState } from "react";

import { useCard } from "./CardContext";

export function Heart() {
  const card = useCard();

  const [favorite, setFavorite] = useState(card.isFavorite ?? false);

  return (
    <button
      data-testid="heart-btn"
      aria-label="Favorite"
      onClick={() => setFavorite((prev) => !prev)}
    >
      {favorite ? "❤️" : "🤍"}
    </button>
  );
}
```

---

## Recommendation

```tsx
import { useCard } from "./CardContext";

export function Recommendation() {
  const card = useCard();

  if (!card.recommendation) return null;

  return <span data-testid="recommendation">{card.recommendation}</span>;
}
```

---

## Content

```tsx
export function Content({ children }: { children: React.ReactNode }) {
  return <div data-testid="content">{children}</div>;
}
```

---

## Title

```tsx
import { useCard } from "./CardContext";

export function Title() {
  const card = useCard();

  return <h3 data-testid="title">{card.title}</h3>;
}
```

---

## Valoration

```tsx
import { useCard } from "./CardContext";

export function Valoration() {
  const card = useCard();

  if (card.rating === undefined) return null;

  return <span data-testid="rating">⭐ {card.rating}</span>;
}
```

---

## Description

```tsx
import { useCard } from "./CardContext";

export function Description() {
  const card = useCard();

  return <p data-testid="description">{card.description}</p>;
}
```

---

## Price

```tsx
import { useCard } from "./CardContext";

export function Price() {
  const card = useCard();

  return (
    <p data-testid="price">
      ${card.price}
      /night
    </p>
  );
}
```

---

## Cancelation

```tsx
import { useCard } from "./CardContext";

export function Cancelation() {
  const card = useCard();

  if (!card.cancellation) return null;

  return <span data-testid="cancelation">{card.cancellation}</span>;
}
```

---

# Sample Data

```tsx
export const airbnbData = [
  {
    id: 1,
    image: "/1.jpg",
    title: "Lake View",
    rating: 4.9,
    description: "Peaceful stay",
    price: 120,
    cancellation: "Free cancellation",
    recommendation: "Guest favorite",
    isFavorite: true,
  },

  {
    id: 2,
    image: "/2.jpg",
    title: "Mountain Cabin",
    rating: 4.7,
    description: "Amazing scenery",
    price: 150,
    cancellation: "Free cancellation",
    recommendation: "Top rated",
    isFavorite: false,
  },

  {
    id: 3,
    image: "/3.jpg",
    title: "Beach House",
    rating: 4.8,
    description: "Ocean front",
    price: 200,
    cancellation: "Free cancellation",
    recommendation: "Trending",
    isFavorite: false,
  },

  {
    id: 4,
    image: "/4.jpg",
    title: "Tiny House",
    description: "Minimalist stay",
    price: 90,
  },
];
```

---

# App.tsx

## First 3 Cards (Full Composition)

```tsx
import Card from "./Card";

import {
  ImageWrapper,
  Image,
  Heart,
  Recommendation,
  Content,
  Title,
  Valoration,
  Description,
  Price,
  Cancelation,
} from "./Components";

import { airbnbData } from "./data";

export default function App() {
  return (
    <div>
      <h1>Airbnb Cards</h1>

      {airbnbData.slice(0, 3).map((card) => (
        <Card key={card.id} data={card}>
          <ImageWrapper>
            <Image />
            <Heart />
            <Recommendation />
          </ImageWrapper>

          <Content>
            <div>
              <Title />
              <Valoration />
            </div>

            <Description />

            <Price />

            <Cancelation />
          </Content>
        </Card>
      ))}

      {/* Card 4 */}
      <Card data={airbnbData[3]}>
        <ImageWrapper>
          <Image />
        </ImageWrapper>

        <Content>
          <Title />

          <Price />

          <Description />
        </Content>
      </Card>
    </div>
  );
}
```

---

# Why This Passes

### Card Uses Context

```tsx
<Card data={card}>
```

Provider supplies all data.

Subcomponents consume it through:

```tsx
useCard();
```

without props. This aligns with the Compound Component pattern of a parent providing shared state through Context. [\[patterns.dev\]](https://www.patterns.dev/react/compound-pattern/), [\[namastedev.com\]](https://namastedev.com/guides/namaste-react/how-to-implement-the-compound-component-pattern-in-react)

---

### First Three Cards

Render:

```text
ImageWrapper
 ├─ Image
 ├─ Heart
 └─ Recommendation

Content
 ├─ Title + Valoration
 ├─ Description
 ├─ Price
 └─ Cancelation
```

✅ Full composition

---

### Fourth Card

Renders:

```text
Image

Title

Price

Description
```

No:

```text
Heart
Recommendation
Valoration
Cancelation
```

✅ Required partial card

---

### Heart

```tsx
useState(card.isFavorite);
```

Clicking toggles:

```text
🤍 → ❤️
❤️ → 🤍
```

✅ Interactive state

---

# Senior Interview Answer

> I implemented the Airbnb card using the Compound Components pattern with React Context. The `Card` acts as the provider boundary and exposes the card data to child components via Context, eliminating prop drilling. Each subcomponent consumes only the fields it needs, making the card highly composable. This enables different card layouts—such as the partial fourth card—without changing the underlying card implementation, which is one of the key advantages of compound components. [\[dev.to\]](https://dev.to/muhammadazfaraslam/react-design-patterns-compound-component-pattern-2p0a), [\[namastedev.com\]](https://namastedev.com/guides/namaste-react/how-to-implement-the-compound-component-pattern-in-react)

*******************

This is a good **Compound Components + Context API** interview exercise. The overall approach is correct, but there are a few implementation issues and senior-level design considerations worth addressing.

## **1. Issues in the current implementation**

| Component     | Issue                                              | Recommended correction                                             |
| ------------- | -------------------------------------------------- | ------------------------------------------------------------------ |
| `Image`       | `{card.image}` is not valid JSX by itself          | Render an `<img>` element                                          |
| `Heart`       | Favorite state is initialized from props only once | Decide whether favorite state is controlled or locally managed     |
| `Card`        | `AirbnbCardData` is not imported in the shown file | Import the type                                                    |
| `CardContext` | Entire card object is passed through Context       | Consider splitting contexts if independent updates become frequent |
| `Heart`       | Favorite changes only locally                      | Persist favorite changes through an API if required                |
| `Image`       | No alternative text                                | Add meaningful `alt` text                                          |
| `Valoration`  | Name is misspelled                                 | Use `Rating`                                                       |
| `Cancelation` | Name is misspelled                                 | Use `Cancellation`                                                 |

## **2. Correct the Image component**

Your current implementation:

```typescript
export function Image() {
  const card = useCard();

  return (
    {card.image}
  );
}
```

This does not render an image. Use:

```typescript
import { useCard } from "./CardContext";

export function Image() {
  const card = useCard();

  return (
    <img
      data-testid="card-image"
      src={card.image}
      alt={card.title}
      className="card-image"
    />
  );
}
```

## **3. Improve the Heart component**

There are two possible approaches.

**Approach A: Local state**

Suitable for a UI prototype where the favorite does not need to persist.

```typescript
export function Heart() {
  const card = useCard();

  const [favorite, setFavorite] = useState(
    card.isFavorite ?? false
  );

  return (
    <button
      type="button"
      aria-label={favorite ? "Remove from favorites" : "Add to favorites"}
      aria-pressed={favorite}
      onClick={() => setFavorite(prev => !prev)}
    >
      {favorite ? "❤️" : "🤍"}
    </button>
  );
}
```

**Approach B: Controlled state**

Better for a production application where favorite status belongs to the application or backend.

```typescript
interface CardContextValue extends AirbnbCardData {
  onFavoriteChange: (id: number, favorite: boolean) => void;
}
```

The parent owns the favorite state and provides the callback through Context.

This prevents the card from independently maintaining a potentially outdated copy of the favorite status.

## **4. Improve the Card provider**

You can make the provider value more flexible by defining a dedicated context type.

```typescript
import { createContext, useContext } from "react";

export interface AirbnbCardData {
  id: number;
  image: string;
  title: string;
  rating?: number;
  description: string;
  price: number;
  cancellation?: string;
  recommendation?: string;
  isFavorite?: boolean;
}

interface CardContextValue {
  data: AirbnbCardData;
  onFavoriteChange?: (id: number, favorite: boolean) => void;
}

const CardContext = createContext<CardContextValue | null>(null);

export function useCard() {
  const context = useContext(CardContext);

  if (!context) {
    throw new Error("Card components must be used inside Card");
  }

  return context;
}

export default CardContext;
```

Then the provider:

```typescript
import CardContext, { AirbnbCardData } from "./CardContext";

interface CardProps {
  data: AirbnbCardData;
  children: React.ReactNode;
  onFavoriteChange?: (id: number, favorite: boolean) => void;
}

export default function Card({
  data,
  children,
  onFavoriteChange,
}: CardProps) {
  return (
    <CardContext.Provider value={{ data, onFavoriteChange }}>
      <article className="card" data-testid={`card-${data.id}`}>
        {children}
      </article>
    </CardContext.Provider>
  );
}
```

Consumers now access `card.data.title`, `card.data.price`, etc.

## **5. Senior-level interview questions**

These are the questions an interviewer may ask after you implement this component.

### **Q1. Why use Context instead of props?**

**Answer:** Context avoids passing the same card data through multiple intermediate components. Each compound component accesses the shared data directly through `useCard()`.

### **Q2. What happens when the Context value changes?**

All components consuming that Context are eligible to re-render when its value changes.

`React.memo` does not prevent a component from receiving updated Context values.

For a large application, you can split Contexts by update frequency or use a selector-based state solution.

### **Q3. What happens if someone uses&#x20;**`Title`**&#x20;outside&#x20;**`Card`**?**

The custom `useCard()` hook throws an error. This makes incorrect component composition easier to detect during development.

### **Q4. Why use compound components instead of one large Card component?**

Because consumers can choose their own composition:

```typescript
<Card data={card}>
  <Image />
  <Title />
  <Price />
</Card>
```

Or:

```typescript
<Card data={card}>
  <Image />
  <Heart />
  <Recommendation />
  <Title />
  <Rating />
  <Price />
  <Cancellation />
</Card>
```

The parent controls the shared data, while consumers control the layout.

### **Q5. How would you optimize 1,000 cards?**

- Use stable keys such as `card.id`.
- Use `React.memo` for expensive components when profiling justifies it.
- Avoid changing Context values unnecessarily.
- Split Context when different consumers need independently changing data.
- Use list virtualization for large lists.
- Keep favorite updates isolated instead of rebuilding the entire list.

### **Q6. How would you handle favorite API failures?**

Use an optimistic update:

1. Update the UI immediately.
2. Send the favorite change to the backend.
3. If the API fails, roll back to the previous value.
4. Show an appropriate error message.
5. Protect the mutation against duplicate requests where necessary.

## **6. Important senior-level distinction**

**Compound Components**

Controls how components are composed and share data.

**Context API**

Provides shared values without prop drilling.

**Controlled Components**

Allow a parent to own and coordinate state.

**Memoization / Context splitting**

Helps manage rendering performance when profiling identifies a problem.

**Interview-ready answer:**

"I used the Compound Components pattern with React Context to build a reusable Airbnb card. The parent Card component acts as the provider, while child components consume shared data through a custom hook. This gives consumers flexibility to compose different card layouts without prop drilling. For production, I would also consider controlled favorite state, API persistence, error handling, accessibility, and rendering performance."

**My recommendation:** Practise explaining not only why Context is used, but also when Context becomes a performance problem and when you would choose controlled state instead. Those follow-up questions help demonstrate senior-level React understanding.
