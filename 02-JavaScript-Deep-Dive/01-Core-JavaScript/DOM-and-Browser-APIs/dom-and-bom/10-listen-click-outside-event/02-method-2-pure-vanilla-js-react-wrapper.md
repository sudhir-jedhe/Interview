# Method 2: Pure Vanilla JS / React Wrapper Component

### Method 2: Pure Vanilla JS / React Wrapper Component

If you prefer a self-contained wrapper component without creating custom hooks:

```tsx
import React, { useRef, useEffect } from "react";

interface ClickOutsideProps {
  children: React.ReactNode;
  onClickOutside: () => void;
  className?: string;
}

export const ClickOutside: React.FC<ClickOutsideProps> = ({
  children,
  onClickOutside,
  className,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent | TouchEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        onClickOutside();
      }
    };

    document.addEventListener("mousedown", handleClick);
    document.addEventListener("touchstart", handleClick);

    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("touchstart", handleClick);
    };
  }, [onClickOutside]);

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
};
```

#### Usage

```tsx
<ClickOutside onClickOutside={() => setIsOpen(false)}>
  <div className="modal">
    <h2>Modal Title</h2>
    <p>Modal content goes here...</p>
  </div>
</ClickOutside>
```

---

### Important Considerations

1. **`mousedown` vs `click**`: Using `mousedown`instead of`click`prevents edge cases where a user presses down inside the element, drags outside, and releases (which triggers a`click` outside).
2. **`contains()` method**: `el.contains(event.target)` checks whether the clicked element is either the element itself or any child nested inside it.
3. **Portal Modals**: If your modal renders inside a React Portal (outside the main DOM tree), pass portal refs or check if the target element lives within the portal container.
