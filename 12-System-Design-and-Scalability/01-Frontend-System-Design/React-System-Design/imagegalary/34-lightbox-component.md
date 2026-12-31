# Lightbox Component

```jsx
import {
  useEffect
} from "react";

export default function Lightbox({
  images,
  currentIndex,
  setCurrentIndex,
  onClose
}) {
  if (
    currentIndex === null
  ) {
    return null;
  }

  const currentImage =
    images[currentIndex];

  useEffect(() => {

    function handleKeyDown(
      event
    ) {
      switch (event.key) {

        case "Escape":
          onClose();
          break;

        case "ArrowLeft":
          setCurrentIndex(prev =>
            prev === 0
              ? images.length - 1
              : prev - 1
          );

          break;

        case "ArrowRight":
          setCurrentIndex(prev =>
            (prev + 1) %
            images.length
          );

          break;

        default:
          break;
      }
    }

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () =>
      window.removeEventListener(
        "keydown",
        handleKeyDown
      );

  }, []);

  return (
    <div
      className="overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Image Preview"
    >
      <button
        className="close-btn"
        onClick={onClose}
      >
        ✕
      </button>

      <button
        aria-label="Previous Image"
        onClick={() =>
          setCurrentIndex(prev =>
            prev === 0
              ? images.length - 1
              : prev - 1
          )
        }
      >
        ◀
      </button>

      {

      <button
        aria-label="Next Image"
        onClick={() =>
          setCurrentIndex(prev =>
            (prev + 1) %
            images.length
          )
        }
      >
        ▶
      </button>
    </div>
  );
}
```

---

