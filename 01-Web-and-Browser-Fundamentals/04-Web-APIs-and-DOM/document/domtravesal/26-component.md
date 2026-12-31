# Component

```jsx
import {
  useRef,
  useState
} from "react";

function FileExplorer() {

  const [selectedIndex,
         setSelectedIndex] =
    useState(0);

  const itemRefs =
    useRef([]);

  const handleKeyDown =
    (event) => {

      if (
        event.key === "ArrowDown"
      ) {

        const nextIndex =
          Math.min(
            selectedIndex + 1,
            files.length - 1
          );

        setSelectedIndex(
          nextIndex
        );

        itemRefs.current[
          nextIndex
        ]?.focus();
      }

      if (
        event.key === "ArrowUp"
      ) {

        const previousIndex =
          Math.max(
            selectedIndex - 1,
            0
          );

        setSelectedIndex(
          previousIndex
        );

        itemRefs.current[
          previousIndex
        ]?.focus();
      }
    };

  return (

    <div
      role="tree"
      aria-label="File Explorer"
      onKeyDown={
        handleKeyDown
      }
    >

      {files.map(
        (file, index) => (

          <div
            key={file.id}

            ref={element =>
              (
                itemRefs.current[
                  index
                ] = element
              )
            }

            role="treeitem"

            tabIndex={
              selectedIndex ===
              index
                ? 0
                : -1
            }

            aria-selected={
              selectedIndex ===
              index
            }

            className={
              selectedIndex ===
              index
                ? "active"
                : ""
            }
          >
            {file.name}
          </div>

        )
      )}

    </div>
  );
}

export default FileExplorer;
```

***

# Focus Flow

```text
Documents
     ↓ Arrow Down
Images
     ↓ Arrow Down
Videos
```

Focus moves using:

```jsx
itemRefs.current[index]
  .focus();
```

***

