# How React's Diffing Algorithm Works Internally

How React's Diffing Algorithm Works Internally ⚛️
React uses Reconciliation to compare the previous and new element trees and determine what needs to change in the UI.

Key reconciliation scenarios:
Same element type: React reuses the existing Fiber and updates its props instead of creating a new one.
Different element type: React removes the old component subtree and creates a new one. The component's previous state is lost.
Updated props: The component Fiber is reused, but the component renders with the new props.
List insertion/deletion: React creates Fibers for new items and removes old items that no longer exist.
List reordering: Keys help React identify the same items even when their positions change, preserving their component state.
Without keys: React uses positional matching. After inserting or reordering items, a component's state can become associated with the wrong item.
Changed key: React treats the component as a new identity, unmounts the old one, and mounts a new one, resetting its state.

What do these methods do?
   reconcileChildFibers() – Entry point; selects the reconciliation path.
   reconcileSingleElement() – Matches a single child by key and type.
   reconcileChildrenArray() – Handles list reconciliation.
   updateSlot() – Attempts sequential child matching.
   mapRemainingChildren() – Stores unmatched old children in a Map.
   updateFromMap() – Finds reusable children using keys or indices.
   placeChild() – Identifies new or moved children.
Deletion handling – Removes unmatched old children.

Key takeaway: React uses element type, keys and position to decide whether to reuse, create, move or delete Fibers.

![alt text](image-1.png)
