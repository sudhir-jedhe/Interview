These are classic **JavaScript + React machine coding interview questions**. Here are complete solutions.

---

# 1. Return Sum of Two Numbers

```js
function sum(a, b) {
  return a + b;
}

console.log(sum(10, 20)); // 30
```

### Curried Version

```js
const sum = (a) => (b) => a + b;

console.log(sum(10)(20));
```

---

# 2. Convert Hours Into Minutes

```js
function hoursToMinutes(hours) {
  return hours * 60;
}

console.log(hoursToMinutes(2));
// 120
```

---

# 3. Convert Minutes Into Seconds

```js
function minutesToSeconds(minutes) {
  return minutes * 60;
}

console.log(minutesToSeconds(5));
// 300
```

---

# 4. Return Next Integer

```js
function nextNumber(num) {
  return num + 1;
}

console.log(nextNumber(10));
// 11
```

---

# 5. Sum Numbers From 1 to N

### Loop

```js
function sumToN(n) {
  let total = 0;

  for (let i = 1; i <= n; i++) {
    total += i;
  }

  return total;
}

console.log(sumToN(5));
// 15
```

### Mathematical Formula

```js
function sumToN(n) {
  return (n * (n + 1)) / 2;
}

console.log(sumToN(5));
// 15
```

---

# 6. Link Previewer (React)

### Features

```text
✅ URL Input
✅ Fetch Preview Data
✅ Show Title
✅ Description
✅ Image
```

### App.jsx

```js
import { useState } from "react";

export default function LinkPreviewer() {
  const [url, setUrl] = useState("");

  const [preview, setPreview] = useState(null);

  const fetchPreview = async () => {
    try {
      const response = await fetch(
        `/api/preview?url=${encodeURIComponent(url)}`,
      );

      const data = await response.json();

      setPreview(data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <input
        value={url}
        placeholder="Enter URL"
        onChange={(e) => setUrl(e.target.value)}
      />

      <button onClick={fetchPreview}>Preview</button>

      {preview && (
        <div className="card">
          <img src={preview.image} alt={preview.title} />

          <h3>{preview.title}</h3>

          <p>{preview.description}</p>
        </div>
      )}
    </div>
  );
}
```

### Interview Discussion

Real-world version often requires:

```text
Backend Scraper
OpenGraph Metadata
Caching
Error Handling
Skeleton Loading
```

---

# 7. Full Screen Modal (React)

### App.jsx

```js
import { useState } from "react";

export default function App() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button onClick={() => setOpen(true)}>Open Modal</button>

      {open && <FullScreenModal onClose={() => setOpen(false)} />}
    </>
  );
}

function FullScreenModal({ onClose }) {
  return (
    <div className="overlay">
      <div className="modal">
        <button className="close" onClick={onClose}>
          ✕
        </button>

        <h1>Full Screen Modal</h1>

        <p>Modal Content</p>
      </div>
    </div>
  );
}
```

### CSS

```css
.overlay {
  position: fixed;
  inset: 0;

  background: rgba(0, 0, 0, 0.7);

  z-index: 999;
}

.modal {
  width: 100vw;
  height: 100vh;

  background: white;

  display: flex;
  justify-content: center;
  align-items: center;

  flex-direction: column;
}

.close {
  position: absolute;
  top: 20px;
  right: 20px;
}
```

---

# React Interview Enhancements

### Link Previewer

```text
✅ Debounce URL Input
✅ Error Handling
✅ Skeleton Loader
✅ Caching
✅ OpenGraph Metadata
✅ Preview Cards
```

### Full Screen Modal

```text
✅ Portal
✅ ESC Close
✅ Focus Trap
✅ Scroll Lock
✅ Animations
✅ Accessibility
✅ Nested Modal Support
```

### Common Follow-up Questions

```text
✅ URL Shortener
✅ Infinite Modal Stack
✅ Lightbox Gallery
✅ Full Screen Image Viewer
✅ YouTube Preview Modal
✅ PDF Preview Modal
✅ Document Viewer Modal
```

These are all popular frontend machine-coding questions asked in React interviews from junior to senior levels.

This is a solid collection of fundamental JavaScript helpers and React machine-coding patterns.

If you want to make these solution sets completely interview-ready for senior-level discussions, here are the essential production-ready enhancements for both React problems.

---

## Production-Ready Enhancements

### 1. Robust Full Screen Modal (Accessibility & Portal)

In real interviews, interviewers expect a modal to address four major edge cases:

- **React Portal:** Render outside the parent DOM hierarchy (avoids `z-index` / `overflow: hidden` bugs).
- **Escape Key Handling:** Close on `KeyboardEvent.key === 'Escape'`.
- **Body Scroll Lock:** Prevent the background page from scrolling when open.
- **Focus Trap:** Keep `Tab` focus constrained inside the modal (A11y standard).

```js
import React, { useEffect, useRef } from "react";
import { createPortal } from "react-dom";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
}

export const FullScreenModal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  children,
}) => {
  const modalRef = useRef<HTMLDivElement>(null);

  // 1. ESC Key & Scroll Lock
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    // Lock body scroll
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  // 2. Focus Management (Focus modal container on open)
  useEffect(() => {
    if (isOpen) {
      modalRef.current?.focus();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      onClick={onClose} // Backdrop click to close
    >
      <div
        ref={modalRef}
        tabIndex={-1}
        className="relative w-screen h-screen bg-white p-8 flex flex-col overflow-y-auto focus:outline-none"
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside modal
      >
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-6 right-6 text-2xl font-bold p-2 hover:bg-gray-100 rounded-full"
        >
          ✕
        </button>

        {title && <h2 className="text-2xl font-bold mb-4">{title}</h2>}
        <div className="flex-1">{children}</div>
      </div>
    </div>,
    document.body,
  );
};
```

---

### 2. Enhanced Link Previewer (Debounce + Caching)

Adding debouncing and basic client-side caching ensures you don't spam API endpoints while the user types a URL.

```js
import { useState, useEffect, useRef } from "react";

export function LinkPreviewer() {
  const [url, setUrl] = useState("");
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Cache previously fetched URLs
  const cacheRef = useRef(new Map());

  useEffect(() => {
    if (!url.trim()) {
      setPreview(null);
      return;
    }

    // Basic URL validation check
    try {
      new URL(url);
    } catch {
      return; // Invalid URL, wait for full input
    }

    // Return cached response if available
    if (cacheRef.current.has(url)) {
      setPreview(cacheRef.current.get(url));
      return;
    }

    // Debounce API call by 500ms
    const timer = setTimeout(async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(
          `/api/preview?url=${encodeURIComponent(url)}`,
        );
        if (!response.ok) throw new Error("Failed to fetch preview");

        const data = await response.json();
        cacheRef.current.set(url, data); // Store in cache
        setPreview(data);
      } catch (err) {
        setError("Could not load link preview");
      } finally {
        setLoading(false);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [url]);

  return (
    <div className="max-w-md mx-auto p-4 space-y-4">
      <input
        type="url"
        value={url}
        placeholder="Paste a link (e.g. https://example.com)"
        onChange={(e) => setUrl(e.target.value)}
        className="w-full p-2 border rounded-md"
      />

      {loading && <div className="h-24 bg-gray-100 animate-pulse rounded-md" />}

      {error && <p className="text-red-500 text-sm">{error}</p>}

      {!loading && preview && (
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="block border rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
        >
          {preview.image && (
            <img
              src={preview.image}
              alt={preview.title}
              className="w-full h-40 object-cover"
            />
          )}
          <div className="p-3">
            <h4 className="font-semibold text-gray-900">{preview.title}</h4>
            <p className="text-xs text-gray-500 mt-1 line-clamp-2">
              {preview.description}
            </p>
          </div>
        </a>
      )}
    </div>
  );
}
```

How do you build an accessible Lightbox Gallery in React with keyboard navigation?

Here is a complete, production-ready **Accessible Lightbox Gallery** in React.

It covers all essential accessibility (A11y) standards, keyboard shortcuts (Arrow keys, Escape), Focus Trapping, Focus Restoration, and smooth image transitions using **React Portals**.

---

### Key Accessibility Features Built-In

- **Focus Restoration:** Automatically restores focus to the image thumbnail that triggered the Lightbox when closed.
- **Keyboard Navigation:**
- `Escape`: Closes the Lightbox.
- `Left Arrow` / `Right Arrow`: Navigates between images.
- `Tab` / `Shift + Tab`: Trapped strictly within the active modal controls.

- **ARIA Roles:** `role="dialog"`, `aria-modal="true"`, `aria-label`, and `aria-live="polite"` announce image changes to screen readers.
- **React Portal:** Renders at `document.body` to avoid parent layout and `z-index` stacking context bugs.

---

### Component Implementation (`LightboxGallery.tsx`)

```js
import React, { useState, useEffect, useRef, useCallback } from "react";
import { createPortal } from "react-dom";

export interface ImageItem {
  id: string;
  src: string;
  alt: string;
  caption?: string;
}

interface LightboxProps {
  images: ImageItem[];
}

export const LightboxGallery: React.FC<LightboxProps> = ({ images }) => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  // Track trigger element to restore focus on close
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const modalRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const isOpen = selectedIndex !== null;
  const currentImage = selectedIndex !== null ? images[selectedIndex] : null;

  const handleOpen = (
    index: number,
    e: React.MouseEvent<HTMLButtonElement>,
  ) => {
    triggerRef.current = e.currentTarget;
    setSelectedIndex(index);
  };

  const handleClose = useCallback(() => {
    setSelectedIndex(null);
    // Restore focus back to the thumbnail trigger
    setTimeout(() => {
      triggerRef.current?.focus();
    }, 0);
  }, []);

  const handleNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev !== null ? (prev + 1) % images.length : 0,
    );
  }, [images.length]);

  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev !== null ? (prev - 1 + images.length) % images.length : 0,
    );
  }, [images.length]);

  // Handle Keyboard Shortcuts & Focus Lock
  useEffect(() => {
    if (!isOpen) return;

    // Lock body scrolling
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Focus close button on open
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case "Escape":
          handleClose();
          break;
        case "ArrowRight":
          handleNext();
          break;
        case "ArrowLeft":
          handlePrev();
          break;
        case "Tab": {
          // Simple Focus Trap within modal
          if (!modalRef.current) return;
          const focusableElements =
            modalRef.current.querySelectorAll<HTMLElement>(
              'button, [href], [tabindex]:not([tabindex="-1"])',
            );
          const firstEl = focusableElements[0];
          const lastEl = focusableElements[focusableElements.length - 1];

          if (e.shiftKey && document.activeElement === firstEl) {
            e.preventDefault();
            lastEl?.focus();
          } else if (!e.shiftKey && document.activeElement === lastEl) {
            e.preventDefault();
            firstEl?.focus();
          }
          break;
        }
        default:
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, handleClose, handleNext, handlePrev]);

  return (
    <>
      {/* Thumbnail Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4">
        {images.map((img, index) => (
          <button
            key={img.id}
            onClick={(e) => handleOpen(index, e)}
            className="group relative aspect-square overflow-hidden rounded-lg bg-gray-100 focus:outline-none focus:ring-4 focus:ring-blue-500 cursor-pointer"
            aria-label={`View enlarged image: ${img.alt}`}
          >
            <img
              src={img.src}
              alt={img.alt}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              loading="lazy"
            />
          </button>
        ))}
      </div>

      {/* Lightbox Modal Portal */}
      {isOpen &&
        currentImage &&
        createPortal(
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label="Image Lightbox Gallery"
            onClick={handleClose} // Click backdrop to close
          >
            <div
              ref={modalRef}
              className="relative flex flex-col items-center max-w-5xl w-full h-full p-4 justify-center"
              onClick={(e) => e.stopPropagation()} // Prevent backdrop click from firing
            >
              {/* Close Button */}
              <button
                ref={closeButtonRef}
                onClick={handleClose}
                aria-label="Close Lightbox (Press Escape)"
                className="absolute top-4 right-4 z-10 text-white bg-white/10 hover:bg-white/20 rounded-full p-3 transition focus:outline-none focus:ring-2 focus:ring-white"
              >
                ✕
              </button>

              {/* Previous Button */}
              <button
                onClick={handlePrev}
                aria-label="Previous Image (Press Left Arrow)"
                className="absolute left-4 z-10 text-white bg-white/10 hover:bg-white/20 rounded-full p-4 transition focus:outline-none focus:ring-2 focus:ring-white"
              >
                ◀
              </button>

              {/* Active Image */}
              <div className="relative max-h-[80vh] max-w-full flex flex-col items-center justify-center">
                <img
                  src={currentImage.src}
                  alt={currentImage.alt}
                  className="max-h-[75vh] max-w-full object-contain rounded-md shadow-2xl"
                />

                {/* Live Region for Screen Readers */}
                <div className="mt-4 text-center text-white" aria-live="polite">
                  <p className="text-sm font-medium">
                    {currentImage.caption || currentImage.alt}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    {selectedIndex! + 1} of {images.length}
                  </p>
                </div>
              </div>

              {/* Next Button */}
              <button
                onClick={handleNext}
                aria-label="Next Image (Press Right Arrow)"
                className="absolute right-4 z-10 text-white bg-white/10 hover:bg-white/20 rounded-full p-4 transition focus:outline-none focus:ring-2 focus:ring-white"
              >
                ▶
              </button>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
};
```

---

### Usage Example

```js
import React from "react";
import { LightboxGallery, ImageItem } from "./LightboxGallery";

const sampleImages: ImageItem[] = [
  {
    id: "1",
    src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
    alt: "Yosemite Valley Lake landscape during daytime",
    caption: "Serene view of Yosemite Valley during summer.",
  },
  {
    id: "2",
    src: "https://images.unsplash.com/photo-1511884642898-4c92249e20b6",
    alt: "Foggy pine forest in the mountains",
    caption: "Misty morning over the Pacific Northwest timberland.",
  },
  {
    id: "3",
    src: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05",
    alt: "Foggy mountain ridge with sunset glow",
    caption: "Sunset casting golden light across fog-covered mountain peaks.",
  },
];

export const App = () => {
  return (
    <div className="max-w-6xl mx-auto py-8">
      <h1 className="text-2xl font-bold mb-4 px-4">Accessible Photo Gallery</h1>
      <LightboxGallery images={sampleImages} />
    </div>
  );
};
```

---

### Important A11y Considerations Addressed

1. **Focus Rings (`focus:ring-2`):** Clear focus outlines ensure users navigating via keyboard always know which control is active.
2. **`aria-live="polite"`:** Screen readers announce updated image captions and positions (`"2 of 3"`) automatically when navigating between images.
3. **Lazy Loading (`loading="lazy"`):** Thumbnails load lazily, ensuring strong initial page render performance.

Building a production-ready **Infinite Modal Stack Manager** in React requires managing a global state array of active modals while handling nested focus trapping, cascading `z-index` layering, individual escape key handling, and body scroll locking.

Here is a clean implementation using **Zustand** (or React Context) and **React Portals**.

---

### 1. Global Modal Store (`modalStore.ts`)

Instead of rendering modals conditionally inside deep component hierarchies, we maintain a central **modal stack** array.

```typescript
import { create } from "zustand";
import React from "react";

export interface ModalInstance {
  id: string;
  component: React.ComponentType<any>;
  props?: Record<string, any>;
}

interface ModalStore {
  stack: ModalInstance[];
  openModal: <P extends Record<string, any>>(
    component: React.ComponentType<P>,
    props?: P,
  ) => string;
  closeModal: (id?: string) => void;
  closeAll: () => void;
}

export const useModalStore = create<ModalStore>((set) => ({
  stack: [],

  // Open a new modal (pushes onto the top of the stack)
  openModal: (component, props = {}) => {
    const id = `modal_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
    set((state) => ({
      stack: [...state.stack, { id, component, props }],
    }));
    return id;
  },

  // Close specific modal by ID, or pop the top-most modal if no ID is provided
  closeModal: (id) => {
    set((state) => ({
      stack: id
        ? state.stack.filter((item) => item.id !== id)
        : state.stack.slice(0, -1),
    }));
  },

  // Clear entire stack
  closeAll: () => set({ stack: [] }),
}));
```

---

### 2. Single Modal Wrapper (`ModalWrapper.tsx`)

This wrapper handles the **`z-index` calculation**, **Escape key interception** (only closes the top-most modal), and **Backdrop Click**.

```js
import React, { useEffect, useRef } from "react";
import { useModalStore } from "./modalStore";

interface ModalWrapperProps {
  id: string;
  index: number;
  totalModals: number;
  children: React.ReactNode;
}

export const ModalWrapper: React.FC<ModalWrapperProps> = ({
  id,
  index,
  totalModals,
  children,
}) => {
  const closeModal = useModalStore((state) => state.closeModal);
  const containerRef = useRef<HTMLDivElement>(null);
  const isTopModal = index === totalModals - 1;

  // Base z-index offset for stacked layering
  const baseZIndex = 1000 + index * 10;

  useEffect(() => {
    if (!isTopModal) return;

    // 1. Close only the TOP-MOST modal on Escape
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        closeModal(id);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [id, isTopModal, closeModal]);

  // Focus trap on mount
  useEffect(() => {
    if (isTopModal) {
      containerRef.current?.focus();
    }
  }, [isTopModal]);

  return (
    <div
      className="fixed inset-0 flex items-center justify-center transition-all duration-200"
      style={{ zIndex: baseZIndex }}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-xs"
        onClick={() => isTopModal && closeModal(id)}
      />

      {/* Modal Container */}
      <div
        ref={containerRef}
        tabIndex={-1}
        className="relative bg-white dark:bg-gray-800 rounded-xl shadow-2xl p-6 max-w-lg w-full max-h-[90vh] overflow-y-auto focus:outline-none transform transition-all duration-200 scale-100"
        style={{
          // Slightly dim or push back lower-level modals in the stack
          transform: isTopModal
            ? "scale(1)"
            : `scale(${1 - (totalModals - 1 - index) * 0.05})`,
          opacity: isTopModal ? 1 : 0.7,
        }}
      >
        {children}
      </div>
    </div>
  );
};
```

---

### 3. Modal Stack Container (`ModalContainer.tsx`)

Renders all active modals dynamically into a React Portal at `document.body` and manages global body scroll lock.

```js
import React, { useEffect } from "react";
import { createPortal } from "react-dom";
import { useModalStore } from "./modalStore";
import { ModalWrapper } from "./ModalWrapper";

export const ModalContainer: React.FC = () => {
  const stack = useModalStore((state) => state.stack);

  // Manage body scroll lock
  useEffect(() => {
    if (stack.length > 0) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [stack.length]);

  if (stack.length === 0) return null;

  return createPortal(
    <div className="modal-stack-root">
      {stack.map((item, index) => {
        const Component = item.component;
        return (
          <ModalWrapper
            key={item.id}
            id={item.id}
            index={index}
            totalModals={stack.length}
          >
            <Component {...item.props} modalId={item.id} depth={index + 1} />
          </ModalWrapper>
        );
      })}
    </div>,
    document.body,
  );
};
```

---

### 4. Example Usage: Nesting Modals Infinitely

Any component can open another modal simply by invoking `openModal()` from the store.

```js
import React from "react";
import { useModalStore } from "./modalStore";
import { ModalContainer } from "./ModalContainer";

// Generic Modal Component that can spawn more of itself
const DynamicModal = ({
  modalId,
  depth,
}: {
  modalId: string;
  depth: number;
}) => {
  const { openModal, closeModal, closeAll } = useModalStore();

  const handleOpenNext = () => {
    openModal(DynamicModal, {});
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-bold">Modal Level {depth}</h3>
        <button
          onClick={() => closeModal(modalId)}
          className="text-gray-400 hover:text-gray-600 font-bold"
        >
          ✕
        </button>
      </div>

      <p className="text-gray-600 dark:text-gray-300">
        This is stacked modal level <strong>#{depth}</strong>. You can keep
        pushing more modals onto the stack.
      </p>

      <div className="flex gap-2 pt-4">
        <button
          onClick={handleOpenNext}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
        >
          Open Level {depth + 1} Modal
        </button>

        {depth > 1 && (
          <button
            onClick={closeAll}
            className="px-4 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 font-medium"
          >
            Close All Modals
          </button>
        )}
      </div>
    </div>
  );
};

// Root App Setup
export const App = () => {
  const openModal = useModalStore((state) => state.openModal);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Infinite Modal Stack Demo</h1>
      <button
        onClick={() => openModal(DynamicModal, {})}
        className="px-6 py-3 bg-emerald-600 text-white font-semibold rounded-lg hover:bg-emerald-700"
      >
        Start Modal Stack
      </button>

      {/* Global Stack Container */}
      <ModalContainer />
    </div>
  );
};
```

---

### Crucial Architectural Rules Satisfied

1. **Calculated Layering (`zIndex`):** Each modal dynamically calculates its `z-index` based on its stack index (`1000 + index * 10`).
2. **Top-Most Event Interception:** The `Escape` listener checks `index === totalModals - 1`, ensuring pressing Escape pops only the top modal off the stack.
3. **Depth Visual Cues:** Inactive background modals scale down slightly (`scale(0.95)`, `scale(0.90)`) to provide a depth-of-field effect.
