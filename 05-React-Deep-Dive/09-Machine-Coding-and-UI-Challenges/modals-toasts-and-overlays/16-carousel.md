```js
import React, { useState, useEffect, useRef } from "react";
import styles from "./index.module.css";
import { useTransition, animated } from "@react-spring/web";

const list = [
    "https://cdn.pixabay.com/photo/2019/12/30/13/10/lost-places-4729640_1280.jpg",
    "https://cdn.pixabay.com/photo/2018/09/16/15/31/boy-3681679_1280.jpg",
    "https://cdn.pixabay.com/photo/2018/09/11/00/47/trunks-3668420_1280.jpg",
    "https://cdn.pixabay.com/photo/2018/11/14/12/13/young-3815082_1280.jpg",
    "https://cdn.pixabay.com/photo/2018/11/14/12/12/young-3815077_1280.jpg",
    "https://cdn.pixabay.com/photo/2018/09/15/11/19/male-3679138_1280.jpg",
    "https://cdn.pixabay.com/photo/2018/11/14/12/10/young-3815069_1280.jpg",
    "https://cdn.pixabay.com/photo/2018/11/16/00/20/young-3818476_1280.jpg"
  ];

const Carousel = () => {
  const [current, setCurrent] = useState(0);
  const [next, setNext] = useState(true);

  const autoStart = useRef(null);
  const resume = useRef(null);

  //AutoSlide
  const autoSlide = () => {
    autoStart.current = setInterval(() => {
      setCurrent(current + 1 >= list.length ? 0 : current + 1);
      setNext(true);
    }, 3500);
  };

  useEffect(() => {
    autoSlide();

    if (!resume.current && !autoStart.current) {
      resume.current = setTimeout(() => {
        autoSlide();
      }, 1500);
    }

    return () => { clear(); };
  }, [current, next]);

  //Clear autoslide and resume
  const clear = () => {
    clearInterval(autoStart.current);
    clearTimeout(resume.current);
    autoStart.current = null;
    resume.current = null;
  };

  //Next slide
  const handleNext = () => {
    //Stop and Clear the auto slides
    clear();

    //Update the current index of slide
    setCurrent(current + 1 >= list.length ? 0 : current + 1);
    setNext(true);
  };

  const handlePrev = () => {
    //Stop and Clear the auto slides
    clear();

    //Update the current index of slide
    setCurrent(current - 1 < 0 ? list.length - 1 : current - 1);
    setNext(false);
  };

  // Generate slides
  const animationDirection = next
    ? {
        from: { opacity: 0, transform: "translate3d(100%,0,0)" },
        enter: { opacity: 1, transform: "translate3d(0%,0,0)" },
        leave: { opacity: 0, transform: "translate3d(-50%,0,0)" }
      }
    : {
        from: { opacity: 0, transform: "translate3d(-50%,0,0)" },
        enter: { opacity: 1, transform: "translate3d(0%,0,0)" },
        leave: { opacity: 0, transform: "translate3d(100%,0,0)" }
      };

  const transitions = useTransition(current, {
    key: current,
    from: animationDirection.from,
    enter: animationDirection.enter,
    leave: animationDirection.leave,
  });

  const item = transitions((style, i) => (
    <animated.div
      className={"slide"}
      style={{
        ...style,
        backgroundImage: `url(${list[i]}`,
      }}
    />
  ));

  return (
    <>
      {/* Slides */}
      <div className={"wrapper"}>{item}</div>

      {/* Controls */}
      <div className={"controls"}>
        <span onClick={handlePrev}>Prev</span>
        <span onClick={handleNext}>Next</span>
      </div>
    </>
  );
}

export default Carousel;



.wrapper {
    display: flex;
    justify-content: center;
    align-self: center;
    width: 80%;
    margin: 0 auto;
    border: 2px solid;
    position: relative;
    height: 80vh;
    overflow: hidden;
  }

  .slide {
    position: absolute;
    width: 100%;
    height: 100%;
    top: 0;
    left: 0;
    background-size: cover;
    background-repeat: no-repeat;
    background-position: center;
    will-change: transform, opacity;
  }

  .controls {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 80%;
    margin: 25px auto 0 auto;
  }

  .controls > span {
    font-size: 2em;
    cursor: pointer;
  }

  import React from "react";
import ReactDOM from "react-dom";
import "./index.css";
import Carousel from "./Components/Carousel";
import * as serviceWorker from "./serviceWorker";

ReactDOM.render(
  <div className="abc">
    <Carousel />
  </div>,
  document.getElementById("root")
);

// If you want your app to work offline and load faster, you can change
// unregister() to register() below. Note this comes with some pitfalls.
// Learn more about service workers: https://bit.ly/CRA-PWA
serviceWorker.unregister();
```

************************

# **React Carousel – Code Review and Senior-Level Improvements**

Your implementation uses **React state + **`useEffect`** + **`useRef`** + **`react-spring` to create an animated image carousel with automatic sliding and Previous/Next controls.

The overall approach is reasonable, but there are some important timer-management and React lifecycle issues.

## **1. Problems in the current implementation**

| Issue                         | Why it matters                                               | Recommended fix                                          |
| ----------------------------- | ------------------------------------------------------------ | -------------------------------------------------------- |
| Stale closure in `autoSlide`  | `current` can be captured from an earlier render             | Use functional state updates                             |
| Multiple intervals            | `useEffect` runs whenever `current` or `next` changes        | Use one managed timer                                    |
| Confusing resume logic        | `resume.current` is checked after starting the interval      | Define clear autoplay behavior                           |
| `clear()` declaration         | Effect references a function declared later in the component | Use a stable callback or manage timers inside the effect |
| Timer cleanup                 | Both interval and timeout need reliable cleanup              | Clear them in effect cleanup                             |
| Controls use `<span>`         | Not keyboard-accessible buttons                              | Use actual `<button>` elements                           |
| Missing image URL parenthesis | `backgroundImage` has malformed `url()` syntax               | Use a properly formatted URL                             |
| No pause on hover             | Users cannot easily pause automatic movement                 | Add pause/resume behavior                                |
| No accessibility              | Screen readers aren't informed about slide changes           | Add labels and appropriate live-region behavior          |

### **Most important bug: stale state**

Your current code:

```javascript
const autoSlide = () => {
  autoStart.current = setInterval(() => {
    setCurrent(current + 1 >= list.length ? 0 : current + 1);
    setNext(true);
  }, 3500);
};
```

The interval callback captures the `current` value from the render in which `autoSlide` was created.

Use a functional state update:

```javascript
setCurrent((prev) => (prev + 1) % list.length);
```

This ensures the next index is calculated using the latest state.

## **2. Improved React Carousel implementation**

This version fixes timer management and adds:

- Automatic sliding every 3.5 seconds.
- Previous/Next navigation.
- Pause on mouse hover or keyboard focus.
- Automatic resume when interaction ends.
- Correct animation direction.
- Reduced-motion support.
- Accessible buttons and slide descriptions.
- Proper React effect cleanup.

### **Carousel.jsx**

```javascript
import React, { useEffect, useState } from "react";
import { useTransition, animated } from "@react-spring/web";
import styles from "./index.module.css";

const slides = [
  {
    id: 1,
    src: "https://cdn.pixabay.com/photo/2019/12/30/13/10/lost-places-4729640_1280.jpg",
    alt: "Abandoned building"
  },
  {
    id: 2,
    src: "https://cdn.pixabay.com/photo/2018/09/16/15/31/boy-3681679_1280.jpg",
    alt: "Person outdoors"
  },
  {
    id: 3,
    src: "https://cdn.pixabay.com/photo/2018/09/11/00/47/trunks-3668420_1280.jpg",
    alt: "Forest scene"
  },
  {
    id: 4,
    src: "https://cdn.pixabay.com/photo/2018/11/14/12/13/young-3815082_1280.jpg",
    alt: "Portrait photograph"
  }
];

const AUTO_SLIDE_DELAY = 3500;

const Carousel = () => {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  // Detect user's reduced-motion preference.
  useEffect(() => {
    const mediaQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const updatePreference = () => {
      setReducedMotion(mediaQuery.matches);
    };

    updatePreference();

    mediaQuery.addEventListener("change", updatePreference);

    return () => {
      mediaQuery.removeEventListener("change", updatePreference);
    };
  }, []);

  // Automatic sliding.
  useEffect(() => {
    if (isPaused || reducedMotion) {
      return;
    }

    const timer = setTimeout(() => {
      setDirection(1);

      setCurrent((previous) => {
        return (previous + 1) % slides.length;
      });
    }, AUTO_SLIDE_DELAY);

    return () => {
      clearTimeout(timer);
    };
  }, [current, isPaused, reducedMotion]);

  // Navigate to previous or next slide.
  const handleNavigation = (moveDirection) => {
    setDirection(moveDirection);

    setCurrent((previous) => {
      return (
        (previous + moveDirection + slides.length) %
        slides.length
      );
    });
  };

  // Animation configuration.
  const transitions = useTransition(current, {
    keys: (index) => index,

    from: {
      opacity: 0,
      transform:
        direction === 1
          ? "translate3d(100%, 0, 0)"
          : "translate3d(-100%, 0, 0)"
    },

    enter: {
      opacity: 1,
      transform: "translate3d(0%, 0, 0)"
    },

    leave: {
      opacity: 0,
      transform:
        direction === 1
          ? "translate3d(-100%, 0, 0)"
          : "translate3d(100%, 0, 0)"
    },

    immediate: reducedMotion
  });

  return (
    <section
      className={styles.carousel}
      aria-roledescription="carousel"
      aria-label="Featured images"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsPaused(false);
        }
      }}
    >
      {/* Slides */}
      <div className={styles.wrapper}>
        {transitions((style, index) => (
          <animated.img
            key={slides[index].id}
            src={slides[index].src}
            alt={slides[index].alt}
            className={styles.slide}
            style={style}
            draggable={false}
          />
        ))}
      </div>

      {/* Controls */}
      <div className={styles.controls}>
        <button
          type="button"
          onClick={() => handleNavigation(-1)}
          aria-label="Previous slide"
        >
          Previous
        </button>

        <span aria-hidden="true">
          {current + 1} / {slides.length}
        </span>

        <button
          type="button"
          onClick={() => handleNavigation(1)}
          aria-label="Next slide"
        >
          Next
        </button>
      </div>
    </section>
  );
};

export default Carousel;
```

### **index.module.css**

```css
.carousel {
  width: 80%;
  margin: 0 auto;
}

.wrapper {
  position: relative;
  width: 100%;
  height: 80vh;
  overflow: hidden;
  border: 2px solid;
}

.slide {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  will-change: transform, opacity;
}

.controls {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 25px;
}

.controls button {
  padding: 10px 20px;
  cursor: pointer;
}

.controls button:focus-visible {
  outline: 3px solid blue;
  outline-offset: 3px;
}

@media (max-width: 768px) {
  .carousel {
    width: 95%;
  }

  .wrapper {
    height: 50vh;
  }
}
```

## **3. How does the timer work?**

The most important change is using `setTimeout` instead of `setInterval`.

```javascript
useEffect(() => {
  if (isPaused || reducedMotion) {
    return;
  }

  const timer = setTimeout(() => {
    setCurrent((previous) => (previous + 1) % slides.length);
  }, 3500);

  return () => clearTimeout(timer);
}, [current, isPaused, reducedMotion]);
```

Here's the execution sequence:

1. **Component renders**

   Current slide is displayed.
2. **useEffect executes**

   A 3.5-second timeout is created.
3. **Timeout completes**

   Current slide index is updated.
4. **Component renders again**

   React Spring animates the new slide.
5. **Previous effect cleanup runs**

   The previous timer is cleared before the next effect setup.
6. **Process repeats**

   Unless the user pauses or reduced-motion preference is enabled.

This avoids multiple intervals and stale state.

## **4. Important senior-level interview scenarios**

| Scenario                                | Expected solution                                         |
| --------------------------------------- | --------------------------------------------------------- |
| User clicks Next five times quickly     | Functional state update prevents stale index calculations |
| User hovers over carousel               | Pause autoplay                                            |
| User moves keyboard focus into carousel | Pause autoplay                                            |
| User leaves the carousel                | Resume autoplay                                           |
| Component unmounts                      | Clear pending timeout                                     |
| User prefers reduced motion             | Disable autoplay and use immediate transitions            |
| Only one slide exists                   | Disable or hide navigation controls                       |
| Images load slowly                      | Preload upcoming images                                   |
| Browser tab becomes inactive            | Pause autoplay while document is hidden                   |
| API dynamically changes slides          | Validate current index when slide collection changes      |

## **5. Additional improvements for production**

**A. Pause when browser tab is inactive**

```javascript
useEffect(() => {
  const handleVisibilityChange = () => {
    setIsPaused(document.hidden);
  };

  document.addEventListener(
    "visibilitychange",
    handleVisibilityChange
  );

  return () => {
    document.removeEventListener(
      "visibilitychange",
      handleVisibilityChange
    );
  };
}, []);
```

For production, combine this with hover/focus pause state rather than letting one condition overwrite another. For example, maintain separate `isHovered`, `isFocused`, and `isPageHidden` values.

**B. Preload the next image**

```javascript
useEffect(() => {
  const nextIndex = (current + 1) % slides.length;

  const image = new Image();
  image.src = slides[nextIndex].src;
}, [current]);
```

This can reduce delays when the next image appears. For larger carousels, consider preloading only the next one or two images.

**C. Handle dynamic slide collections**

If slides come from an API, the current index might become invalid when slides are removed. Keep the active slide identified by a stable ID, or reset/clamp the index when the collection changes.

## **6. Senior React interview questions**

1. Why is `setTimeout` sometimes preferable to `setInterval` for a carousel?
2. Why should we use functional state updates inside timers?
3. How do you prevent multiple timers from running simultaneously?
4. What happens when a component unmounts while a timeout is pending?
5. How would you pause autoplay when the browser tab becomes inactive?
6. How would you implement infinite looping without animation flicker?
7. How would you support swipe gestures on mobile?
8. How would you handle 100 images without downloading all of them immediately?
9. Why should carousel controls be buttons instead of clickable spans?
10. How would you test autoplay and animation behavior using fake timers?

**Interview-ready answer:**

"I would implement the carousel using React state for the active slide, functional updates for reliable navigation, and a `useEffect`-managed timeout for autoplay. The timeout is cleaned up whenever the active slide or pause state changes. I would use React Spring for transitions, pause autoplay during user interaction, respect reduced-motion preferences, and provide accessible navigation controls. For production, I would also handle image preloading, browser visibility, dynamic slide collections, and cleanup."

**One important distinction:** `useTransition` handles the animation lifecycle; `useEffect` handles the autoplay lifecycle. Keeping these responsibilities separate makes the component easier to maintain and test.

# **Senior React Carousel – 10 Advanced Interview Questions and Answers**

These questions test more than carousel functionality. They cover timer management, React state consistency, browser lifecycle, animation, accessibility, performance, and testing.

Let's discuss each using your carousel implementation as the starting point.

## **1. Why is **`setTimeout`** sometimes preferable to **`setInterval`** for a carousel?**

<details><summary>Show Answer</summary>


`setTimeout` provides better control over scheduling the next slide.

With `setInterval`, callbacks are scheduled repeatedly at a fixed interval. If slide processing or animation takes longer than expected, the next callback may execute while the previous transition is still in progress.

With recursive `setTimeout`, we schedule the next slide after the current operation is complete.

**Using setInterval:**

```javascript
useEffect(() => {
  const timer = setInterval(() => {
    setCurrent((prev) => (prev + 1) % list.length);
  }, 3000);

  return () => clearInterval(timer);
}, []);
```

**Using recursive setTimeout:**

```javascript
useEffect(() => {
  const timer = setTimeout(() => {
    setCurrent((prev) => (prev + 1) % list.length);
  }, 3000);

  return () => clearTimeout(timer);
}, [current]);
```

Here, each timeout is scheduled after the current slide changes.

| setInterval                                 | Recursive setTimeout                  |
| ------------------------------------------- | ------------------------------------- |
| Repeats at a fixed interval                 | Schedules the next execution manually |
| Less control over scheduling                | More control over scheduling          |
| Useful for simple periodic tasks            | Useful for sequential operations      |
| Can trigger during a long-running operation | Can wait until the operation finishes |

**Senior-level point:** Neither timer guarantees exact timing. Browser scheduling, background throttling, and rendering workload can delay execution.


</details>

## **2. Why should we use functional state updates inside timers?**

<details><summary>Show Answer</summary>


Because timers execute later, they can capture an outdated state value through JavaScript closures.

Consider your original code:

```javascript
const autoSlide = () => {
  autoStart.current = setInterval(() => {
    setCurrent(current + 1);
  }, 3500);
};
```

The callback captures the `current` value from the render in which `autoSlide` was created.

This can result in stale state.

**Correct implementation:**

```javascript
const autoSlide = () => {
  autoStart.current = setInterval(() => {
    setCurrent((prev) => (prev + 1) % list.length);
  }, 3500);
};
```

The functional updater receives the latest pending state.

For example:

```javascript
setCurrent((prev) => prev + 1);
```

React calculates the next value using the latest state rather than the value captured by the timer's closure.

**Interview takeaway:** Use functional state updates when the next state depends on the previous state, especially inside timers, asynchronous callbacks, and event handlers.


</details>

## **3. How do you prevent multiple timers from running simultaneously?**

<details><summary>Show Answer</summary>


Maintain a timer reference using `useRef` and clear the previous timer before creating a new one.

In your original implementation, `autoSlide()` can be called from multiple places, potentially creating multiple intervals.

A safer implementation:

```javascript
const timerRef = useRef(null);

const clearAutoSlide = () => {
  if (timerRef.current !== null) {
    clearTimeout(timerRef.current);
    timerRef.current = null;
  }
};

const startAutoSlide = () => {
  clearAutoSlide();

  timerRef.current = setTimeout(() => {
    setCurrent((prev) => (prev + 1) % list.length);
  }, 3500);
};

useEffect(() => {
  startAutoSlide();

  return clearAutoSlide;
}, [current]);
```

**Why useRef?**

- Updating a ref doesn't trigger a component render.
- It preserves the timer ID between renders.
- It allows us to clear the existing timer.
- It avoids maintaining timer IDs in React state unnecessarily.

**Senior-level consideration:**

If the carousel supports manual navigation, pause, resume, and tab visibility, timer management should be centralized rather than scattered across multiple event handlers.


</details>

## **4. What happens when a component unmounts while a timeout is pending?**

<details><summary>Show Answer</summary>


The pending timeout can still execute unless it is cleared.

For example:

```javascript
useEffect(() => {
  const timer = setTimeout(() => {
    setCurrent((prev) => prev + 1);
  }, 3000);

  return () => {
    clearTimeout(timer);
  };
}, []);
```

The cleanup function executes when the component unmounts.

It also executes before the effect runs again when its dependencies change.

**Why is cleanup important?**

1. Prevents unnecessary callbacks.
2. Prevents unwanted updates or side effects after the component is removed.
3. Avoids multiple timers accumulating.
4. Makes the component safe during repeated mounting and unmounting.

Important: Modern React generally ignores state updates on unmounted components without producing the old memory-leak warning. However, clearing timers is still necessary to prevent unnecessary work and side effects.

**Interview scenario:**

A user navigates away from the product page while the carousel has a pending autoplay timer.

What should happen?

The component cleanup should clear the timer so the carousel doesn't continue performing unnecessary work.


</details>

## **5. How would you pause autoplay when the browser tab becomes inactive?**

<details><summary>Show Answer</summary>


Use the browser's Page Visibility API.

When the user switches to another tab, the browser changes `document.visibilityState`.

We can listen for the `visibilitychange` event.

```javascript
const [isPageVisible, setIsPageVisible] = useState(
  () => document.visibilityState === "visible"
);

useEffect(() => {
  const handleVisibilityChange = () => {
    setIsPageVisible(
      document.visibilityState === "visible"
    );
  };

  document.addEventListener(
    "visibilitychange",
    handleVisibilityChange
  );

  return () => {
    document.removeEventListener(
      "visibilitychange",
      handleVisibilityChange
    );
  };
}, []);
```

Now autoplay can depend on page visibility:

```javascript
useEffect(() => {
  if (!isPageVisible) return;

  const timer = setTimeout(() => {
    setCurrent((prev) => (prev + 1) % list.length);
  }, 3500);

  return () => clearTimeout(timer);
}, [current, isPageVisible]);
```

**Expected behavior:**

| Browser condition   | Carousel behavior |
| ------------------- | ----------------- |
| Tab active          | Autoplay enabled  |
| Tab inactive        | Autoplay paused   |
| Tab becomes active  | Autoplay resumes  |
| Component unmounted | Timer cleared     |

A production carousel should also consider user-initiated pause, reduced-motion preferences, and whether the carousel is actually visible on screen.


</details>

## **6. How would you implement infinite looping without animation flicker?**

<details><summary>Show Answer</summary>


There are two common approaches.

**Approach A: Index-based looping**

For a fade or simple slide transition, use modulo arithmetic:

```javascript
const nextSlide = () => {
  setCurrent((prev) => (prev + 1) % list.length);
};

const previousSlide = () => {
  setCurrent((prev) =>
    (prev - 1 + list.length) % list.length
  );
};
```

This works well when the transition library handles entering and leaving slides correctly.

**Approach B: Clone first and last slides**

For a continuous track-style carousel, duplicate the first and last slides.

**Infinite carousel track**


</details>

## **Last**

Clone

## **1**

Slide

## **2**

Slide

## **3**

Slide

## **First**

Clone

When moving from the last real slide to the cloned first slide, reset the track position to the real first slide without animation.

Implementation concept:

```javascript
const extendedList = [
  list[list.length - 1],
  ...list,
  list[0]
];

const [index, setIndex] = useState(1);

const nextSlide = () => {
  setIndex((prev) => prev + 1);
};

const handleTransitionEnd = () => {
  if (index === extendedList.length - 1) {
    setTransitionEnabled(false);
    setIndex(1);
  }

  if (index === 0) {
    setTransitionEnabled(false);
    setIndex(list.length);
  }
};
```

In production, after changing the index without animation, re-enable the transition after the browser has applied the reset. A layout effect or carefully coordinated animation-frame update can help.

**Senior-level point:** The cloned-slide approach is useful for continuous horizontal track animations. Your `useTransition` approach can use index-based looping without necessarily cloning slides.

## **7. How would you support swipe gestures on mobile?**

<details><summary>Show Answer</summary>


Use Pointer Events or touch events to detect horizontal movement.

Pointer Events are a good general choice because they support mouse, touch, and pen input.

Basic implementation:

```javascript
const touchStartX = useRef(0);

const handlePointerDown = (event) => {
  touchStartX.current = event.clientX;
};

const handlePointerUp = (event) => {
  const difference =
    event.clientX - touchStartX.current;

  const threshold = 50;

  if (difference > threshold) {
    handlePrev();
  } else if (difference < -threshold) {
    handleNext();
  }
};
```

Attach the handlers:

```javascript
<div
  className="wrapper"
  onPointerDown={handlePointerDown}
  onPointerUp={handlePointerUp}
>
  {item}
</div>
```

Add CSS:

```css
.wrapper {
  touch-action: pan-y;
  overflow: hidden;
}
```

**Why **`touch-action: pan-y`**?**

It allows normal vertical page scrolling while leaving horizontal pointer gestures available to the carousel.

**Production considerations:**

- Ignore very small movements.
- Avoid interpreting vertical scrolling as horizontal swiping.
- Handle pointer cancellation.
- Handle pointer capture where appropriate.
- Don't trigger swipe navigation when the user interacts with buttons or other controls.
- Support keyboard navigation as well.


</details>

## **8. How would you handle 100 images without downloading all of them immediately?**

<details><summary>Show Answer</summary>


Use lazy loading, responsive images, and image preloading for nearby slides.


</details>

**1. Native lazy loading**

```javascript
<img
  src={image}
  alt="Product"
  loading="lazy"
  decoding="async"
/>
```

The browser decides when to fetch the image based on its proximity to the viewport.

**2. Responsive images**

```javascript
<img
  src="/images/product-800.jpg"
  srcSet="
    /images/product-400.jpg 400w,
    /images/product-800.jpg 800w,
    /images/product-1200.jpg 1200w
  "
  sizes="(max-width: 600px) 100vw, 80vw"
  alt="Product"
/>
```

This allows the browser to choose an appropriate image resource.

**3. Preload nearby slides**

For a carousel, preload the next image so the user doesn't see a blank slide during navigation.

```javascript
useEffect(() => {
  const nextIndex = (current + 1) % list.length;

  const image = new Image();
  image.src = list[nextIndex];
}, [current]);
```

**4. Use a CDN**

Serve appropriately sized, compressed images in modern formats such as WebP or AVIF where supported.

**Important distinction:**

`loading="lazy"` on images that are all mounted doesn't guarantee that only the current and nearby images will be downloaded. The browser decides the loading threshold.

For 100 slides, combine lazy loading with pagination, virtualized rendering, or rendering only nearby slides.

## **9. Why should carousel controls be buttons instead of clickable spans?**

<details><summary>Show Answer</summary>


A `<button>` provides native keyboard and accessibility behavior.

Your original code:

```javascript
<span onClick={handleNext}>Next</span>
```

Problems:

- Not naturally keyboard accessible.
- No native button semantics.
- No native disabled behavior.
- Screen readers don't automatically identify it as a button.

**Correct implementation:**

```javascript
<button
  type="button"
  onClick={handlePrev}
  aria-label="Previous slide"
>
  Previous
</button>

<button
  type="button"
  onClick={handleNext}
  aria-label="Next slide"
>
  Next
</button>
```

For a carousel with a pause control:

```javascript
<button
  type="button"
  onClick={() => setIsPlaying((prev) => !prev)}
  aria-label={isPlaying ? "Pause autoplay" : "Start autoplay"}
>
  {isPlaying ? "Pause" : "Play"}
</button>
```

**Accessibility considerations:**

- Use meaningful accessible names.
- Support keyboard interaction.
- Provide visible focus indicators.
- Respect reduced-motion preferences.
- Consider announcing slide changes appropriately without making every automatic transition excessively disruptive to screen readers.


</details>

## **10. How would you test autoplay and animation behavior using fake timers?**

<details><summary>Show Answer</summary>


Use Jest or Vitest fake timers with React Testing Library.

Fake timers allow us to advance time without waiting for real seconds.

Example using Jest:

```javascript
import { render, screen, act } from "@testing-library/react";
import Carousel from "./Carousel";

describe("Carousel", () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  test("automatically moves to next slide", () => {
    render(<Carousel />);

    expect(screen.getByText("Slide 1")).toBeInTheDocument();

    act(() => {
      jest.advanceTimersByTime(3500);
    });

    expect(screen.getByText("Slide 2")).toBeInTheDocument();
  });

  test("does not autoplay after unmount", () => {
    const { unmount } = render(<Carousel />);

    unmount();

    act(() => {
      jest.advanceTimersByTime(5000);
    });

    // Assert no unexpected side effects.
  });
});
```

For this test, the component needs accessible slide content, such as:

```javascript
<div role="group" aria-roledescription="slide">
  Slide {current + 1}
</div>
```


</details>

### **What should you test?**

| Test scenario     | Expected behavior                  |
| ----------------- | ---------------------------------- |
| Initial render    | First slide visible                |
| Advance timer     | Next slide displayed               |
| Last slide        | Returns to first slide             |
| Previous button   | Displays previous slide            |
| Manual navigation | Existing autoplay timer reset      |
| Pause autoplay    | No automatic slide changes         |
| Tab inactive      | Autoplay pauses                    |
| Component unmount | Timer cleanup occurs               |
| Reduced motion    | Animation is minimized or disabled |

**Important:** Fake timers test scheduling, not actual CSS or React Spring animation completion. For animation behavior, test state transitions separately and use browser-based tests for visual animation.

# **11. Additional senior-level issues in your original carousel**

Beyond these ten questions, your original implementation has several specific problems.

| Original code                                | Problem                                                       | Recommended change                                           |
| -------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------ |
| `setCurrent(current + 1)`                    | Stale closure risk                                            | Functional updater                                           |
| `autoSlide()` inside effect                  | Can create multiple intervals                                 | Centralize timer lifecycle                                   |
| `if (!resume.current && !autoStart.current)` | Condition is evaluated after starting autoplay                | Simplify timer design                                        |
| `return () => { clear(); }`                  | Cleanup depends on a function declared later in the component | Define cleanup before use or use a stable effect-local timer |
| `className={"slide"}`                        | CSS Modules imported but not used                             | `className={styles.slide}`                                   |
| `className={"wrapper"}`                      | Same CSS Modules issue                                        | `className={styles.wrapper}`                                 |
| `backgroundImage: \`url($\`\`                | Missing closing `)` in CSS URL                                | `url("$DIL2")`                                             |

\| \`
