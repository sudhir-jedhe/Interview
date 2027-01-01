# Approach 2: Usage in a Canvas / Board Component

### Approach 2: Usage in a Canvas / Board Component

Pair `useHistoryShortcuts` directly with `useHistoryState`:

```js
import { useHistoryState } from "@uidotdev/usehooks";
import { useHistoryShortcuts } from "./useHistoryShortcuts";

function KanbanBoardWithShortcuts() {
  const { state, set, undo, redo, clear, canUndo, canRedo } = useHistoryState({
    items: ["Design system", "API integration"],
  });

  // Wired once on mount; never suffers from stale `canUndo` / `canRedo` closures
  useHistoryShortcuts({
    undo,
    redo,
    canUndo,
    canRedo,
    ignoreInputs: true, // Preserves native Ctrl+Z inside <input> elements
  });

  const addItem = () => {
    set({
      items: [...state.items, `Task #${state.items.length + 1}`],
    });
  };

  return (
    <div>
      <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        <button type="button" onClick={addItem}>
          + Add Task
        </button>
        <button type="button" onClick={undo} disabled={!canUndo}>
          Undo (Ctrl/Cmd+Z)
        </button>
        <button type="button" onClick={redo} disabled={!canRedo}>
          Redo (Ctrl/Cmd+Shift+Z)
        </button>
        <button type="button" onClick={clear} disabled={!canUndo && !canRedo}>
          Reset
        </button>
      </div>

      <ul>
        {state.items.map((item, idx) => (
          <li key={`${item}-${idx}`}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
```

### Key Pitfalls Prevented

- **Native `<input>` / `<textarea>` collision (`ignoreInputs`):** Without checking `target.isContentEditable` or `INPUT` / `TEXTAREA`, pressing `Cmd+Z` while typing inside a search bar would hijack the browser's native text undo and revert your app-level state instead.
- **Cross-platform Redo parity:** macOS users universally use `Cmd+Shift+Z`, whereas Windows and Linux users expect both `Ctrl+Shift+Z` and `Ctrl+Y`. Supporting both (while ignoring `Cmd+Y`, which opens browser History on macOS) feels native on every OS.
- **Modifier key isolation (`!event.altKey`):** Rejecting `Alt` prevents accidental triggers on international keyboards where `Ctrl+Alt+Z` (AltGr) produces special characters.
- **No-op `preventDefault()` guard:** Only calling `event.preventDefault()` when `canUndo` or `canRedo` is actually `true` avoids swallowing keystrokes unnecessarily when the stack is empty.

| Shortcut                                | Platform        | Action                                     |
| --------------------------------------- | --------------- | ------------------------------------------ |
| **`Cmd + Z`**                           | macOS           | Triggers `undo()` when `canUndo` is `true` |
| **`Ctrl + Z`**                          | Windows / Linux | Triggers `undo()` when `canUndo` is `true` |
| **`Cmd + Shift + Z`**                   | macOS           | Triggers `redo()` when `canRedo` is `true` |
| **`Ctrl + Shift + Z`** / **`Ctrl + Y`** | Windows / Linux | Triggers `redo()` when `canRedo` is `true` |
