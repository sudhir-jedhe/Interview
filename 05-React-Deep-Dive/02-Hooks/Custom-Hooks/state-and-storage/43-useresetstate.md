# Implementation

Here is the complete implementation of `useResetState` matching your exact specification, following the official React pattern for [adjusting state based on previous props during render](https://www.google.com/search?q=https://react.dev/learn/you-might-not-need-an-effect%23adjusting-some-state-when-a-prop-changes) to avoid race conditions, layout flashes, and unnecessary `useEffect` cycles.

---

### Implementation

```js
import { useState, Dispatch, SetStateAction } from 'react';

/**
 * Local state that resets when the source key changes.
 *
 * @param source - The identity/key of the item (e.g., record ID, user ID).
 * @param initialValue - Value to initialize with and reset to when `source` changes. Supports factory functions.
 * @returns A standard `[state, setState]` tuple.
 */
export function useResetState<T>(
  source: unknown,
  initialValue: T | (() => T)
): [T, Dispatch<SetStateAction<T>>] {
  // Store the key from the previous render alongside current state
  const [prevSource, setPrevSource] = useState(source);
  const [state, setState] = useState<T>(initialValue);

  // If the source key changed since the last render, immediately schedule
  // a state reset during the current render phase.
  if (!Object.is(source, prevSource)) {
    setPrevSource(source);
    setState(initialValue);
  }

  return [state, setState];
}

```

---

### Usage Example

```js
import React, { useState } from 'react';
import { useResetState } from './useResetState';

interface User {
  id: string;
  name: string;
  bio: string;
}

const USERS: User[] = [
  { id: 'usr_1', name: 'Ada Lovelace', bio: 'First computer programmer.' },
  { id: 'usr_2', name: 'Grace Hopper', bio: 'Pioneered machine-independent programming languages.' },
];

export const UserDraftEditor = () => {
  const [activeUserId, setActiveUserId] = useState<string>('usr_1');
  const activeUser = USERS.find((u) => u.id === activeUserId)!;

  return (
    <div className="max-w-md mx-auto p-6 space-y-4 border rounded-xl bg-white shadow-xs">
      <div className="flex gap-2">
        {USERS.map((user) => (
          <button
            key={user.id}
            type="button"
            onClick={() => setActiveUserId(user.id)}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md border transition ${
              user.id === activeUserId
                ? 'bg-indigo-600 text-white border-indigo-600'
                : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
            }`}
          >
            {user.name.split(' ')[0]}
          </button>
        ))}
      </div>

      <UserForm user={activeUser} />
    </div>
  );
};

const UserForm = ({ user }: { user: User }) => {
  // Resets `name` and `bio` whenever `user.id` changes
  const [name, setName] = useResetState(user.id, user.name);
  const [bio, setBio] = useResetState(user.id, user.bio);

  return (
    <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
      <div>
        <label className="block text-xs font-medium text-gray-700">Display Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mt-1 w-full rounded border border-gray-300 p-2 text-sm focus:border-indigo-500 focus:outline-hidden"
        />
      </div>

      <div>
        <label className="block text-xs font-medium text-gray-700">Bio</label>
        <textarea
          rows={3}
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          className="mt-1 w-full rounded border border-gray-300 p-2 text-sm focus:border-indigo-500 focus:outline-hidden"
        />
      </div>
    </form>
  );
};

```

---

### Architectural Advantages Over `useEffect`

| Consideration               | `useEffect` Sync                                                        | Render-Time Adjust (`useResetState`)                                      |
| --------------------------- | ----------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| **Render Passes**           | 2 renders (renders stale value first, triggers effect, then re-renders) | 1 visual paint (React restarts the render immediately with the new state) |
| **Flicker / Layout Shifts** | Common on slower devices or heavy DOM trees                             | None — stale data never reaches the browser paint tree                    |
| **Factory Functions**       | Requires manually checking `typeof initialValue === 'function'`         | Handled natively by React's internal `setState` dispatcher                |
| **Object Comparison**       | `useEffect` dependency array checks shallow references                  | Uses `Object.is` for exact primitive/identity equality checking           |

How can I update useResetState to also return an isDirty flag indicating whether the user has modified the initial value?

To track whether the state has diverged from its baseline, store the resolved baseline value alongside the source key. Because `initialValue` can be an object, array, or primitive, comparing them requires:

1. **Primitive / Identity check:** Using `Object.is` for quick checks.
2. **Deep structural equality (optional comparator):** Using an optional custom `isEqual` comparator (or fallback JSON serialization) so modifying an object field (`{ ...user, name: 'New' }`) correctly marks it dirty.

---

### Implementation

```js
import { useState, Dispatch, SetStateAction, useMemo } from 'react';

export interface UseResetStateOptions<T> {
  /**
   * Custom equality comparison between current state and baseline.
   * Defaults to Object.is (strict reference/primitive comparison).
   */
  isEqual?: (a: T, b: T) => boolean;
}

export type UseResetStateReturn<T> = [
  state: T,
  setState: Dispatch<SetStateAction<T>>,
  isDirty: boolean
];

/**
 * Local state that resets when the source key changes, with `isDirty` tracking.
 *
 * @param source - Identity key (record ID, user ID, tab ID).
 * @param initialValue - Initial value or initializer function.
 * @param options - Optional comparator for deep equality checks.
 * @returns Tuple of `[state, setState, isDirty]`
 */
export function useResetState<T>(
  source: unknown,
  initialValue: T | (() => T),
  options: UseResetStateOptions<T> = {}
): UseResetStateReturn<T> {
  const { isEqual = Object.is } = options;

  // Resolve initial value (handles initializer functions)
  const resolveInitial = (): T =>
    typeof initialValue === 'function'
      ? (initialValue as () => T)()
      : initialValue;

  // Store source key, resolved initial value, and active state
  const [prevSource, setPrevSource] = useState(source);
  const [baselineValue, setBaselineValue] = useState<T>(resolveInitial);
  const [state, setState] = useState<T>(baselineValue);

  // Synchronously reset during the render phase when source changes
  if (!Object.is(source, prevSource)) {
    const nextInitial = resolveInitial();
    setPrevSource(source);
    setBaselineValue(nextInitial);
    setState(nextInitial);
  }

  // Derive dirty flag against the active baseline
  const isDirty = useMemo(
    () => !isEqual(state, baselineValue),
    [state, baselineValue, isEqual]
  );

  return [state, setState, isDirty];
}

```

---

### Usage Example

#### 1. Primitive Strings & Numbers

```js
import React from 'react';
import { useResetState } from './useResetState';

interface User {
  id: string;
  name: string;
}

export const UserNameEditor = ({ user }: { user: User }) => {
  // isDirty compares string values via default Object.is
  const [name, setName, isDirty] = useResetState(user.id, user.name);

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border rounded px-3 py-1.5 text-sm"
        />
        {isDirty && (
          <span className="text-xs text-amber-600 font-medium">Unsaved</span>
        )}
      </div>

      <button
        type="button"
        disabled={!isDirty}
        onClick={() => console.log('Save:', name)}
        className="px-3 py-1 text-xs rounded bg-indigo-600 text-white disabled:opacity-40"
      >
        Save Changes
      </button>
    </div>
  );
};

```

#### 2. Complex Objects (Using Deep Equality)

When editing nested objects or forms, pass a deep comparator or `JSON.stringify` to avoid false positives from reference changes:

```js
import React from 'react';
import { useResetState } from './useResetState';

interface Profile {
  id: string;
  firstName: string;
  lastName: string;
  role: string;
}

// Deep comparator helper (or import fast-deep-equal / lodash.isequal)
const isDeepEqual = (a: any, b: any) => JSON.stringify(a) === JSON.stringify(b);

export const ProfileEditor = ({ profile }: { profile: Profile }) => {
  const [draft, setDraft, isDirty] = useResetState(profile.id, profile, {
    isEqual: isDeepEqual,
  });

  return (
    <form className="p-4 border rounded-lg space-y-3 max-w-sm">
      <div className="flex justify-between items-center">
        <h3 className="font-semibold text-sm">Edit Profile</h3>
        <span
          className={`text-xs px-2 py-0.5 rounded ${
            isDirty ? 'bg-amber-100 text-amber-800' : 'bg-gray-100 text-gray-500'
          }`}
        >
          {isDirty ? 'Modified' : 'Clean'}
        </span>
      </div>

      <input
        type="text"
        value={draft.firstName}
        onChange={(e) => setDraft((prev) => ({ ...prev, firstName: e.target.value }))}
        className="w-full border rounded p-1.5 text-sm"
      />

      <input
        type="text"
        value={draft.lastName}
        onChange={(e) => setDraft((prev) => ({ ...prev, lastName: e.target.value }))}
        className="w-full border rounded p-1.5 text-sm"
      />

      <button
        type="button"
        disabled={!isDirty}
        className="w-full bg-indigo-600 text-white py-1.5 rounded text-sm disabled:opacity-40"
      >
        Update Record
      </button>
    </form>
  );
};

```

---

### Key Architectural Behaviors

- **Render-Time Synchronization:** Changing `user.id` causes the hook to update `baselineValue` and `state` inside the current render before DOM paint, ensuring `isDirty` immediately recalculates to `false` without a 1-frame "dirty" flash.
- **Reverting Restores Clean State:** If a user types `"Alice"`, deletes it, and types the original value `"Bob"` back, `!isEqual(state, baselineValue)` evaluates to `false`, automatically clearing the dirty badge.
- **Lazy Baseline Evaluation:** If `initialValue` is passed as a function `() => expensiveInit()`, it is executed only once per source change rather than on every re-render.

How can I update useResetState to also return a reset() function that reverts state back to the current baseline without changing source?

To support manual reverts, expose a stable `reset()` callback that restores `state` to `baselineValue` without requiring `source` to change.

The return signature can be provided either as an extended tuple `[state, setState, isDirty, reset]` or an object/tuple hybrid. Below is the updated hook:

---

### Implementation

```js
import { useState, Dispatch, SetStateAction, useMemo, useCallback } from 'react';

export interface UseResetStateOptions<T> {
  /**
   * Custom equality comparison between current state and baseline.
   * Defaults to Object.is.
   */
  isEqual?: (a: T, b: T) => boolean;
}

export type UseResetStateReturn<T> = [
  state: T,
  setState: Dispatch<SetStateAction<T>>,
  isDirty: boolean,
  reset: () => void
];

/**
 * Local state that resets when source changes, tracks dirty state,
 * and provides a manual reset() callback to discard edits.
 */
export function useResetState<T>(
  source: unknown,
  initialValue: T | (() => T),
  options: UseResetStateOptions<T> = {}
): UseResetStateReturn<T> {
  const { isEqual = Object.is } = options;

  const resolveInitial = useCallback((): T => {
    return typeof initialValue === 'function'
      ? (initialValue as () => T)()
      : initialValue;
  }, [initialValue]);

  // Keep track of previous source, initial baseline, and current editable state
  const [prevSource, setPrevSource] = useState(source);
  const [baselineValue, setBaselineValue] = useState<T>(resolveInitial);
  const [state, setState] = useState<T>(baselineValue);

  // Synchronously reset during the render phase when the source identity changes
  if (!Object.is(source, prevSource)) {
    const nextInitial = resolveInitial();
    setPrevSource(source);
    setBaselineValue(nextInitial);
    setState(nextInitial);
  }

  // Derive dirty state against active baseline
  const isDirty = useMemo(
    () => !isEqual(state, baselineValue),
    [state, baselineValue, isEqual]
  );

  // Manual reset to current baseline without source change
  const reset = useCallback(() => {
    setState(baselineValue);
  }, [baselineValue]);

  return [state, setState, isDirty, reset];
}

```

---

### Usage Example

```js
import React from 'react';
import { useResetState } from './useResetState';

interface ArticleDraft {
  id: string;
  title: string;
  body: string;
}

const ARTICLE: ArticleDraft = {
  id: 'post_101',
  title: 'Understanding React Render-Phase Resets',
  body: 'Storing key properties during render prevents unnecessary effect passes...',
};

export const DraftEditor = () => {
  const [article, setArticle] = React.useState(ARTICLE);

  // Tuple includes [state, setState, isDirty, reset]
  const [draftTitle, setDraftTitle, isTitleDirty, resetTitle] = useResetState(
    article.id,
    article.title
  );

  const [draftBody, setDraftBody, isBodyDirty, resetBody] = useResetState(
    article.id,
    article.body
  );

  const isAnyDirty = isTitleDirty || isBodyDirty;

  const handleDiscardAll = () => {
    resetTitle();
    resetBody();
  };

  const handleSave = () => {
    setArticle({
      ...article,
      title: draftTitle,
      body: draftBody,
    });
  };

  return (
    <div className="max-w-md mx-auto p-4 border rounded-xl space-y-4 bg-white shadow-xs">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-gray-900">Article Editor</h3>
        {isAnyDirty ? (
          <span className="text-xs font-medium text-amber-600 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
            Unsaved Changes
          </span>
        ) : (
          <span className="text-xs font-medium text-gray-400">All saved</span>
        )}
      </div>

      <div className="space-y-1">
        <div className="flex justify-between text-xs">
          <label className="font-medium text-gray-700">Title</label>
          {isTitleDirty && (
            <button
              type="button"
              onClick={resetTitle}
              className="text-indigo-600 hover:underline"
            >
              Revert title
            </button>
          )}
        </div>
        <input
          type="text"
          value={draftTitle}
          onChange={(e) => setDraftTitle(e.target.value)}
          className="w-full border rounded-md p-2 text-sm focus:border-indigo-500 focus:outline-hidden"
        />
      </div>

      <div className="space-y-1">
        <div className="flex justify-between text-xs">
          <label className="font-medium text-gray-700">Content</label>
          {isBodyDirty && (
            <button
              type="button"
              onClick={resetBody}
              className="text-indigo-600 hover:underline"
            >
              Revert content
            </button>
          )}
        </div>
        <textarea
          rows={4}
          value={draftBody}
          onChange={(e) => setDraftBody(e.target.value)}
          className="w-full border rounded-md p-2 text-sm focus:border-indigo-500 focus:outline-hidden"
        />
      </div>

      <div className="flex justify-end gap-2 pt-2 border-t">
        <button
          type="button"
          disabled={!isAnyDirty}
          onClick={handleDiscardAll}
          className="px-3 py-1.5 text-xs font-medium border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-40"
        >
          Discard Edits
        </button>
        <button
          type="button"
          disabled={!isAnyDirty}
          onClick={handleSave}
          className="px-3 py-1.5 text-xs font-medium bg-indigo-600 text-white rounded-md hover:bg-indigo-700 disabled:opacity-40"
        >
          Save
        </button>
      </div>
    </div>
  );
};

```

---

### Behavior Details

- **No Re-rendering of Baseline:** `reset()` sets `state` directly back to `baselineValue`, which triggers a single re-render where `isDirty` evaluates to `false` immediately.
- **Commit on Save:** When changes are committed to the parent record (`article.id` stays the same, but parent `article.title` changes), passing the updated parent value updates the baseline automatically on the next render pass if you pass `article.title` into `initialValue`.

Show me how to adapt useResetState to cache draft edits per source ID in localStorage so switching back restores uncommitted edits.

To cache drafts per source ID in `localStorage`, maintain a keyed registry (`Record<string, T>`) in storage. When the user switches IDs:

1. **Rehydration Priority:** If a cached draft exists in `localStorage` for the incoming `source` ID, load the cached draft; otherwise, fall back to `initialValue`.
2. **Debounced or Change-Based Writes:** Persist edits to `storageKey` scoped by `source` (`{ [source]: draft }`).
3. **Commit / Discard Actions:** Expose `commit()` (to clear the draft from cache upon a successful save) and `discard()` (to purge the cache and revert immediately to `initialValue`).
4. **Render-Time Synchronisation:** Switch the active state in the render phase so there is no layout jump or flash of the previous record's cached draft.

---

### 1. Implementation: `useCachedResetState.ts`

```js
import { useState, Dispatch, SetStateAction, useMemo, useCallback } from 'react';

export interface UseCachedResetStateOptions<T> {
  /** Root key for localStorage namespace. e.g. "article_drafts" */
  storageKey?: string;
  /** Equality comparator to compute `isDirty` against the original baseline. */
  isEqual?: (a: T, b: T) => boolean;
}

export type UseCachedResetStateReturn<T> = [
  state: T,
  setState: Dispatch<SetStateAction<T>>,
  isDirty: boolean,
  actions: {
    /** Discards cached draft and reverts state to initialValue */
    discard: () => void;
    /** Keeps current state as the baseline and clears this ID from localStorage */
    commit: () => void;
    /** True if state is being restored from a local draft rather than pristine initialValue */
    hasCachedDraft: boolean;
  }
];

// Read specific source draft from storage
function readDraftFromStorage<T>(storageKey: string | undefined, sourceId: string): T | null {
  if (!storageKey || typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (!raw) return null;
    const registry: Record<string, T> = JSON.parse(raw);
    return registry[sourceId] ?? null;
  } catch (err) {
    console.warn(`[useCachedResetState] Failed to read key "${storageKey}":`, err);
    return null;
  }
}

// Write or remove specific source draft in storage
function writeDraftToStorage<T>(
  storageKey: string | undefined,
  sourceId: string,
  value: T | null
): void {
  if (!storageKey || typeof window === 'undefined') return;
  try {
    const raw = window.localStorage.getItem(storageKey);
    const registry: Record<string, T> = raw ? JSON.parse(raw) : {};

    if (value === null) {
      delete registry[sourceId];
      if (Object.keys(registry).length === 0) {
        window.localStorage.removeItem(storageKey);
        return;
      }
    } else {
      registry[sourceId] = value;
    }

    window.localStorage.setItem(storageKey, JSON.stringify(registry));
  } catch (err) {
    console.warn(`[useCachedResetState] Failed to write key "${storageKey}":`, err);
  }
}

export function useCachedResetState<T>(
  source: string | number,
  initialValue: T | (() => T),
  options: UseCachedResetStateOptions<T> = {}
): UseCachedResetStateReturn<T> {
  const { storageKey, isEqual = Object.is } = options;
  const sourceId = String(source);

  const resolveInitial = useCallback((): T => {
    return typeof initialValue === 'function'
      ? (initialValue as () => T)()
      : initialValue;
  }, [initialValue]);

  // Read draft or fallback to initialValue
  const getInitialState = (): { baseline: T; current: T; hasDraft: boolean } => {
    const baseline = resolveInitial();
    const cached = readDraftFromStorage<T>(storageKey, sourceId);
    return {
      baseline,
      current: cached !== null ? cached : baseline,
      hasDraft: cached !== null,
    };
  };

  const [prevSource, setPrevSource] = useState(sourceId);
  const [snapshot, setSnapshot] = useState(getInitialState);

  // Synchronous render-phase adjustment when source changes
  if (sourceId !== prevSource) {
    setPrevSource(sourceId);
    setSnapshot(getInitialState());
  }

  const { baseline, current: state, hasDraft } = snapshot;

  // Custom setter that updates state and syncs to localStorage
  const setState: Dispatch<SetStateAction<T>> = useCallback(
    (updater) => {
      setSnapshot((prev) => {
        const nextState =
          typeof updater === 'function'
            ? (updater as (p: T) => T)(prev.current)
            : updater;

        // If returned to original baseline, clear cache entry
        if (isEqual(nextState, prev.baseline)) {
          writeDraftToStorage(storageKey, sourceId, null);
          return { ...prev, current: nextState, hasDraft: false };
        }

        // Otherwise write modified draft to storage
        writeDraftToStorage(storageKey, sourceId, nextState);
        return { ...prev, current: nextState, hasDraft: true };
      });
    },
    [isEqual, storageKey, sourceId]
  );

  // Discard draft: reverts to baseline and wipes key from localStorage
  const discard = useCallback(() => {
    writeDraftToStorage(storageKey, sourceId, null);
    setSnapshot((prev) => ({
      ...prev,
      current: prev.baseline,
      hasDraft: false,
    }));
  }, [storageKey, sourceId]);

  // Commit: marks current state as baseline and cleans up cache
  const commit = useCallback(() => {
    writeDraftToStorage(storageKey, sourceId, null);
    setSnapshot((prev) => ({
      ...prev,
      baseline: prev.current,
      hasDraft: false,
    }));
  }, [storageKey, sourceId]);

  const isDirty = useMemo(
    () => !isEqual(state, baseline),
    [state, baseline, isEqual]
  );

  return [state, setState, isDirty, { discard, commit, hasCachedDraft: hasDraft }];
}

```

---

### 2. Usage Example: Multi-User Switcher

Switching between users preserves in-progress unsaved text in `localStorage`. Navigating back restores the user's uncommitted text, while clicking **Save** commits the change and purges the draft entry.

```js
import React, { useState } from 'react';
import { useCachedResetState } from './useCachedResetState';

interface UserRecord {
  id: string;
  name: string;
  notes: string;
}

const USERS: UserRecord[] = [
  { id: 'usr_1', name: 'Ada Lovelace', notes: 'Pioneered computing routines.' },
  { id: 'usr_2', name: 'Grace Hopper', notes: 'Created early compiler specifications.' },
  { id: 'usr_3', name: 'Margaret Hamilton', notes: 'Directed Apollo onboard flight software.' },
];

export const MultiRecordEditor = () => {
  const [selectedId, setSelectedId] = useState<string>('usr_1');
  const activeUser = USERS.find((u) => u.id === selectedId)!;

  return (
    <div className="max-w-lg mx-auto p-6 space-y-4 border rounded-xl bg-white shadow-xs">
      <div className="flex gap-2 border-b pb-3">
        {USERS.map((user) => (
          <button
            key={user.id}
            type="button"
            onClick={() => setSelectedId(user.id)}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md border transition ${
              user.id === selectedId
                ? 'bg-indigo-600 text-white border-indigo-600'
                : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
            }`}
          >
            {user.name.split(' ')[0]}
          </button>
        ))}
      </div>

      <UserEditorCard user={activeUser} />
    </div>
  );
};

const UserEditorCard = ({ user }: { user: UserRecord }) => {
  // Keyed to user.id, persisted in 'user_notes_drafts'
  const [notes, setNotes, isDirty, { discard, commit, hasCachedDraft }] =
    useCachedResetState(user.id, user.notes, {
      storageKey: 'user_notes_drafts',
    });

  const handleSave = () => {
    // 1. Commit draft to backend/database
    console.log(`Saved user ${user.id}:`, notes);

    // 2. Clear localStorage draft and set current value as clean baseline
    commit();
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-bold text-gray-900">{user.name}</h4>
        <div className="flex items-center gap-2">
          {hasCachedDraft && (
            <span className="text-xs bg-amber-50 text-amber-700 border border-amber-200 px-2 py-0.5 rounded-full font-medium">
              Restored Draft
            </span>
          )}
          {isDirty && !hasCachedDraft && (
            <span className="text-xs text-gray-400">Unsaved edits</span>
          )}
        </div>
      </div>

      <textarea
        rows={4}
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        className="w-full rounded-md border border-gray-300 p-2.5 text-sm focus:border-indigo-500 focus:outline-hidden"
      />

      <div className="flex justify-end gap-2 pt-2">
        <button
          type="button"
          disabled={!isDirty}
          onClick={discard}
          className="px-3 py-1.5 text-xs font-medium border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-40"
        >
          Discard Draft
        </button>
        <button
          type="button"
          disabled={!isDirty}
          onClick={handleSave}
          className="px-3 py-1.5 text-xs font-medium bg-indigo-600 text-white rounded-md hover:bg-indigo-700 disabled:opacity-40"
        >
          Save Changes
        </button>
      </div>
    </div>
  );
};

```

---

### Storage Registry Format

The hook stores entries under a single namespaced JSON map in `localStorage`:

```json
{
  "usr_1": "Pioneered computing routines. (Draft revision)",
  "usr_3": "Directed Apollo flight software... (Work in progress)"
}
```

- **Storage Minimisation:** When all drafts are discarded or committed, empty keys are deleted from the registry. If no keys remain, the top-level `user_notes_drafts` key is removed from `localStorage`.
- **Zero Flash of Old State:** The `if (sourceId !== prevSource)` check updates `snapshot` before painting, preventing brief visual flashes of the previous record's text.
- **Auto-Revert Cleanup:** If the user modifies text and then manually changes it back to match the pristine baseline, the draft is automatically pruned from `localStorage`.
