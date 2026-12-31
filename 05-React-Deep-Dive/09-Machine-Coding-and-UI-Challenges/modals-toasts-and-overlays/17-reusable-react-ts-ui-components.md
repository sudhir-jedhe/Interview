Below are three reusable UI components using **React + TypeScript + CSS**. These are suitable for a senior React developer UI coding round.

## **1. Popover / Modal with blurred and dark background**

Interactive demo

**Banking Dashboard**

# **₹1,25,000**

Available account balance

View account details

**Account details**

Account number: \*\*\*\* 4567

Account type: Savings

Available balance: ₹1,25,000

Close

Demo of the content panel. The implementation below adds a dark, blurred backdrop.

**React implementation**

```typescript
import { useEffect } from "react";
import "./Popover.css";

interface PopoverProps {
  open: boolean;
  onClose: () => void;
}

function Popover({ open, onClose }: PopoverProps) {
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    return () =>
      document.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="popover-overlay" onClick={onClose}>
      <div
        className="popover-content"
        role="dialog"
        aria-modal="true"
        aria-labelledby="popover-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="close-btn" onClick={onClose}>
          ✕
        </button>

        <h2 id="popover-title">Account Details</h2>
        <p>Account Number: **** 4567</p>
        <p>Balance: ₹1,25,000</p>
      </div>
    </div>
  );
}

export default Popover;
```

**CSS**

```css
.popover-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(6px);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.popover-content {
  position: relative;
  background: white;
  color: #222;
  padding: 30px;
  border-radius: 12px;
  width: min(400px, 90%);
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
}

.close-btn {
  position: absolute;
  right: 12px;
  top: 12px;
  cursor: pointer;
}
```

**Important interview points:**

- `position: fixed` and `inset: 0` cover the viewport.
- `rgba()` darkens the background.
- `backdrop-filter: blur()` blurs the content behind the overlay.
- `z-index` ensures the overlay appears above other content.
- Stop propagation to prevent clicking inside the dialog from closing it.

Note: This behaves like a modal dialog. A true popover is usually anchored to a trigger and does not necessarily block the background. A production modal should also trap focus and restore focus when closed.

## **2. Accordion**

Interactive demo

What is React?

React is a JavaScript library for building user interfaces using reusable components.

What are React Hooks?

What is Virtual DOM?

**React implementation**

```typescript
import { useState } from "react";

const items = [
  {
    title: "What is React?",
    content: "React is a JavaScript UI library."
  },
  {
    title: "What are Hooks?",
    content: "Hooks allow function components to use React features."
  },
  {
    title: "What is Virtual DOM?",
    content: "It is a representation of the UI used by React."
  }
];

function Accordion() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setActiveIndex(prev => prev === index ? null : index);
  };

  return (
    <div className="accordion">
      {items.map((item, index) => (
        <div className="accordion-item" key={item.title}>
          <button
            className="accordion-header"
            aria-expanded={activeIndex === index}
            aria-controls={`panel-${index}`}
            onClick={() => toggle(index)}
          >
            {item.title}
            <span>{activeIndex === index ? "−" : "+"}</span>
          </button>

          {activeIndex === index && (
            <div
              className="accordion-body"
              id={`panel-${index}`}
            >
              {item.content}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default Accordion;
```

**CSS**

```css
.accordion {
  width: 100%;
}

.accordion-item {
  border: 1px solid #ddd;
  margin-bottom: 8px;
  border-radius: 6px;
}

.accordion-header {
  width: 100%;
  padding: 16px;
  display: flex;
  justify-content: space-between;
  border: none;
  cursor: pointer;
  background: #f5f5f5;
}

.accordion-body {
  padding: 16px;
}
```

**Important interview points:**

- `useState` tracks the currently open accordion.
- `null` means all panels are closed.
- Clicking the same header closes it.
- This implementation allows only one panel open at a time.
- For multiple open panels, use an array or `Set` of open indexes.

## **3. Carousel**

Interactive demo

# **Savings Account**

Manage your savings and track your balance.

 Previous

1 / 3

Next 

**React implementation**

```typescript
import { useState } from "react";

const slides = [
  {
    title: "Savings Account",
    description: "Manage your savings."
  },
  {
    title: "Investment Portfolio",
    description: "Track your investments."
  },
  {
    title: "Payment History",
    description: "View your transactions."
  }
];

function Carousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex(prev =>
      (prev + 1) % slides.length
    );
  };

  const previousSlide = () => {
    setCurrentIndex(prev =>
      (prev - 1 + slides.length) % slides.length
    );
  };

  return (
    <div className="carousel">
      <div className="carousel-content">
        <h2>{slides[currentIndex].title}</h2>
        <p>{slides[currentIndex].description}</p>
      </div>

      <div className="carousel-controls">
        <button onClick={previousSlide}>
          Previous
        </button>

        <span>
          {currentIndex + 1} / {slides.length}
        </span>

        <button onClick={nextSlide}>
          Next
        </button>
      </div>

      <div className="carousel-dots">
        {slides.map((_, index) => (
          <button
            key={index}
            aria-label={`Go to slide ${index + 1}`}
            aria-current={currentIndex === index}
            onClick={() => setCurrentIndex(index)}
          >
            {currentIndex === index ? "●" : "○"}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Carousel;
```

**CSS**

```css
.carousel {
  width: 100%;
  max-width: 500px;
  margin: auto;
  padding: 20px;
  border: 1px solid #ddd;
  border-radius: 10px;
  text-align: center;
}

.carousel-content {
  min-height: 150px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.carousel-controls {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.carousel-dots {
  margin-top: 15px;
}

.carousel button {
  cursor: pointer;
  padding: 8px 14px;
}
```

**Important interview points:**

- `useState` tracks the current slide.
- Modulo (`%`) provides circular navigation.
- Dot indicators allow direct navigation.
- For production, consider touch/swipe support, keyboard controls, responsive images, and accessible announcements.
- Avoid automatic autoplay unless users can pause it.

## **Senior React interview comparison**

| Component | Main React concept                      | Important consideration                   |
| --------- | --------------------------------------- | ----------------------------------------- |
| Popover   | State, events, effects                  | Focus management, Escape, backdrop        |
| Accordion | State management, conditional rendering | Single vs multiple open panels            |
| Carousel  | State, list rendering                   | Navigation, accessibility, responsiveness |

**My recommendation for interview practice:** Implement each component first without any UI library. Then explain how you would make it reusable, accessible, responsive and testable. This demonstrates both React fundamentals and practical UI engineering.

In a Senior React Developer interview, I would explain this using four areas:

1. Reusability – build configurable components.
2. Accessibility – support keyboard and screen readers.
3. Responsiveness – work across mobile, tablet and desktop.
4. Testability – write unit, integration and accessibility tests.

Let's apply these to all three components.

# **1. Make components reusable**

The key principle is to avoid hardcoding business data inside components. Pass data and behavior through props.

### **A. Reusable Popover**

```typescript
interface PopoverProps {
  open: boolean;
  title?: string;
  children: React.ReactNode;
  onClose: () => void;
}

function Popover({
  open,
  title,
  children,
  onClose
}: PopoverProps) {
  if (!open) return null;

  return (
    <div className="popover-overlay" onClick={onClose}>
      <div
        className="popover-content"
        onClick={e => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={title}
      >
        <button onClick={onClose} aria-label="Close dialog">
          ×
        </button>

        {title && <h2>{title}</h2>}
        {children}
      </div>
    </div>
  );
}
```

Usage:

```typescript
<Popover
  open={isOpen}
  title="Account Details"
  onClose={() => setIsOpen(false)}
>
  <p>Account Number: ****4567</p>
  <p>Balance: ₹1,25,000</p>
</Popover>
```

The same component can display account details, payment confirmation or customer information.

### **B. Reusable Accordion**

```typescript
interface AccordionItem {
  id: string;
  title: string;
  content: React.ReactNode;
}

interface AccordionProps {
  items: AccordionItem[];
  allowMultiple?: boolean;
}

function Accordion({
  items,
  allowMultiple = false
}: AccordionProps) {
  const [openItems, setOpenItems] = useState<string[]>([]);

  const toggle = (id: string) => {
    setOpenItems(prev => {
      if (prev.includes(id)) {
        return prev.filter(item => item !== id);
      }

      return allowMultiple ? [...prev, id] : [id];
    });
  };

  return (
    <div>
      {items.map(item => {
        const isOpen = openItems.includes(item.id);

        return (
          <section key={item.id}>
            <button
              aria-expanded={isOpen}
              onClick={() => toggle(item.id)}
            >
              {item.title}
            </button>

            {isOpen && <div>{item.content}</div>}
          </section>
        );
      })}
    </div>
  );
}
```

Usage:

```typescript
<Accordion
  allowMultiple={false}
  items={[
    {
      id: "account",
      title: "Account Details",
      content: <p>Account information</p>
    },
    {
      id: "transactions",
      title: "Transactions",
      content: <p>Recent transactions</p>
    }
  ]}
/>
```

### **C. Reusable Carousel**

```typescript
interface CarouselProps {
  items: React.ReactNode[];
  initialIndex?: number;
}

function Carousel({
  items,
  initialIndex = 0
}: CarouselProps) {
  const [index, setIndex] = useState(initialIndex);

  if (items.length === 0) return null;

  const next = () => {
    setIndex(prev => (prev + 1) % items.length);
  };

  const previous = () => {
    setIndex(prev =>
      (prev - 1 + items.length) % items.length
    );
  };

  return (
    <div className="carousel">
      <div>{items[index]}</div>

      <button onClick={previous}>Previous</button>
      <button onClick={next}>Next</button>
    </div>
  );
}
```

Usage:

```typescript
<Carousel
  items={[
    <div key="1">Savings Account</div>,
    <div key="2">Investment Portfolio</div>,
    <div key="3">Payment History</div>
  ]}
/>
```

For production, I would also validate or normalize `initialIndex` and handle changes in the `items` array.

# **2. Make components accessible**

Accessibility means users should be able to operate the components using keyboards and screen readers, not just a mouse.

| Component       | Accessibility requirements                                               |
| --------------- | ------------------------------------------------------------------------ |
| Popover / modal | Escape to close, focus trap, restore focus, accessible name              |
| Accordion       | Native buttons, `aria-expanded`, `aria-controls`                         |
| Carousel        | Previous/Next buttons, slide labels, keyboard navigation, pause autoplay |

### **Popover accessibility**

- Use `role="dialog"` and `aria-modal="true"` for a modal.
- Move focus into the dialog when opened.
- Keep keyboard focus inside while open.
- Restore focus to the trigger when closed.
- Close with Escape.
- Don't close unexpectedly when interacting inside.

### **Accordion accessibility**

```typescript
<button
  id="heading-1"
  aria-expanded={isOpen}
  aria-controls="panel-1"
  onClick={toggle}
>
  Account Details
</button>

<div
  id="panel-1"
  role="region"
  aria-labelledby="heading-1"
  hidden={!isOpen}
>
  Account information
</div>
```

Native buttons provide keyboard activation with Enter and Space.

### **Carousel accessibility**

```typescript
<section
  aria-roledescription="carousel"
  aria-label="Banking services"
>
  <div
    role="group"
    aria-roledescription="slide"
    aria-label={`${index + 1} of ${items.length}`}
  >
    {items[index]}
  </div>

  <button onClick={previous} aria-label="Previous slide">
    Previous
  </button>

  <button onClick={next} aria-label="Next slide">
    Next
  </button>
</section>
```

# **3. Make components responsive**

I would follow a mobile-first approach.

**Example CSS:**

```css
/* Common mobile styles */
.popover-content {
  width: calc(100% - 32px);
  max-width: 450px;
  padding: 20px;
}

.accordion {
  width: 100%;
}

.carousel {
  width: 100%;
  overflow: hidden;
}

/* Tablet and desktop */
@media (min-width: 768px) {
  .popover-content {
    padding: 30px;
  }

  .accordion {
    max-width: 700px;
    margin: auto;
  }

  .carousel {
    max-width: 900px;
    margin: auto;
  }
}
```

Additional considerations:

- Popover should fit within the viewport and support scrolling for long content.
- Accordion headers should have comfortable touch targets.
- Carousel should support swipe gestures on mobile.
- Avoid fixed widths and heights where content can vary.
- Test at different viewport sizes and browser zoom levels.

# **4. Make components testable**

I would use **Jest or Vitest with React Testing Library** for component tests.

### **Popover test**

```typescript
import { render, screen, fireEvent } from "@testing-library/react";

test("closes popover when close button is clicked", () => {
  const onClose = vi.fn();

  render(
    <Popover open={true} title="Account Details" onClose={onClose}>
      <p>Account information</p>
    </Popover>
  );

  fireEvent.click(screen.getByRole("button", {
    name: /close dialog/i
  }));

  expect(onClose).toHaveBeenCalled();
});
```

### **Accordion test**

```typescript
test("opens accordion when clicked", () => {
  render(
    <Accordion
      items={[
        {
          id: "account",
          title: "Account Details",
          content: "Account information"
        }
      ]}
    />
  );

  fireEvent.click(
    screen.getByRole("button", { name: "Account Details" })
  );

  expect(
    screen.getByText("Account information")
  ).toBeInTheDocument();
});
```

### **Carousel test**

```typescript
test("moves to the next slide", () => {
  render(
    <Carousel
      items={[
        <div key="1">Savings</div>,
        <div key="2">Investments</div>
      ]}
    />
  );

  fireEvent.click(screen.getByRole("button", {
    name: "Next"
  }));

  expect(screen.getByText("Investments"))
    .toBeInTheDocument();
});
```

### **Testing checklist**

| Test type     | What I would verify                        |
| ------------- | ------------------------------------------ |
| Unit          | State changes and event handlers           |
| Integration   | Component works with parent components     |
| Accessibility | Keyboard, ARIA attributes, focus           |
| Responsive    | Mobile, tablet and desktop                 |
| Edge cases    | Empty data, long text, rapid clicks        |
| E2E           | Complete user interaction using Playwright |

# **5. Interview-ready senior-level answer**

I would approach reusable UI component development using four important principles.

**First, reusability:** I would create configurable components using TypeScript interfaces, props, children and callback functions. For example, the same accordion component should support both single-open and multiple-open modes.

**Second, accessibility:** I would follow semantic HTML, keyboard navigation and appropriate ARIA attributes. For a modal, I would implement focus trapping, Escape handling and focus restoration. For an accordion, I would use aria-expanded and aria-controls.

**Third, responsiveness:** I would follow a mobile-first CSS approach, use flexible layouts, relative dimensions and media queries. I would also support touch interactions for carousels.

**Fourth, testability:** I would use React Testing Library with Jest or Vitest to test user interactions, state changes, accessibility and edge cases. For complete user journeys, I would use Playwright.

Finally, I would document reusable components in Storybook and establish consistent coding standards so other developers can easily understand and reuse them.

## **6. Senior-level challenge**

Imagine your interviewer asks:

**"You developed a reusable Modal component, and eight different teams are using it. One team needs a confirmation modal, another needs a form modal, and another needs a modal with an API loading state. How would you design it without creating a component with 30 different props?"**

My recommendation: think about **composition over configuration**.

Instead of adding props for every possible requirement, design a modal with reusable building blocks such as:

- `Modal`
- `Modal.Header`
- `Modal.Body`
- `Modal.Footer`

This keeps the component flexible without making its API unnecessarily complicated.

Let's build an **auto-playing React Carousel** with all four requirements:

1. Automatically moves to the next slide every 3 seconds.
2. Pauses automatically when the mouse hovers over it.
3. Resumes automatically when the mouse leaves.
4. Supports manual Previous and Next buttons.

I'll use **React + TypeScript + CSS**, with `useState`, `useEffect` and `useRef`.

## **1. Interactive preview**

**Banking services**

Auto-playing

# **Payment Services**

Make secure and convenient payments.

 Previous

3 / 4

Next 

Hover over the slide to pause

Pause autoplay

## **2. React + TypeScript implementation**

**Carousel.tsx**

```typescript

import { useEffect, useState } from "react";
import "./Carousel.css";

interface Slide {
  id: number;
  title: string;
  description: string;
  image: string;
}

const slides: Slide[] = [
  {
    id: 1,
    title: "Savings Account",
    description: "Manage your savings and account balance.",
    image: "/images/savings.jpg"
  },
  {
    id: 2,
    title: "Investment Portfolio",
    description: "Monitor your investments and financial goals.",
    image: "/images/investment.jpg"
  },
  {
    id: 3,
    title: "Payment Services",
    description: "Make secure online payments.",
    image: "/images/payment.jpg"
  }
];

function Carousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);

  const totalSlides = slides.length;

  // Automatically move to next slide
  useEffect(() => {
    if (isHovered || !isPlaying || totalSlides <= 1) {
      return;
    }

    const timer = window.setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % totalSlides);
    }, 3000);

    return () => window.clearInterval(timer);

  }, [isHovered, isPlaying, totalSlides]);

  // Next slide
  const nextSlide = () => {
    setCurrentIndex(prev => (prev + 1) % totalSlides);
  };

  // Previous slide
  const previousSlide = () => {
    setCurrentIndex(prev =>
      (prev - 1 + totalSlides) % totalSlides
    );
  };

  return (
    <div
      className="carousel"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className="carousel-slide"
        aria-live="off"
        aria-label={`Slide ${currentIndex + 1} of ${totalSlides}`}
      >
        <img
          src={slides[currentIndex].image}
          alt={slides[currentIndex].title}
        />

        <div className="carousel-caption">
          <h2>{slides[currentIndex].title}</h2>
          <p>{slides[currentIndex].description}</p>
        </div>
      </div>

      {/* Previous button */}
      <button
        className="prev"
        onClick={previousSlide}
        aria-label="Previous slide"
      >
        ❮
      </button>

      {/* Next button */}
      <button
        className="next"
        onClick={nextSlide}
        aria-label="Next slide"
      >
        ❯
      </button>

      {/* Play / Pause */}
      <button
        className="play-pause"
        onClick={() => setIsPlaying(prev => !prev)}
        aria-label={isPlaying ? "Pause carousel" : "Play carousel"}
      >
        {isPlaying ? "Pause" : "Play"}
      </button>

      {/* Slide indicators */}
      <div className="carousel-dots">
        {slides.map((slide, index) => (
          <button
            key={slide.id}
            className={currentIndex === index ? "active" : ""}
            onClick={() => setCurrentIndex(index)}
            aria-label={`Go to slide ${index + 1}`}
            aria-current={currentIndex === index}
          />
        ))}
      </div>
    </div>
  );
}

export default Carousel;

```

## **3. CSS implementation**

**Carousel.css**

```css

.carousel {
  position: relative;
  width: 100%;
  max-width: 800px;
  margin: auto;
  overflow: hidden;
  border-radius: 12px;
}

.carousel-slide {
  position: relative;
  width: 100%;
  height: 400px;
}

.carousel-slide img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.carousel-caption {
  position: absolute;
  bottom: 0;
  width: 100%;
  padding: 25px;
  color: white;
  background: linear-gradient(
    transparent,
    rgba(0, 0, 0, 0.8)
  );
}

.prev,
.next {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  border: none;
  border-radius: 50%;
  padding: 12px;
  cursor: pointer;
  background: white;
}

.prev {
  left: 15px;
}

.next {
  right: 15px;
}

.play-pause {
  position: absolute;
  top: 15px;
  right: 15px;
  padding: 8px 12px;
  cursor: pointer;
}

.carousel-dots {
  position: absolute;
  bottom: 15px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 10px;
}

.carousel-dots button {
  width: 10px;
  height: 10px;
  border: none;
  border-radius: 50%;
  cursor: pointer;
  background: #ccc;
}

.carousel-dots button.active {
  background: white;
}

@media (max-width: 600px) {
  .carousel-slide {
    height: 250px;
  }

  .carousel-caption {
    padding: 15px;
  }
}

```

## **4. Understand the important React logic**

| Requirement             | Implementation    |
| ----------------------- | ----------------- |
| Automatic movement      | `setInterval()`   |
| Pause on hover          | `onMouseEnter`    |
| Resume on mouse out     | `onMouseLeave`    |
| Next slide              | `nextSlide()`     |
| Previous slide          | `previousSlide()` |
| Stop automatic movement | `isPlaying`       |
| Clean up timer          | `clearInterval()` |

**Important logic:**

```typescript
useEffect(() => {
  if (isHovered || !isPlaying) return;

  const timer = setInterval(() => {
    setCurrentIndex(prev => (prev + 1) % slides.length);
  }, 3000);

  return () => clearInterval(timer);
}, [isHovered, isPlaying, slides.length]);
```

Why does this work?

1. Initially, `isHovered` is false and `isPlaying` is true. The timer starts.
2. Mouse enters the carousel. `isHovered` becomes true.
3. React cleans up the existing interval.
4. Mouse leaves. `isHovered` becomes false.
5. React creates a new interval.
6. The carousel resumes automatically.

The cleanup prevents multiple intervals from running simultaneously.

## **5. Senior-level interview follow-up**

**Interviewer: What happens if the user clicks Next while the automatic carousel is running?**

Answer:

- The current index updates immediately.
- The existing timer continues.
- The next automatic transition occurs according to its existing schedule.

If the requirement is to restart the three-second countdown after every manual navigation, we can reset the interval by including `currentIndex` in the effect dependency array.

**One more production consideration:** For accessibility, automatically moving content should have a pause control. Also consider pausing when keyboard focus enters the carousel and respecting the user's reduced-motion preference.

## **6. Test scenarios**

| Test case                     | Expected result            |
| ----------------------------- | -------------------------- |
| Initial render                | First slide displayed      |
| Wait 3 seconds                | Second slide displayed     |
| Hover over carousel           | Automatic movement stops   |
| Move mouse out                | Automatic movement resumes |
| Click Next                    | Next slide displayed       |
| Click Previous                | Previous slide displayed   |
| Click Previous on first slide | Last slide displayed       |
| Click Next on last slide      | First slide displayed      |
| Click Pause                   | Automatic movement stops   |

**Interview tip:** The most important concepts to explain are `useEffect`, interval cleanup, state management and avoiding multiple active timers. These demonstrate that you understand more than just how to build the UI.

Let's build a **React + TypeScript To-Do List** with CRUD functionality and persistent storage.

### **Requirements**

1. Add a new task.
2. Edit an existing task.
3. Delete a task.
4. Save tasks in browser `localStorage`.
5. Restore previous tasks after page refresh.
6. Prevent adding empty tasks.

## **1. Interactive preview**

# **My To-Do List**

  Add

2 tasks

1 completed

Prepare React interview questions

~~Practice JavaScript coding~~

This is an interactive preview. The React implementation below adds actual browser localStorage persistence.

## **2. React + TypeScript implementation**

Create a file named `TodoList.tsx`.

```typescript

import { useEffect, useState } from "react";
import "./TodoList.css";

interface Todo {
  id: string;
  title: string;
  completed: boolean;
}

const STORAGE_KEY = "my-todo-list";

// Read previously saved tasks
function getSavedTodos(): Todo[] {
  try {
    const savedTodos = localStorage.getItem(STORAGE_KEY);

    if (!savedTodos) return [];

    const parsed = JSON.parse(savedTodos);

    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function TodoList() {
  const [todos, setTodos] = useState<Todo[]>(getSavedTodos);

  const [input, setInput] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState("");

  // Save whenever todos change
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(todos)
      );
    } catch (error) {
      console.error("Unable to save todos:", error);
    }
  }, [todos]);

  // Add task
  const addTodo = (e: React.FormEvent) => {
    e.preventDefault();

    const title = input.trim();

    if (!title) return;

    const newTodo: Todo = {
      id: crypto.randomUUID(),
      title,
      completed: false
    };

    setTodos(prev => [...prev, newTodo]);
    setInput("");
  };

  // Delete task
  const deleteTodo = (id: string) => {
    setTodos(prev =>
      prev.filter(todo => todo.id !== id)
    );
  };

  // Start editing
  const startEdit = (todo: Todo) => {
    setEditingId(todo.id);
    setEditValue(todo.title);
  };

  // Save edited task
  const updateTodo = (id: string) => {
    const title = editValue.trim();

    if (!title) return;

    setTodos(prev =>
      prev.map(todo =>
        todo.id === id
          ? { ...todo, title }
          : todo
      )
    );

    setEditingId(null);
    setEditValue("");
  };

  // Mark task as completed
  const toggleTodo = (id: string) => {
    setTodos(prev =>
      prev.map(todo =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  return (
    <div className="todo-container">

      <h2>My To-Do List</h2>

      {/* Add task */}
      <form onSubmit={addTodo} className="todo-form">
        <input
          type="text"
          placeholder="Enter a task..."
          value={input}
          onChange={e => setInput(e.target.value)}
        />

        <button type="submit">
          Add
        </button>
      </form>

      {/* Task list */}
      <ul className="todo-list">
        {todos.map(todo => (
          <li key={todo.id} className="todo-item">

            {editingId === todo.id ? (
              <>
                <input
                  value={editValue}
                  onChange={e => setEditValue(e.target.value)}
                  aria-label="Edit task"
                  autoFocus
                />

                <button
                  onClick={() => updateTodo(todo.id)}
                >
                  Save
                </button>

                <button
                  onClick={() => setEditingId(null)}
                >
                  Cancel
                </button>
              </>
            ) : (
              <>
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                  aria-label={`Complete ${todo.title}`}
                />

                <span className={todo.completed ? "completed" : ""}>
                  {todo.title}
                </span>

                <button
                  onClick={() => startEdit(todo)}
                  aria-label={`Edit ${todo.title}`}
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteTodo(todo.id)}
                  aria-label={`Delete ${todo.title}`}
                >
                  Delete
                </button>
              </>
            )}

          </li>
        ))}
      </ul>

      {todos.length === 0 && (
        <p>No tasks available. Add your first task!</p>
      )}

      <p>Total Tasks: {todos.length}</p>
      <p>
        Completed: {todos.filter(todo => todo.completed).length}
      </p>

    </div>
  );
}

export default TodoList;

```

## **3. CSS styling**

Create `TodoList.css`.

```css

.todo-container {
  max-width: 600px;
  margin: 40px auto;
  padding: 24px;
  border: 1px solid #ddd;
  border-radius: 10px;
}

.todo-form {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}

.todo-form input {
  flex: 1;
  min-width: 0;
  padding: 12px;
}

button {
  padding: 8px 14px;
  cursor: pointer;
}

.todo-list {
  list-style: none;
  padding: 0;
}

.todo-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 0;
  border-bottom: 1px solid #ddd;
}

.todo-item span {
  flex: 1;
  overflow-wrap: anywhere;
}

.todo-item input[type="text"] {
  flex: 1;
  min-width: 0;
}

.completed {
  text-decoration: line-through;
  color: gray;
}

@media (max-width: 480px) {
  .todo-container {
    margin: 12px;
    padding: 14px;
  }

  .todo-item {
    flex-wrap: wrap;
  }
}

```

## **4. How localStorage works**

There are two important operations:

**A. Retrieve existing data when the component initializes**

```typescript
const [todos, setTodos] = useState<Todo[]>(getSavedTodos);
```

React calls `getSavedTodos` to initialize the state from localStorage.

**B. Save whenever the state changes**

```typescript
useEffect(() => {
  localStorage.setItem(
    "my-todo-list",
    JSON.stringify(todos)
  );
}, [todos]);
```

Whenever tasks are added, edited, deleted or completed, the state changes and the effect saves the updated data.

### **Execution flow**

**User opens the application**

**Read tasks from localStorage**

**Initialize React state**

**Display tasks**

**User adds / edits / deletes a task**

**React state updates**

**useEffect saves updated tasks**

**On refresh, previously saved tasks are restored.**

## **5. Senior React interview questions**

| Interview question                           | Expected answer                                                                           |
| -------------------------------------------- | ----------------------------------------------------------------------------------------- |
| Why use `JSON.stringify()`?                  | localStorage stores strings, not JavaScript objects.                                      |
| Why use `JSON.parse()`?                      | Converts the stored JSON string back into JavaScript data.                                |
| Why use `useEffect`?                         | Synchronizes React state with browser storage.                                            |
| Why use functional state updates?            | Ensures updates use the latest state.                                                     |
| What happens if localStorage is empty?       | Initialize with an empty array.                                                           |
| What happens if stored JSON is invalid?      | Handle parsing errors and use a safe fallback.                                            |
| Does localStorage work across tabs?          | Yes, but synchronization requires handling the `storage` event.                           |
| Is localStorage suitable for sensitive data? | No. Do not store passwords, authentication tokens or sensitive banking information there. |

**Important senior-level consideration:** This implementation is suitable for a client-rendered React application. For SSR applications such as Next.js, access localStorage only on the client, after hydration, to avoid server/client rendering mismatches.

For a production application, I would also consider storage versioning, cross-tab synchronization, and handling storage quota or permission failures.

Let's go through these eight questions with **detailed explanations, practical examples and interview-ready answers**.

## **1. Why do we use **`JSON.stringify()`**?**

**Answer:** `localStorage` only stores data as strings. If we want to save JavaScript objects or arrays, we convert them into JSON strings using `JSON.stringify()`.

```javascript
const todos = [
  { id: 1, title: "Learn React" },
  { id: 2, title: "Practice JavaScript" }
];

localStorage.setItem("todos", JSON.stringify(todos));
```

Without `JSON.stringify()`:

```javascript
localStorage.setItem("todos", todos);
```

The array will be converted into a string representation such as `"[object Object],[object Object]"`, which does not preserve the object structure.

**Interview answer:** I use `JSON.stringify()` to serialize JavaScript objects and arrays into strings before storing them in localStorage.

## **2. Why do we use **`JSON.parse()`**?**

**Answer:** `JSON.parse()` converts a JSON string back into a JavaScript object or array.

```javascript
const savedTodos = localStorage.getItem("todos");

const todos = JSON.parse(savedTodos);
```

Example:

```javascript
const data = '{"name":"Sudhir","role":"React Developer"}';

const result = JSON.parse(data);

console.log(result.name);
// React Developer
```

Important: Invalid JSON throws a `SyntaxError`.

```javascript
try {
  const todos = JSON.parse(savedTodos);
} catch (error) {
  console.error("Invalid JSON");
}
```

**Interview answer:** I use `JSON.parse()` when retrieving stored JSON data so that I can work with it as normal JavaScript objects or arrays.

## **3. Why use **`useEffect()`**?**

**Answer:** `useEffect()` synchronizes React state with external systems, such as browser storage.

In our To-Do application:

```javascript
useEffect(() => {
  localStorage.setItem(
    "todos",
    JSON.stringify(todos)
  );
}, [todos]);
```

Execution:

1. User adds a task.
2. `setTodos()` updates React state.
3. React renders the updated UI.
4. `useEffect()` runs after the commit.
5. Updated tasks are saved in localStorage.

**Why not save directly inside the component body?**

Because the component body executes during rendering. Writing to localStorage there would cause side effects during render and could execute unnecessarily.

**Interview answer:** I use `useEffect()` to synchronize localStorage whenever the To-Do state changes, keeping the UI and persisted data consistent.

## **4. Why use functional state updates?**

**Answer:** Functional updates ensure that we calculate new state using the latest previous state.

Consider:

```javascript
setCount(count + 1);
setCount(count + 1);
setCount(count + 1);
```

These updates can all use the same captured `count` value, so the result may increase by only one.

Instead:

```javascript
setCount(prev => prev + 1);
setCount(prev => prev + 1);
setCount(prev => prev + 1);
```

Now each updater receives the result of the previous update, so the count increases by three.

**In our To-Do application:**

```javascript
const deleteTodo = (id) => {
  setTodos(prev =>
    prev.filter(todo => todo.id !== id)
  );
};
```

This avoids calculating the new list from a potentially outdated state snapshot.

**Interview answer:** I prefer functional state updates when the next state depends on the previous state, especially for arrays, counters and frequently updated data.

## **5. What happens if localStorage is empty?**

**Answer:** `localStorage.getItem()` returns `null` when the key does not exist.

Example:

```javascript
const savedTodos = localStorage.getItem("todos");

console.log(savedTodos);
// null
```

We should initialize our application with an empty array.

```javascript
const [todos, setTodos] = useState(() => {
  const saved = localStorage.getItem("todos");

  return saved ? JSON.parse(saved) : [];
});
```

The lazy initializer function is useful because React calls it to initialize state rather than evaluating the storage read on every render.

**Interview answer:** I check whether the stored value exists. If it doesn't, I initialize the To-Do list with an empty array.

## **6. What happens if stored JSON is invalid?**

**Answer:** `JSON.parse()` throws an error when the stored string is not valid JSON.

For example:

```javascript
localStorage.setItem("todos", "invalid-json");

JSON.parse(localStorage.getItem("todos"));
```

This throws a `SyntaxError`.

<details><summary>Show Solution</summary>


```javascript
const getSavedTodos = () => {
  try {
    const saved = localStorage.getItem("todos");

    if (!saved) return [];

    const parsed = JSON.parse(saved);

    return Array.isArray(parsed) ? parsed : [];

  } catch (error) {
    console.error("Unable to read todos", error);
    return [];
  }
};

const [todos, setTodos] = useState(getSavedTodos);
```

This protects the application from crashing because of corrupted or unexpected stored data.

**Senior-level consideration:** In a production application, I would also validate each task's structure and handle storage access failures, not just JSON parsing failures.


</details>

## **7. Does localStorage work across multiple tabs?**

**Answer:** Yes. localStorage is shared between tabs of the same origin (same protocol, host and port).

However, React state in one tab does not automatically update when another tab changes localStorage.

We can use the browser's `storage` event.

**Example:**

```javascript
useEffect(() => {
  const handleStorage = (event) => {
    if (event.key === "todos") {
      try {
        const updatedTodos = event.newValue
          ? JSON.parse(event.newValue)
          : [];

        if (Array.isArray(updatedTodos)) {
          setTodos(updatedTodos);
        }
      } catch {
        console.error("Invalid data from another tab");
      }
    }
  };

  window.addEventListener("storage", handleStorage);

  return () => {
    window.removeEventListener("storage", handleStorage);
  };
}, []);
```

Important interview point:

- The `storage` event fires in other documents sharing the same storage area.
- It does not fire in the same tab that performed the change.
- The event provides `oldValue`, `newValue` and `key`.

**Real-world scenario:** If a user deletes a task in Tab A, Tab B can automatically update its task list.

One more senior-level consideration: simultaneous edits in multiple tabs can overwrite each other. For collaborative applications, use a backend as the source of truth rather than relying only on localStorage.

## **8. Is localStorage suitable for sensitive data?**

**Answer:** No. localStorage is accessible to JavaScript running on the same origin.

If an attacker exploits an XSS vulnerability, malicious JavaScript could read the stored information.

Example:

```javascript
const token = localStorage.getItem("authToken");
```

This is why we should avoid storing:

- Passwords
- Authentication tokens
- Banking credentials
- Sensitive customer information

**Better approach for authentication:**

Use secure, appropriately configured cookies:

```http
Set-Cookie: session=...;
HttpOnly;
Secure;
SameSite=Lax;
```

- `HttpOnly`: JavaScript cannot directly read the cookie.
- `Secure`: Cookie is sent only over HTTPS.
- `SameSite`: Helps mitigate certain cross-site request scenarios.

Cookies still require proper CSRF protection where applicable.

**Interview answer:** I would not store sensitive authentication information in localStorage because JavaScript can access it. I would generally prefer secure, HttpOnly cookies with appropriate SameSite and CSRF protections.

## **Quick interview revision**

| Question              | One-line answer                                           |
| --------------------- | --------------------------------------------------------- |
| `JSON.stringify()`    | Converts objects into JSON strings.                       |
| `JSON.parse()`        | Converts JSON strings into JavaScript values.             |
| `useEffect()`         | Synchronizes state with external systems.                 |
| Functional updates    | Use the latest previous state.                            |
| Empty localStorage    | Initialize with `[]`.                                     |
| Invalid JSON          | Use try/catch and validate data.                          |
| Multiple tabs         | Use the `storage` event.                                  |
| Sensitive information | Avoid localStorage; use secure authentication mechanisms. |

## **Test your understanding**

**React storage quiz**

0/4 answered

**1. If localStorage contains an invalid JSON string, what happens?**

React automatically fixes it

JSON.parse throws an error

It returns null

The browser refreshes

**2. Does the storage event fire in the same tab that changes localStorage?**

Yes, always

Only in React

No, it fires in other documents

Only after refresh

**3. Why use setTodos(prev => ...) instead of setTodos(todos.filter(...))?**

It prevents all renders

It uses the latest previous state

It automatically saves to localStorage

It makes localStorage faster

**4. Which cookie attribute prevents JavaScript from reading the cookie?**

Secure

SameSite

HttpOnly

Path

Submit answers
