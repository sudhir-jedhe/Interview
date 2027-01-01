# Count Set Bits in a Binary Number

### 1. Count Set Bits in a Binary Number

> **Problem Statement:** Implement a function to find set bits in binary representation of a given integer.

```typescript
function countSetBits(n: number): number {
  let count = 0;
  let num = n >>> 0; // Cast to 32-bit unsigned integer

  while (num > 0) {
    num &= num - 1; // Brian Kernighan's Algorithm: clears lowest set bit
    count++;
  }

  return count;
}
```

Here is how to count set bits (the number of `1` bits, also called **Hamming weight**) in JavaScript.

### 1. Brian Kernighan’s Algorithm (32-bit signed integers)

Each `n & (n - 1)` operation clears the lowest set bit (`1`) in `n`, so the loop runs only as many times as there are set bits:

```javascript
function countSetBits(n) {
  let count = 0;
  while (n !== 0) {
    n &= n - 1;
    count++;
  }
  return count;
}

// Examples:
console.log(countSetBits(13)); // 3  (13 in binary is 1101)
console.log(countSetBits(0)); // 0
```

### 2. Using `BigInt` (Arbitrary-precision / Large Integers)

Standard JavaScript bitwise operators truncate numbers to **32-bit** signed integers. If you need to count set bits for numbers larger than `2^31 - 1` (up to `Number.MAX_SAFE_INTEGER` or `BigInt` values), convert to binary string or use `BigInt`:

```javascript
function countSetBitsBig(n) {
  let num = BigInt(n);
  if (num < 0n) {
    throw new RangeError(
      "Expected a non-negative integer for arbitrary-precision bit counting.",
    );
  }
  let count = 0;
  while (num > 0n) {
    num &= num - 1n;
    count++;
  }
  return count;
}

console.log(countSetBitsBig(9007199254740991)); // 53 (Number.MAX_SAFE_INTEGER)
```

### Complexity

- **Time Complexity:** $O(k)$, where $k$ is the number of set bits (at most $32$ for 32-bit integers).
- **Space Complexity:** $O(1)$.

---

### 2. Find Element in Rotated Array

> **Problem Statement:** Implement a function to find an integer in a rotated sorted array.

```typescript
function search(nums: number[], target: number): number {
  let left = 0;
  let right = nums.length - 1;

  while (left <= right) {
    const mid = (left + right) >> 1;

    if (nums[mid] === target) return mid;

    // Check if the left half is sorted
    if (nums[left] <= nums[mid]) {
      if (nums[left] <= target && target < nums[mid]) {
        right = mid - 1;
      } else {
        left = mid + 1;
      }
    } else {
      // Right half is sorted
      if (nums[mid] < target && target <= nums[right]) {
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }
  }

  return -1;
}
```

---

### 3. Find Missing Number in Sequence

> **Problem Statement:** Implement a function to find the missing element in an array.

```typescript
function missingNumber(nums: number[]): number {
  const n = nums.length;
  // Gauss formula for sum of 0..n
  const expectedSum = (n * (n + 1)) / 2;
  const actualSum = nums.reduce((acc, curr) => acc + curr, 0);

  return expectedSum - actualSum;
}
```

---

### 4. Linked List Detect Cycle

> **Problem Statement:** Implement a function to detect if there are cycles in a linked list.

```typescript
interface ListNode {
  val: number;
  next: ListNode | null;
}

function hasCycle(head: ListNode | null): boolean {
  if (!head || !head.next) return false;

  let slow: ListNode | null = head;
  let fast: ListNode | null = head;

  // Floyd's Cycle-Finding Algorithm (Tortoise and Hare)
  while (fast !== null && fast.next !== null) {
    slow = slow!.next;
    fast = fast.next.next;

    if (slow === fast) {
      return true;
    }
  }

  return false;
}
```

---

### 5. Smallest Element in Rotated Sorted Array

> **Problem Statement:** Implement a function to find the smallest element in rotated sorted array.

```typescript
function findMin(nums: number[]): number {
  let left = 0;
  let right = nums.length - 1;

  while (left < right) {
    const mid = (left + right) >> 1;

    // If middle element is greater than rightmost element, minimum is in the right half
    if (nums[mid] > nums[right]) {
      left = mid + 1;
    } else {
      right = mid;
    }
  }

  return nums[left];
}
```

---

### 6. Sum Without Addition

> **Problem Statement:** Implement a function to find the sum of two integers without using `+` and `-` operator.

```typescript
function getSum(a: number, b: number): number {
  while (b !== 0) {
    const carry = (a & b) << 1; // Compute carry bits
    a = a ^ b; // XOR sum without carry
    b = carry; // Shift carry for next iteration
  }

  return a;
}
```

### 1. `useClickAnywhere`

> **Problem Statement:** Implement a hook that handles click events anywhere in the window.

```typescript
import { useEffect, useRef } from "react";

export function useClickAnywhere(handler: (event: MouseEvent) => void): void {
  const savedHandler = useRef(handler);

  useEffect(() => {
    savedHandler.current = handler;
  }, [handler]);

  useEffect(() => {
    const listener = (event: MouseEvent) => {
      savedHandler.current(event);
    };

    window.addEventListener("click", listener);
    return () => {
      window.removeEventListener("click", listener);
    };
  }, []);
}
```

---

### 2. `useClickOutside`

> **Problem Statement:** Implement a hook that detects clicks outside of a specified element.

```typescript
import { useEffect, useRef, RefObject } from "react";

export function useClickOutside<T extends HTMLElement>(
  ref: RefObject<T | null>,
  handler: (event: MouseEvent | TouchEvent) => void,
): void {
  const savedHandler = useRef(handler);

  useEffect(() => {
    savedHandler.current = handler;
  }, [handler]);

  useEffect(() => {
    const listener = (event: MouseEvent | TouchEvent) => {
      const target = event.target as Node;
      if (!ref.current || ref.current.contains(target)) {
        return;
      }
      savedHandler.current(event);
    };

    document.addEventListener("mousedown", listener);
    document.addEventListener("touchstart", listener);

    return () => {
      document.removeEventListener("mousedown", listener);
      document.removeEventListener("touchstart", listener);
    };
  }, [ref]);
}
```

---

### 3. `useDebounce`

> **Problem Statement:** Implement a hook that debounces a value.

```typescript
import { useState, useEffect } from "react";

export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(timer);
    };
  }, [value, delay]);

  return debouncedValue;
}
```

---

### 4. `useEffectOnce`

> **Problem Statement:** Implement a hook that runs an effect only once.

```typescript
import { useEffect, useRef, EffectCallback } from "react";

export function useEffectOnce(effect: EffectCallback): void {
  const effectRef = useRef(effect);
  const destroyRef = useRef<ReturnType<EffectCallback>>();
  const hasRun = useRef(false);

  useEffect(() => {
    if (!hasRun.current) {
      hasRun.current = true;
      destroyRef.current = effectRef.current();
    }

    return () => {
      if (destroyRef.current) {
        destroyRef.current();
      }
    };
  }, []);
}
```

---

### 5. `useEventListener`

> **Problem Statement:** Implement a hook that subscribes to browser events.

```typescript
import { useEffect, useRef } from "react";

export function useEventListener<K extends keyof WindowEventMap>(
  eventName: K,
  handler: (event: WindowEventMap[K]) => void,
  element?: undefined,
  options?: boolean | AddEventListenerOptions,
): void;
export function useEventListener<
  K extends keyof HTMLElementEventMap,
  T extends HTMLElement = HTMLElement,
>(
  eventName: K,
  handler: (event: HTMLElementEventMap[K]) => void,
  element: React.RefObject<T | null> | T | null,
  options?: boolean | AddEventListenerOptions,
): void;
export function useEventListener(
  eventName: string,
  handler: (event: Event) => void,
  element?: any,
  options?: boolean | AddEventListenerOptions,
): void {
  const savedHandler = useRef(handler);

  useEffect(() => {
    savedHandler.current = handler;
  }, [handler]);

  useEffect(() => {
    const targetElement: EventTarget =
      element && "current" in element ? element.current : element || window;

    if (!targetElement?.addEventListener) return;

    const eventListener = (event: Event) => savedHandler.current(event);

    targetElement.addEventListener(eventName, eventListener, options);

    return () => {
      targetElement.removeEventListener(eventName, eventListener, options);
    };
  }, [eventName, element, options]);
}
```

---

### 6. `useFocus`

> **Problem Statement:** Implement a hook that enables focusing an element programmatically.

```typescript
import { useRef, useCallback, RefObject } from "react";

export function useFocus<T extends HTMLElement = HTMLElement>(): [
  RefObject<T | null>,
  () => void,
] {
  const ref = useRef<T | null>(null);

  const setFocus = useCallback(() => {
    ref.current?.focus();
  }, []);

  return [ref, setFocus];
}
```

### 1. `useThrottle`

> **Problem Statement:** Implement a hook that throttles a value.

```typescript
import { useState, useEffect, useRef } from "react";

export function useThrottle<T>(value: T, interval: number = 500): T {
  const [throttledValue, setThrottledValue] = useState<T>(value);
  const lastExecuted = useRef<number>(Date.now());

  useEffect(() => {
    const elapsed = Date.now() - lastExecuted.current;

    if (elapsed >= interval) {
      lastExecuted.current = Date.now();
      setThrottledValue(value);
    } else {
      const timer = setTimeout(() => {
        lastExecuted.current = Date.now();
        setThrottledValue(value);
      }, interval - elapsed);

      return () => clearTimeout(timer);
    }
  }, [value, interval]);

  return throttledValue;
}
```

---

### 2. `useToggle`

> **Problem Statement:** Implement a hook that manages a boolean toggle state.

```typescript
import { useState, useCallback } from "react";

export function useToggle(
  defaultValue: boolean = false,
): [boolean, (value?: boolean) => void] {
  const [value, setValue] = useState<boolean>(defaultValue);

  const toggle = useCallback((customValue?: boolean) => {
    setValue((current) =>
      typeof customValue === "boolean" ? customValue : !current,
    );
  }, []);

  return [value, toggle];
}
```

---

### 3. `useWindowSize`

> **Problem Statement:** Implement a hook that returns the current height and width of the window.

```typescript
import { useState, useEffect } from "react";

interface WindowSize {
  width: number;
  height: number;
}

export function useWindowSize(): WindowSize {
  const [windowSize, setWindowSize] = useState<WindowSize>(() => ({
    width: typeof window !== "undefined" ? window.innerWidth : 0,
    height: typeof window !== "undefined" ? window.innerHeight : 0,
  }));

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener("resize", handleResize);
    handleResize(); // Initial measurement

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return windowSize;
}
```

---

### 4. Longest Increasing Subsequence ($O(N \log N)$)

> **Problem Statement:** Implement a function to find the length of the longest increasing subsequence.

```typescript
export function lengthOfLIS(nums: number[]): number {
  if (nums.length === 0) return 0;

  const tails: number[] = [];

  for (const num of nums) {
    let left = 0;
    let right = tails.length;

    // Binary search for insertion point
    while (left < right) {
      const mid = (left + right) >> 1;
      if (tails[mid] < num) {
        left = mid + 1;
      } else {
        right = mid;
      }
    }

    tails[left] = num;
  }

  return tails.length;
}
```

---

### 5. Minimum Coins for Change (Coin Change DP)

> **Problem Statement:** Implement a function to return minimum coins needed to make the given amount.

```typescript
export function coinChange(coins: number[], amount: number): number {
  const dp: number[] = new Array(amount + 1).fill(Infinity);
  dp[0] = 0;

  for (let i = 1; i <= amount; i++) {
    for (const coin of coins) {
      if (i - coin >= 0) {
        dp[i] = Math.min(dp[i], dp[i - coin] + 1);
      }
    }
  }

  return dp[amount] === Infinity ? -1 : dp[amount];
}
```

---

### 6. Task Coordination (Task Scheduler with Cooldown)

> **Problem Statement:** Implement a function to find minimum intervals for tasks with cooldown.

```typescript
export function leastInterval(tasks: string[], n: number): number {
  const counts = new Map<string, number>();
  let maxFreq = 0;

  for (const task of tasks) {
    const count = (counts.get(task) || 0) + 1;
    counts.set(task, count);
    maxFreq = Math.max(maxFreq, count);
  }

  let maxFreqCount = 0;
  for (const count of counts.values()) {
    if (count === maxFreq) {
      maxFreqCount++;
    }
  }

  // Calculate required slots framed by max frequency tasks
  const emptySlots = (maxFreq - 1) * (n + 1) + maxFreqCount;

  return Math.max(tasks.length, emptySlots);
}
```

### 1. Mini Object-Relational Mapper (Basic CRUD)

> **Problem Statement:** Implement a simplified Prisma-like in-memory object-relational mapper (ORM) with model delegates and basic CRUD operations.

```typescript
type WhereClause<T> = Partial<T>;

class ModelDelegate<T extends { id: string | number }> {
  private records: Map<string | number, T> = new Map();

  async create(args: { data: T }): Promise<T> {
    const record = { ...args.data };
    this.records.set(record.id, record);
    return record;
  }

  async findUnique(args: {
    where: { id: string | number };
  }): Promise<T | null> {
    return this.records.get(args.where.id) ?? null;
  }

  async findMany(args?: { where?: WhereClause<T> }): Promise<T[]> {
    const all = Array.from(this.records.values());
    if (!args?.where) return all;

    return all.filter((item) =>
      Object.entries(args.where!).every(([k, v]) => item[k as keyof T] === v),
    );
  }

  async update(args: {
    where: { id: string | number };
    data: Partial<T>;
  }): Promise<T> {
    const record = this.records.get(args.where.id);
    if (!record) throw new Error("Record not found");

    const updated = { ...record, ...args.data };
    this.records.set(args.where.id, updated);
    return updated;
  }

  async delete(args: { where: { id: string | number } }): Promise<T> {
    const record = this.records.get(args.where.id);
    if (!record) throw new Error("Record not found");

    this.records.delete(args.where.id);
    return record;
  }
}

export class MiniORM {
  [key: string]: any;

  constructor(models: string[]) {
    for (const model of models) {
      this[model] = new ModelDelegate();
    }
  }
}
```

---

### 2. Mini Object-Relational Mapper II (Rich Filtering & Sorting)

> **Problem Statement:** Implement a simplified Prisma-like in-memory object-relational mapper (ORM) with richer filtering and sorting.

```typescript
type FilterOperator<V> = {
  equals?: V;
  in?: V[];
  notIn?: V[];
  lt?: number;
  lte?: number;
  gt?: number;
  gte?: number;
  contains?: string;
  startsWith?: string;
  endsWith?: string;
};

type ComplexWhere<T> = {
  [K in keyof T]?: T[K] | FilterOperator<T[K]>;
} & {
  AND?: ComplexWhere<T>[];
  OR?: ComplexWhere<T>[];
  NOT?: ComplexWhere<T>;
};

type OrderBy<T> = {
  [K in keyof T]?: "asc" | "desc";
};

export class AdvancedModelDelegate<T extends { id: string | number }> {
  private records: Map<string | number, T> = new Map();

  async create(args: { data: T }): Promise<T> {
    const record = { ...args.data };
    this.records.set(record.id, record);
    return record;
  }

  private matchesCondition(val: any, cond: any): boolean {
    if (cond === undefined) return true;
    if (typeof cond !== "object" || cond === null || Array.isArray(cond)) {
      return val === cond;
    }

    const ops = cond as FilterOperator<any>;
    if (ops.equals !== undefined && val !== ops.equals) return false;
    if (ops.in !== undefined && !ops.in.includes(val)) return false;
    if (ops.notIn !== undefined && ops.notIn.includes(val)) return false;
    if (ops.gt !== undefined && val <= ops.gt) return false;
    if (ops.gte !== undefined && val < ops.gte) return false;
    if (ops.lt !== undefined && val >= ops.lt) return false;
    if (ops.lte !== undefined && val > ops.lte) return false;
    if (ops.contains !== undefined && !String(val).includes(ops.contains))
      return false;
    if (ops.startsWith !== undefined && !String(val).startsWith(ops.startsWith))
      return false;
    if (ops.endsWith !== undefined && !String(val).endsWith(ops.endsWith))
      return false;

    return true;
  }

  private evaluateWhere(item: T, where?: ComplexWhere<T>): boolean {
    if (!where) return true;

    if (where.AND && !where.AND.every((w) => this.evaluateWhere(item, w)))
      return false;
    if (where.OR && !where.OR.some((w) => this.evaluateWhere(item, w)))
      return false;
    if (where.NOT && this.evaluateWhere(item, where.NOT)) return false;

    for (const [key, cond] of Object.entries(where)) {
      if (["AND", "OR", "NOT"].includes(key)) continue;
      if (!this.matchesCondition(item[key as keyof T], cond)) return false;
    }

    return true;
  }

  async findMany(args?: {
    where?: ComplexWhere<T>;
    orderBy?: OrderBy<T>;
    skip?: number;
    take?: number;
  }): Promise<T[]> {
    let list = Array.from(this.records.values()).filter((item) =>
      this.evaluateWhere(item, args?.where),
    );

    if (args?.orderBy) {
      const [field, direction] = Object.entries(args.orderBy)[0] as [
        keyof T,
        "asc" | "desc",
      ];
      list.sort((a, b) => {
        if (a[field] < b[field]) return direction === "asc" ? -1 : 1;
        if (a[field] > b[field]) return direction === "asc" ? 1 : -1;
        return 0;
      });
    }

    if (args?.skip) list = list.slice(args.skip);
    if (args?.take !== undefined) list = list.slice(0, args.take);

    return list;
  }
}
```

---

### 3. Mini Object-Relational Mapper III (Field Selection & Relational Includes)

> **Problem Statement:** Implement a simplified Prisma-like in-memory object-relational mapper (ORM) with field selection and relation includes.

```typescript
export interface SchemaConfig {
  models: {
    [modelName: string]: {
      relations?: {
        [relationName: string]: {
          type: "hasMany" | "belongsTo";
          targetModel: string;
          foreignKey: string;
          referenceKey?: string; // default 'id'
        };
      };
    };
  };
}

export class RelationalORM {
  private tables = new Map<string, Map<string | number, any>>();
  private schema: SchemaConfig;

  constructor(schema: SchemaConfig) {
    this.schema = schema;
    for (const model of Object.keys(schema.models)) {
      this.tables.set(model, new Map());
      (this as any)[model] = this.createDelegate(model);
    }
  }

  private createDelegate(modelName: string) {
    const table = this.tables.get(modelName)!;
    const modelDef = this.schema.models[modelName];

    return {
      create: async (args: { data: any }) => {
        table.set(args.data.id, { ...args.data });
        return { ...args.data };
      },

      findUnique: async (args: {
        where: { id: string | number };
        select?: Record<string, boolean>;
        include?: Record<string, boolean>;
      }) => {
        const row = table.get(args.where.id);
        if (!row) return null;

        let result: any = { ...row };

        // 1. Process Relations (include)
        if (args.include && modelDef.relations) {
          for (const [relName, enabled] of Object.entries(args.include)) {
            if (!enabled || !modelDef.relations[relName]) continue;

            const rel = modelDef.relations[relName];
            const targetTable = this.tables.get(rel.targetModel)!;
            const targetRows = Array.from(targetTable.values());

            if (rel.type === "belongsTo") {
              const refId = row[rel.foreignKey];
              result[relName] = targetTable.get(refId) ?? null;
            } else if (rel.type === "hasMany") {
              const ownKey = rel.referenceKey || "id";
              result[relName] = targetRows.filter(
                (tr) => tr[rel.foreignKey] === row[ownKey],
              );
            }
          }
        }

        // 2. Process Field Selection (select)
        if (args.select) {
          const selected: any = {};
          for (const [k, v] of Object.entries(args.select)) {
            if (v && result[k] !== undefined) {
              selected[k] = result[k];
            }
          }
          return selected;
        }

        return result;
      },
    };
  }
}
```

---

### 4. Rich Text to HTML

> **Problem Statement:** Implement a function that converts styled text ranges into a canonical HTML string.

```typescript
export interface StyleRange {
  start: number;
  end: number;
  style: "b" | "i" | "u" | "em" | "strong" | "s" | string;
}

export function richTextToHTML(text: string, ranges: StyleRange[]): string {
  // Generate boundary tags for every index
  const tagOpen = new Map<number, string[]>();
  const tagClose = new Map<number, string[]>();

  for (const { start, end, style } of ranges) {
    const clampedStart = Math.max(0, Math.min(start, text.length));
    const clampedEnd = Math.max(0, Math.min(end, text.length));

    if (clampedStart >= clampedEnd) continue;

    if (!tagOpen.has(clampedStart)) tagOpen.set(clampedStart, []);
    if (!tagClose.has(clampedEnd)) tagClose.set(clampedEnd, []);

    tagOpen.get(clampedStart)!.push(style);
    tagClose.get(clampedEnd)!.push(style);
  }

  let html = "";
  const activeStack: string[] = [];

  for (let i = 0; i <= text.length; i++) {
    // 1. Close tags terminating at this position
    if (tagClose.has(i)) {
      const closing = tagClose.get(i)!;
      for (const style of closing) {
        const lastIdx = activeStack.lastIndexOf(style);
        if (lastIdx !== -1) {
          // Re-nest to maintain clean balanced HTML
          const toReopen = activeStack.slice(lastIdx + 1);
          for (let j = activeStack.length - 1; j >= lastIdx; j--) {
            html += `</${activeStack[j]}>`;
          }
          activeStack.splice(lastIdx, 1);
          for (const s of toReopen) {
            html += `<${s}>`;
          }
        }
      }
    }

    // 2. Open tags starting at this position
    if (tagOpen.has(i)) {
      const opening = tagOpen.get(i)!;
      for (const style of opening) {
        html += `<${style}>`;
        activeStack.push(style);
      }
    }

    // 3. Append current character
    if (i < text.length) {
      const char = text[i];
      if (char === "&") html += "&amp;";
      else if (char === "<") html += "&lt;";
      else if (char === ">") html += "&gt;";
      else html += char;
    }
  }

  // Close remaining unclosed tags
  while (activeStack.length) {
    html += `</${activeStack.pop()}>`;
  }

  return html;
}
```

### 1. `useHover`

> **Problem Statement:** Implement a hook that tracks whether an element is being hovered.

```typescript
import { useState, useRef, useEffect, RefObject } from "react";

export function useHover<T extends HTMLElement = HTMLElement>(): [
  RefObject<T | null>,
  boolean,
] {
  const [isHovered, setIsHovered] = useState(false);
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const handleMouseEnter = () => setIsHovered(true);
    const handleMouseLeave = () => setIsHovered(false);

    node.addEventListener("mouseenter", handleMouseEnter);
    node.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      node.removeEventListener("mouseenter", handleMouseEnter);
      node.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return [ref, isHovered];
}
```

---

### 2. `useIdle`

> **Problem Statement:** Implement a hook that detects user inactivity.

```typescript
import { useState, useEffect, useRef } from "react";

const DEFAULT_EVENTS: (keyof WindowEventMap)[] = [
  "mousemove",
  "mousedown",
  "keydown",
  "touchstart",
  "scroll",
];

export function useIdle(
  ms: number = 60000,
  events: (keyof WindowEventMap)[] = DEFAULT_EVENTS,
): boolean {
  const [isIdle, setIsIdle] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleActivity = () => {
      setIsIdle(false);

      if (timer.current) {
        clearTimeout(timer.current);
      }

      timer.current = setTimeout(() => {
        setIsIdle(true);
      }, ms);
    };

    // Initial timer setup
    handleActivity();

    events.forEach((event) => {
      window.addEventListener(event, handleActivity, { passive: true });
    });

    return () => {
      if (timer.current) clearTimeout(timer.current);
      events.forEach((event) => {
        window.removeEventListener(event, handleActivity);
      });
    };
  }, [ms, events]);

  return isIdle;
}
```

---

### 3. `useInputControl`

> **Problem Statement:** Implement a hook that manages a controlled input value and tracks its dirty and touched state.

```typescript
import { useState, useCallback, ChangeEvent } from "react";

export interface InputControlOptions<T> {
  initialValue: T;
  validate?: (value: T) => boolean;
}

export function useInputControl<T extends string | number = string>(
  initialValue: T,
  validate?: (value: T) => boolean,
) {
  const [value, setValue] = useState<T>(initialValue);
  const [isTouched, setIsTouched] = useState(false);
  const [isDirty, setIsDirty] = useState(false);

  const onChange = useCallback(
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement> | T) => {
      const nextValue =
        typeof e === "object" && e !== null && "target" in e
          ? (e.target.value as T)
          : e;

      setValue(nextValue);
      setIsDirty(nextValue !== initialValue);
    },
    [initialValue],
  );

  const onBlur = useCallback(() => {
    setIsTouched(true);
  }, []);

  const reset = useCallback(() => {
    setValue(initialValue);
    setIsTouched(false);
    setIsDirty(false);
  }, [initialValue]);

  const isValid = validate ? validate(value) : true;

  return {
    value,
    isDirty,
    isTouched,
    isValid,
    bind: {
      value,
      onChange,
      onBlur,
    },
    setValue,
    reset,
  };
}
```

---

### 4. `useInterval`

> **Problem Statement:** Implement a hook that creates an interval that invokes a callback function at a specified delay.

```typescript
import { useEffect, useRef } from "react";

export function useInterval(callback: () => void, delay: number | null): void {
  const savedCallback = useRef(callback);

  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  useEffect(() => {
    if (delay === null || delay < 0) return;

    const tick = () => savedCallback.current();
    const id = setInterval(tick, delay);

    return () => clearInterval(id);
  }, [delay]);
}
```

---

### 5. `useKeyPress`

> **Problem Statement:** Implement a hook that subscribes to keyboard events.

```typescript
import { useState, useEffect, useRef } from "react";

export function useKeyPress(
  targetKey: string,
  onKeyDown?: (event: KeyboardEvent) => void,
  onKeyUp?: (event: KeyboardEvent) => void,
): boolean {
  const [keyPressed, setKeyPressed] = useState(false);

  const savedOnKeyDown = useRef(onKeyDown);
  const savedOnKeyUp = useRef(onKeyUp);

  useEffect(() => {
    savedOnKeyDown.current = onKeyDown;
    savedOnKeyUp.current = onKeyUp;
  }, [onKeyDown, onKeyUp]);

  useEffect(() => {
    const downHandler = (event: KeyboardEvent) => {
      if (event.key === targetKey) {
        setKeyPressed(true);
        savedOnKeyDown.current?.(event);
      }
    };

    const upHandler = (event: KeyboardEvent) => {
      if (event.key === targetKey) {
        setKeyPressed(false);
        savedOnKeyUp.current?.(event);
      }
    };

    window.addEventListener("keydown", downHandler);
    window.addEventListener("keyup", upHandler);

    return () => {
      window.removeEventListener("keydown", downHandler);
      window.removeEventListener("keyup", upHandler);
    };
  }, [targetKey]);

  return keyPressed;
}
```

### 1. Palindromic Substrings

> **Problem Statement:** Implement a function to count all palindromic substrings in a string.

```typescript
function countSubstrings(s: string): number {
  let count = 0;

  const expandAroundCenter = (left: number, right: number) => {
    while (left >= 0 && right < s.length && s[left] === s[right]) {
      count++;
      left--;
      right++;
    }
  };

  for (let i = 0; i < s.length; i++) {
    expandAroundCenter(i, i); // Odd-length palindromes
    expandAroundCenter(i, i + 1); // Even-length palindromes
  }

  return count;
}
```

---

### 2. Shortest Substring Containing Characters (Minimum Window Substring)

> **Problem Statement:** Implement a function to return the smallest substring of a string containing all characters from another string.

```typescript
function minWindow(s: string, t: string): string {
  if (s.length === 0 || t.length === 0) return "";

  const targetCounts = new Map<string, number>();
  for (const char of t) {
    targetCounts.set(char, (targetCounts.get(char) || 0) + 1);
  }

  const windowCounts = new Map<string, number>();
  let have = 0;
  const need = targetCounts.size;

  let minLen = Infinity;
  let minWindowIndices: [number, number] = [-1, -1];
  let left = 0;

  for (let right = 0; right < s.length; right++) {
    const char = s[right];
    windowCounts.set(char, (windowCounts.get(char) || 0) + 1);

    if (
      targetCounts.has(char) &&
      windowCounts.get(char) === targetCounts.get(char)
    ) {
      have++;
    }

    while (have === need) {
      if (right - left + 1 < minLen) {
        minLen = right - left + 1;
        minWindowIndices = [left, right];
      }

      const leftChar = s[left];
      windowCounts.set(leftChar, windowCounts.get(leftChar)! - 1);
      if (
        targetCounts.has(leftChar) &&
        windowCounts.get(leftChar)! < targetCounts.get(leftChar)!
      ) {
        have--;
      }
      left++;
    }
  }

  return minLen === Infinity
    ? ""
    : s.slice(minWindowIndices[0], minWindowIndices[1] + 1);
}
```

---

### 3. String Anagram Groups (Group Anagrams)

> **Problem Statement:** Implement a function to group an array of strings into anagrams.

```typescript
function groupAnagrams(strs: string[]): string[][] {
  const map = new Map<string, string[]>();

  for (const str of strs) {
    const key = str.split("").sort().join("");
    if (!map.has(key)) {
      map.set(key, []);
    }
    map.get(key)!.push(str);
  }

  return Array.from(map.values());
}
```

---

### 4. Balanced Brackets (Valid Parentheses)

> **Problem Statement:** Implement a function to determine if a string contains balanced brackets.

```typescript
function isBalanced(s: string): boolean {
  const stack: string[] = [];
  const matching: Record<string, string> = {
    ")": "(",
    "}": "{",
    "]": "[",
  };

  for (const char of s) {
    if (char === "(" || char === "{" || char === "[") {
      stack.push(char);
    } else if (char === ")" || char === "}" || char === "]") {
      if (stack.length === 0 || stack.pop() !== matching[char]) {
        return false;
      }
    }
  }

  return stack.length === 0;
}
```

---

### 5. Find Word in Grid (Word Search / Backtracking)

> **Problem Statement:** Implement a function to check the existence of a word in a grid.

```typescript
function exist(board: string[][], word: string): boolean {
  const rows = board.length;
  const cols = board[0].length;

  const backtrack = (r: number, c: number, index: number): boolean => {
    if (index === word.length) return true;
    if (
      r < 0 ||
      c < 0 ||
      r >= rows ||
      c >= cols ||
      board[r][c] !== word[index]
    ) {
      return false;
    }

    const temp = board[r][c];
    board[r][c] = "#"; // Mark cell as visited

    const found =
      backtrack(r + 1, c, index + 1) ||
      backtrack(r - 1, c, index + 1) ||
      backtrack(r, c + 1, index + 1) ||
      backtrack(r, c - 1, index + 1);

    board[r][c] = temp; // Restore cell
    return found;
  };

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (board[r][c] === word[0] && backtrack(r, c, 0)) {
        return true;
      }
    }
  }

  return false;
}
```

---

### 6. String Anagram (Valid Anagram)

> **Problem Statement:** Implement a function to determine if two strings are anagram of each other.

```typescript
function isAnagram(s: string, t: string): boolean {
  if (s.length !== t.length) return false;

  const countMap: Record<string, number> = {};

  for (const char of s) {
    countMap[char] = (countMap[char] || 0) + 1;
  }

  for (const char of t) {
    if (!countMap[char]) return false;
    countMap[char]--;
  }

  return true;
}
```

### 1. `useMap`

> **Problem Statement:** Implement a hook that manages a JavaScript map.

```typescript
import { useState, useCallback } from "react";

export interface MapActions<K, V> {
  set: (key: K, value: V) => void;
  setAll: (entries: Iterable<readonly [K, V]>) => void;
  remove: (key: K) => void;
  reset: () => void;
  get: (key: K) => V | undefined;
}

export function useMap<K, V>(
  initialEntries?: Iterable<readonly [K, V]>,
): [Map<K, V>, MapActions<K, V>] {
  const [map, setMap] = useState(() => new Map<K, V>(initialEntries));

  const set = useCallback((key: K, value: V) => {
    setMap((prev) => {
      const next = new Map(prev);
      next.set(key, value);
      return next;
    });
  }, []);

  const setAll = useCallback((entries: Iterable<readonly [K, V]>) => {
    setMap(new Map(entries));
  }, []);

  const remove = useCallback((key: K) => {
    setMap((prev) => {
      const next = new Map(prev);
      next.delete(key);
      return next;
    });
  }, []);

  const reset = useCallback(() => {
    setMap(new Map(initialEntries));
  }, [initialEntries]);

  const get = useCallback((key: K) => map.get(key), [map]);

  const actions: MapActions<K, V> = {
    set,
    setAll,
    remove,
    reset,
    get,
  };

  return [map, actions];
}
```

---

### 2. `useTimeout`

> **Problem Statement:** Implement a hook that invokes a callback function after a specified delay.

```typescript
import { useEffect, useRef } from "react";

export function useTimeout(
  callback: () => void,
  delay: number | null,
): { clear: () => void; reset: () => void } {
  const savedCallback = useRef(callback);
  const timeoutId = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  const clear = () => {
    if (timeoutId.current !== null) {
      clearTimeout(timeoutId.current);
      timeoutId.current = null;
    }
  };

  const set = () => {
    clear();
    if (delay !== null && delay >= 0) {
      timeoutId.current = setTimeout(() => {
        savedCallback.current();
      }, delay);
    }
  };

  useEffect(() => {
    set();
    return clear;
  }, [delay]);

  return { clear, reset: set };
}
```

---

### 3. `useCountdown`

> **Problem Statement:** Implement a hook that manages a countdown.

```typescript
import { useState, useEffect, useRef, useCallback } from "react";

export interface CountdownOptions {
  countStart: number;
  intervalMs?: number;
  countStop?: number;
  onComplete?: () => void;
}

export function useCountdown({
  countStart,
  intervalMs = 1000,
  countStop = 0,
  onComplete,
}: CountdownOptions) {
  const [count, setCount] = useState(countStart);
  const [isRunning, setIsRunning] = useState(false);
  const savedOnComplete = useRef(onComplete);

  useEffect(() => {
    savedOnComplete.current = onComplete;
  }, [onComplete]);

  const start = useCallback(() => setIsRunning(true), []);
  const pause = useCallback(() => setIsRunning(false), []);
  const reset = useCallback(() => {
    setIsRunning(false);
    setCount(countStart);
  }, [countStart]);

  useEffect(() => {
    if (!isRunning) return;

    if (count <= countStop) {
      setIsRunning(false);
      savedOnComplete.current?.();
      return;
    }

    const timer = setInterval(() => {
      setCount((prev) => {
        if (prev - 1 <= countStop) {
          clearInterval(timer);
          setIsRunning(false);
          savedOnComplete.current?.();
          return countStop;
        }
        return prev - 1;
      });
    }, intervalMs);

    return () => clearInterval(timer);
  }, [isRunning, count, countStop, intervalMs]);

  return { count, isRunning, start, pause, reset };
}
```

---

### 4. `useBoolean II`

> **Problem Statement:** Implement an optimized version of the useBoolean hook.

```typescript
import { useState, useMemo } from "react";

export interface UseBooleanOutputHandlers {
  setTrue: () => void;
  setFalse: () => void;
  toggle: () => void;
}

export function useBoolean(
  initialValue: boolean = false,
): [boolean, UseBooleanOutputHandlers] {
  const [value, setValue] = useState(initialValue);

  const handlers = useMemo(
    () => ({
      setTrue: () => setValue(true),
      setFalse: () => setValue(false),
      toggle: () => setValue((prev) => !prev),
    }),
    [],
  );

  return [value, handlers];
}
```

---

### 5. `useBreakpoint`

> **Problem Statement:** Implement a hook that returns the current breakpoint name based on the current window width.

```typescript
import { useState, useEffect } from "react";

export type BreakpointConfig = Record<string, number>;

const defaultBreakpoints: BreakpointConfig = {
  xs: 0,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536,
};

export function useBreakpoint(
  breakpoints: BreakpointConfig = defaultBreakpoints,
): string {
  const [breakpoint, setBreakpoint] = useState<string>("");

  useEffect(() => {
    // Sort descending by min-width to match largest valid breakpoint first
    const sorted = Object.entries(breakpoints).sort(([, a], [, b]) => b - a);

    const updateBreakpoint = () => {
      const width = window.innerWidth;
      const matched = sorted.find(([, minWidth]) => width >= minWidth);
      setBreakpoint(matched ? matched[0] : sorted[sorted.length - 1][0]);
    };

    updateBreakpoint();
    window.addEventListener("resize", updateBreakpoint);

    return () => window.removeEventListener("resize", updateBreakpoint);
  }, [breakpoints]);

  return breakpoint;
}
```

### 1. Flip Binary Tree (Invert Binary Tree)

> **Problem Statement:** Implement a function to flip the nodes in a binary tree.

```typescript
interface TreeNode {
  val: number;
  left: TreeNode | null;
  right: TreeNode | null;
}

function invertTree(root: TreeNode | null): TreeNode | null {
  if (!root) return null;

  const temp = root.left;
  root.left = invertTree(root.right);
  root.right = invertTree(temp);

  return root;
}
```

---

### 2. Binary Tree Equal (Same Tree)

> **Problem Statement:** Implement a function to determine whether two binary trees are equal.

```typescript
function isSameTree(p: TreeNode | null, q: TreeNode | null): boolean {
  if (!p && !q) return true;
  if (!p || !q || p.val !== q.val) return false;

  return isSameTree(p.left, q.left) && isSameTree(p.right, q.right);
}
```

---

### 3. Binary Tree Level Order Traversal

> **Problem Statement:** Implement a function to find the level order traversal of a binary tree.

```typescript
function levelOrder(root: TreeNode | null): number[][] {
  if (!root) return [];

  const result: number[][] = [];
  const queue: TreeNode[] = [root];

  while (queue.length > 0) {
    const levelSize = queue.length;
    const currentLevel: number[] = [];

    for (let i = 0; i < levelSize; i++) {
      const node = queue.shift()!;
      currentLevel.push(node.val);

      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }

    result.push(currentLevel);
  }

  return result;
}
```

---

### 4. Binary Tree Maximum Depth

> **Problem Statement:** Implement a function to find the maximum depth of a binary tree.

```typescript
function maxDepth(root: TreeNode | null): number {
  if (!root) return 0;

  const leftDepth = maxDepth(root.left);
  const rightDepth = maxDepth(root.right);

  return 1 + Math.max(leftDepth, rightDepth);
}
```

---

### 5. Find the Longest Palindromic Substring

> **Problem Statement:** Implement a function to find the longest palindromic substring.

```typescript
function longestPalindrome(s: string): string {
  if (s.length <= 1) return s;

  let start = 0;
  let maxLen = 0;

  const expand = (left: number, right: number) => {
    while (left >= 0 && right < s.length && s[left] === s[right]) {
      const currentLen = right - left + 1;
      if (currentLen > maxLen) {
        maxLen = currentLen;
        start = left;
      }
      left--;
      right++;
    }
  };

  for (let i = 0; i < s.length; i++) {
    expand(i, i); // Odd-length palindromes
    expand(i, i + 1); // Even-length palindromes
  }

  return s.substring(start, start + maxLen);
}
```

---

### 6. Longest Non-repeating Substring

> **Problem Statement:** Implement a function to find the length of longest substring with unique characters.

```typescript
function lengthOfLongestSubstring(s: string): number {
  const charMap = new Map<string, number>();
  let maxLen = 0;
  let left = 0;

  for (let right = 0; right < s.length; right++) {
    const char = s[right];

    if (charMap.has(char) && charMap.get(char)! >= left) {
      left = charMap.get(char)! + 1;
    }

    charMap.set(char, right);
    maxLen = Math.max(maxLen, right - left + 1);
  }

  return maxLen;
}
```

### 1. Binary Tree Maximum Total Path (Binary Tree Maximum Path Sum)

> **Problem Statement:** Implement a function to find the maximum total of nodes in a binary tree path.

```typescript
interface TreeNode {
  val: number;
  left: TreeNode | null;
  right: TreeNode | null;
}

function maxPathSum(root: TreeNode | null): number {
  let globalMax = -Infinity;

  const getBranchMax = (node: TreeNode | null): number => {
    if (!node) return 0;

    // Ignore paths with negative sums
    const leftGain = Math.max(0, getBranchMax(node.left));
    const rightGain = Math.max(0, getBranchMax(node.right));

    // Path passing through this node as the highest root
    const currentPathSum = node.val + leftGain + rightGain;
    globalMax = Math.max(globalMax, currentPathSum);

    // Return the max single path extending upwards
    return node.val + Math.max(leftGain, rightGain);
  };

  getBranchMax(root);
  return globalMax;
}
```

---

### 2. Binary Tree Subtree (Subtree of Another Tree)

> **Problem Statement:** Implement a function to check if a binary tree is a subtree of another binary tree.

```typescript
function isSubtree(root: TreeNode | null, subRoot: TreeNode | null): boolean {
  if (!root) return false;
  if (isSameTree(root, subRoot)) return true;

  return isSubtree(root.left, subRoot) || isSubtree(root.right, subRoot);
}

function isSameTree(p: TreeNode | null, q: TreeNode | null): boolean {
  if (!p && !q) return true;
  if (!p || !q || p.val !== q.val) return false;

  return isSameTree(p.left, q.left) && isSameTree(p.right, q.right);
}
```

---

### 3. `getElementsByStyle`

> **Problem Statement:** Implement a function to get all DOM elements that are rendered using the specified style.

```typescript
function getElementsByStyle(
  property: string,
  value: string,
  root: Element = document.body,
): Element[] {
  const matchingElements: Element[] = [];

  const traverse = (element: Element) => {
    const computedStyle = window.getComputedStyle(element);

    // Check computed style property value
    if (computedStyle.getPropertyValue(property) === value) {
      matchingElements.push(element);
    }

    for (let i = 0; i < element.children.length; i++) {
      traverse(element.children[i]);
    }
  };

  if (root) traverse(root);
  return matchingElements;
}
```

---

### 4. Image Carousel (Basic)

> **Problem Statement:** Build an image carousel that displays a sequence of images.

```js
import React, { useState } from 'react';

interface CarouselProps {
  images: { src: string; alt?: string }[];
}

export const ImageCarousel: React.FC<CarouselProps> = ({ images }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!images.length) return null;

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="relative w-full max-w-lg mx-auto overflow-hidden rounded-lg shadow-md">
      <img
        src={images[currentIndex].src}
        alt={images[currentIndex].alt || `Slide ${currentIndex + 1}`}
        className="w-full h-64 object-cover"
      />

      {/* Navigation Controls */}
      <button
        onClick={handlePrev}
        aria-label="Previous image"
        className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/75"
      >
        &#10094;
      </button>
      <button
        onClick={handleNext}
        aria-label="Next image"
        className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/75"
      >
        &#10095;
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5">
        {images.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`w-2.5 h-2.5 rounded-full transition-all ${
              currentIndex === idx ? 'bg-white scale-125' : 'bg-white/50'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

```

---

### 5. Image Carousel II (Smooth Transition & Auto-Play)

> **Problem Statement:** Build an image carousel that smoothly transitions between images.

```js
import React, { useState, useEffect, useRef } from 'react';

interface CarouselIIProps {
  images: { src: string; alt?: string }[];
  autoPlayInterval?: number;
}

export const ImageCarouselII: React.FC<CarouselIIProps> = ({
  images,
  autoPlayInterval = 3000,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  useEffect(() => {
    if (!isPaused && autoPlayInterval > 0) {
      timerRef.current = setInterval(nextSlide, autoPlayInterval);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [currentIndex, isPaused, autoPlayInterval]);

  if (!images.length) return null;

  return (
    <div
      className="relative w-full max-w-xl mx-auto overflow-hidden rounded-xl shadow-lg group"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Sliding Track */}
      <div
        className="flex transition-transform duration-500 ease-out"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {images.map((image, idx) => (
          <div key={idx} className="w-full flex-shrink-0">
            <img
              src={image.src}
              alt={image.alt || `Slide ${idx + 1}`}
              className="w-full h-80 object-cover"
            />
          </div>
        ))}
      </div>

      {/* Buttons */}
      <button
        onClick={prevSlide}
        aria-label="Previous Slide"
        className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/70 text-white p-3 rounded-full transition-opacity opacity-0 group-hover:opacity-100"
      >
        &#10094;
      </button>
      <button
        onClick={nextSlide}
        aria-label="Next Slide"
        className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/70 text-white p-3 rounded-full transition-opacity opacity-0 group-hover:opacity-100"
      >
        &#10095;
      </button>

      {/* Dot Indicators */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
        {images.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`h-2 rounded-full transition-all duration-300 ${
              currentIndex === idx ? 'w-6 bg-white' : 'w-2 bg-white/50'
            }`}
            aria-label={`Jump to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

```
