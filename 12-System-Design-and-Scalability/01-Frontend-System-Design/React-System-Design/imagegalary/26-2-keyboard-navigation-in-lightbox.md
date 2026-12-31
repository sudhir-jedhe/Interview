# 2. Keyboard Navigation in Lightbox

A professional image gallery should support:

```txt
Esc         → Close

← Arrow     → Previous Image

→ Arrow     → Next Image
```

This aligns with accessibility guidance around keyboard-operable dialogs and navigation. [\[OffenderWa...r Customer \| PDF\]](https://persistentsystems.sharepoint.com/sites/extensure479/Shared%20Documents/OffenderWatch%20-%20Know%20Your%20Customer.pdf?web=1), [\[RFP 20-019...ments v0.2 \| PDF\]](https://persistentsystems.sharepoint.com/sites/EIS-SE-UserExperience/IBMShowroom/ReferenceProposals/Coles%20Australia/RFP%2020-019%20MDM%20Part%20A-4-B%20Coles%20Digital%20Accessibility%20Usability%20Requirements%20v0.2.pdf?web=1)

---

### Lightbox Component

```jsx
import {
  useEffect
} from "react";

function Lightbox({
  images,
  currentIndex,
  setCurrentIndex,
  onClose
}) {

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
    <div className="overlay">
      <button
        onClick={onClose}
      >
        ✕
      </button>

      <button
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

### Add Accessibility

```jsx
<div
  role="dialog"
  aria-modal="true"
  aria-label="Image Preview"
>
```

```jsx
<button
  aria-label="Previous Image"
>
```

```jsx
<button
  aria-label="Next Image"
>
```

---

