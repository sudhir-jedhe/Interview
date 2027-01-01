# Implementation

Here is the complete implementation of `useList` matching your specification, providing clean, immutable mutations for collections where each item has a unique string `id`.

---

### Implementation

```js
import { useState, useCallback, Dispatch, SetStateAction } from 'react';

export type ListItem = { id: string };

export type UpdatePatch<T extends ListItem> =
  | Partial<T>
  | ((prevItem: T) => T);

export interface UseListReturn<T extends ListItem> {
  /** Current array of items */
  items: T[];
  /** Appends an item to the end, or inserts it at the specified index */
  insert: (item: T, index?: number) => void;
  /** Merges a partial patch or maps the item with the specified id */
  update: (id: string, patchOrFn: UpdatePatch<T>) => void;
  /** Drops the item with the given id */
  remove: (id: string) => void;
  /** Reorders an item from fromIndex to toIndex. No-op if indexes are out of bounds */
  move: (fromIndex: number, toIndex: number) => void;
  /** Swaps the whole list (for example, after a fresh fetch or reset) */
  replace: (next: T[]) => void;
  /** Standard React state dispatcher for custom whole-array transformations */
  setItems: Dispatch<SetStateAction<T[]>>;
}

/**
 * Manages an array of items with IDs, exposing immutable helpers for
 * appending, inserting, updating, removing, and reordering.
 */
export function useList<T extends ListItem>(
  initialItems: T[] = []
): UseListReturn<T> {
  const [items, setItems] = useState<T[]>(initialItems);

  // 1. Insert (append or specific index)
  const insert = useCallback((item: T, index?: number) => {
    setItems((prev) => {
      if (index === undefined || index >= prev.length) {
        return [...prev, item];
      }
      const safeIndex = Math.max(0, index);
      const next = [...prev];
      next.splice(safeIndex, 0, item);
      return next;
    });
  }, []);

  // 2. Update (partial merge or functional transformer)
  const update = useCallback((id: string, patchOrFn: UpdatePatch<T>) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;

        if (typeof patchOrFn === 'function') {
          return patchOrFn(item);
        }

        return { ...item, ...patchOrFn };
      })
    );
  }, []);

  // 3. Remove by ID
  const remove = useCallback((id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  // 4. Move (reorder by index with bounds checking)
  const move = useCallback((fromIndex: number, toIndex: number) => {
    setItems((prev) => {
      const length = prev.length;
      if (
        fromIndex < 0 ||
        fromIndex >= length ||
        toIndex < 0 ||
        toIndex >= length ||
        fromIndex === toIndex
      ) {
        return prev;
      }

      const next = [...prev];
      const [movedItem] = next.splice(fromIndex, 1);
      next.splice(toIndex, 0, movedItem);
      return next;
    });
  }, []);

  // 5. Replace whole array
  const replace = useCallback((next: T[]) => {
    setItems(next);
  }, []);

  return {
    items,
    insert,
    update,
    remove,
    move,
    replace,
    setItems,
  };
}

```

---

### Usage Example: Attendee & Stage Manager

```js
import React, { useState } from 'react';
import { useList } from './useList';
import { ArrowUp, ArrowDown, Trash2, Plus, Edit2, Check } from 'lucide-react';

interface Attendee {
  id: string;
  name: string;
  role: string;
}

const INITIAL_ATTENDEES: Attendee[] = [
  { id: '1', name: 'Ada Lovelace', role: 'Speaker' },
  { id: '2', name: 'Grace Hopper', role: 'Keynote' },
  { id: '3', name: 'Margaret Hamilton', role: 'Panelist' },
];

export const AttendeeList = () => {
  const { items, insert, update, remove, move } = useList<Attendee>(INITIAL_ATTENDEES);
  const [newName, setNewName] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;

    insert({
      id: crypto.randomUUID(),
      name: newName.trim(),
      role: 'Attendee',
    });
    setNewName('');
  };

  const handleStartEdit = (attendee: Attendee) => {
    setEditingId(attendee.id);
    setEditName(attendee.name);
  };

  const handleSaveEdit = (id: string) => {
    if (editName.trim()) {
      update(id, { name: editName.trim() });
    }
    setEditingId(null);
  };

  return (
    <div className="max-w-md mx-auto p-4 border rounded-xl bg-white shadow-xs space-y-4">
      <div className="flex items-center justify-between border-b pb-2">
        <h3 className="font-semibold text-gray-900">Session Order ({items.length})</h3>
      </div>

      {/* Add Item Form */}
      <form onSubmit={handleAdd} className="flex gap-2">
        <input
          type="text"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder="Add attendee name..."
          className="flex-1 rounded-md border border-gray-300 px-3 py-1.5 text-sm focus:border-indigo-600 focus:outline-hidden"
        />
        <button
          type="submit"
          className="inline-flex items-center gap-1 rounded-md bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700"
        >
          <Plus className="h-3.5 w-3.5" />
          Add
        </button>
      </form>

      {/* Reorderable List */}
      <ul className="divide-y divide-gray-100 border rounded-lg overflow-hidden">
        {items.map((person, idx) => (
          <li
            key={person.id}
            className="flex items-center justify-between p-2.5 hover:bg-gray-50/80 transition-colors text-sm"
          >
            {/* Name / Inline Edit */}
            <div className="flex-1 min-w-0 pr-2">
              {editingId === person.id ? (
                <div className="flex items-center gap-1.5">
                  <input
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="border rounded px-2 py-0.5 text-xs w-full focus:outline-hidden"
                    autoFocus
                  />
                  <button
                    type="button"
                    onClick={() => handleSaveEdit(person.id)}
                    className="text-emerald-600 hover:text-emerald-700"
                  >
                    <Check className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <div className="flex items-baseline gap-2">
                  <span className="font-medium text-gray-800 truncate">{person.name}</span>
                  <span className="text-xs text-gray-400">{person.role}</span>
                </div>
              )}
            </div>

            {/* Actions: Move Up, Move Down, Edit, Delete */}
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                disabled={idx === 0}
                onClick={() => move(idx, idx - 1)}
                title="Move up"
                className="p-1 text-gray-400 hover:text-gray-700 disabled:opacity-20 disabled:hover:text-gray-400"
              >
                <ArrowUp className="h-3.5 w-3.5" />
              </button>

              <button
                type="button"
                disabled={idx === items.length - 1}
                onClick={() => move(idx, idx + 1)}
                title="Move down"
                className="p-1 text-gray-400 hover:text-gray-700 disabled:opacity-20 disabled:hover:text-gray-400"
              >
                <ArrowDown className="h-3.5 w-3.5" />
              </button>

              {editingId !== person.id && (
                <button
                  type="button"
                  onClick={() => handleStartEdit(person)}
                  className="p-1 text-gray-400 hover:text-gray-700"
                >
                  <Edit2 className="h-3.5 w-3.5" />
                </button>
              )}

              <button
                type="button"
                onClick={() => remove(person.id)}
                title="Remove"
                className="p-1 text-gray-400 hover:text-red-600"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </li>
        ))}

        {items.length === 0 && (
          <li className="p-4 text-center text-xs text-gray-400">List is empty.</li>
        )}
      </ul>
    </div>
  );
};

```

---

### Key Operational Guarantees

- **Dual-Format `update`:** Accepts either a partial patch (`update(id, { role: 'Lead' })`) or an updater function (`update(id, (prev) => ({ ...prev, count: prev.count + 1 }))`), mirroring React's functional updater pattern.
- **Safe Index Reordering:** `move` validates boundary conditions ($0 \le \text{fromIndex}, \text{toIndex} < \text{length}$) and returns the unmodified previous array when out-of-bounds inputs occur, eliminating invalid splice mutations.
- **Strict ID Contract:** The constraint `T extends { id: string }` ensures all item manipulations rely on stable identities rather than fragile array indices.

Show me how to pair useList with HTML5 drag-and-drop or @dnd-kit for reordering list items.

Here are the two industry-standard approaches to pair `useList` with drag-and-drop:

1. **`@dnd-kit` (Recommended):** Full accessibility (keyboard navigation), touch/mobile support, and fluid animations.
2. **HTML5 Native Drag-and-Drop:** Zero dependencies, lightweight, and ideal for straightforward desktop lists.

---
