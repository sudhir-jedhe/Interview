# Complete React Component

```jsx
import React,
{
  useState,
  useRef,
  useEffect
} from "react";

const treeData = [
  {
    id: "documents",
    name: "Documents",
    children: [
      {
        id: "resume",
        name: "Resume.pdf"
      },
      {
        id: "notes",
        name: "Notes.docx"
      }
    ]
  },
  {
    id: "images",
    name: "Images",
    children: [
      {
        id: "cat",
        name: "Cat.jpg"
      },
      {
        id: "dog",
        name: "Dog.jpg"
      }
    ]
  }
];

export default function FileExplorer() {

  const [expanded,
         setExpanded] =
    useState({
      documents: true,
      images: false
    });

  const [focusedIndex,
         setFocusedIndex] =
    useState(0);

  const nodeRefs =
    useRef([]);

  const flattenTree =
    () => {

      const result = [];

      treeData.forEach(folder => {

        result.push({
          ...folder,
          isFolder: true
        });

        if (
          expanded[folder.id]
        ) {

          folder.children?.forEach(
            file => {

              result.push({
                ...file,
                parent:
                  folder.id,
                isFolder: false
              });

            }
          );
        }
      });

      return result;
    };

  const visibleNodes =
    flattenTree();

  useEffect(() => {

    nodeRefs.current[
      focusedIndex
    ]?.focus();

  }, [focusedIndex]);

  const handleKeyDown =
    event => {

      switch (
        event.key
      ) {

        case "ArrowDown":

          setFocusedIndex(
            prev =>
              Math.min(
                prev + 1,
                visibleNodes.length -
                1
              )
          );

          break;

        case "ArrowUp":

          setFocusedIndex(
            prev =>
              Math.max(
                prev - 1,
                0
              )
          );

          break;

        case "ArrowRight": {

          const node =
            visibleNodes[
              focusedIndex
            ];

          if (
            node.isFolder
          ) {
            setExpanded(
              prev => ({
                ...prev,
                [node.id]:
                  true
              })
            );
          }

          break;
        }

        case "ArrowLeft": {

          const node =
            visibleNodes[
              focusedIndex
            ];

          if (
            node.isFolder
          ) {

            setExpanded(
              prev => ({
                ...prev,
                [node.id]:
                  false
              })
            );
          }

          break;
        }

        case "Enter":

          const node =
            visibleNodes[
              focusedIndex
            ];

          if (
            node.isFolder
          ) {

            setExpanded(
              prev => ({
                ...prev,
                [node.id]:
                  !prev[node.id]
              })
            );
          }

          break;

        default:
          break;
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

      {visibleNodes.map(
        (node, index) => {

          const isExpanded =
            expanded[node.id];

          return (

            <div
              key={node.id}

              ref={element => {

                nodeRefs.current[
                  index
                ] = element;
              }}

              role="treeitem"

              tabIndex={
                focusedIndex ===
                index
                  ? 0
                  : -1
              }

              aria-selected={
                focusedIndex ===
                index
              }

              aria-expanded={
                node.isFolder
                  ? isExpanded
                  : undefined
              }

              style={{
                paddingLeft:
                  node.parent
                    ? "30px"
                    : "10px",

                paddingTop:
                  "5px",

                paddingBottom:
                  "5px",

                background:
                  focusedIndex ===
                  index
                    ? "#2563eb"
                    : "white",

                color:
                  focusedIndex ===
                  index
                    ? "white"
                    : "black",

                cursor:
                  "pointer"
              }}
            >

              {node.isFolder
                ? (
                  isExpanded
                    ? "📂 "
                    : "📁 "
                )
                : "📄 "}

              {node.name}

            </div>
          );
        }
      )}

    </div>
  );
}
```

***

