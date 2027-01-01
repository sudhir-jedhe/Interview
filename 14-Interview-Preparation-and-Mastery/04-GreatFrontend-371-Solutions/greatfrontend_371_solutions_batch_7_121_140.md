# GreatFrontEnd 371 Solutions — Batch 7 (Questions 121–140)

This file covers questions **121 to 140** with their title, question description, input/output examples, and JavaScript / React implementations.

---

## 121. Find Words in Grid

**Meta:** Free · Algo coding · Hard

### Question Description

Given an `m x n` grid of characters `board` and a list of strings `words`, return all words from the list that can be formed by sequentially adjacent (horizontally or vertically) cells without reusing a cell in the same word.

### Input / Output

- **Input:** `board = [['o','a','a','n'],['e','t','a','e'],['i','h','k','r'],['i','f','l','v']]`, `words = ['oath','pea','eat','rain']`
- **Output:** `['oath', 'eat']`

### Solution (JS)

```javascript
export function findWords(board, words) {
  const root = { children: {}, word: null };
  for (const word of words) {
    let node = root;
    for (const ch of word) {
      if (!node.children[ch]) node.children[ch] = { children: {}, word: null };
      node = node.children[ch];
    }
    node.word = word;
  }

  const rows = board.length;
  const cols = board[0].length;
  const result = [];

  function dfs(r, c, parent) {
    const ch = board[r][c];
    const node = parent.children[ch];
    if (!node) return;

    if (node.word !== null) {
      result.push(node.word);
      node.word = null;
    }

    board[r][c] = "#";
    for (const [dr, dc] of [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ]) {
      const nr = r + dr;
      const nc = c + dc;
      if (
        nr >= 0 &&
        nr < rows &&
        nc >= 0 &&
        nc < cols &&
        board[nr][nc] !== "#"
      ) {
        dfs(nr, nc, node);
      }
    }
    board[r][c] = ch;

    if (Object.keys(node.children).length === 0) {
      delete parent.children[ch];
    }
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (root.children[board[r][c]]) dfs(r, c, root);
    }
  }
  return result;
}
```

---

## 122. Number Stream Median

**Meta:** Free · Algo coding · Hard

### Question Description

Implement a `MedianFinder` data structure that supports adding integers from a data stream (`addNum`) and returning the median of all elements so far (`findMedian`) in $O(1)$ time.

### Input / Output

- **Input:** `mf.addNum(1); mf.addNum(2); mf.findMedian(); mf.addNum(3); mf.findMedian();`
- **Output:** `1.5`, then `2`

### Solution (JS)

```javascript
class Heap {
  constructor(compare) {
    this.data = [];
    this.compare = compare;
  }
  size() {
    return this.data.length;
  }
  peek() {
    return this.data[0];
  }
  push(val) {
    this.data.push(val);
    let i = this.data.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (this.compare(this.data[i], this.data[p]) < 0) {
        [this.data[i], this.data[p]] = [this.data[p], this.data[i]];
        i = p;
      } else break;
    }
  }
  pop() {
    const top = this.data[0];
    const last = this.data.pop();
    if (this.data.length > 0) {
      this.data[0] = last;
      let i = 0;
      const n = this.data.length;
      while (true) {
        let best = i;
        const l = 2 * i + 1;
        const r = 2 * i + 2;
        if (l < n && this.compare(this.data[l], this.data[best]) < 0) best = l;
        if (r < n && this.compare(this.data[r], this.data[best]) < 0) best = r;
        if (best !== i) {
          [this.data[i], this.data[best]] = [this.data[best], this.data[i]];
          i = best;
        } else break;
      }
    }
    return top;
  }
}

export class MedianFinder {
  constructor() {
    this.low = new Heap((a, b) => b - a); // Max-heap
    this.high = new Heap((a, b) => a - b); // Min-heap
  }
  addNum(num) {
    this.low.push(num);
    this.high.push(this.low.pop());
    if (this.low.size() < this.high.size()) {
      this.low.push(this.high.pop());
    }
  }
  findMedian() {
    if (this.low.size() > this.high.size()) return this.low.peek();
    return (this.low.peek() + this.high.peek()) / 2;
  }
}
```

---

## 123. Trie (Prefix Tree)

**Meta:** Free · Algo coding · Medium

### Question Description

Implement a Trie (prefix tree) data structure with `insert(word)`, `search(word)`, and `startsWith(prefix)` methods.

### Input / Output

- **Input:** `trie.insert('apple'); trie.search('apple'); trie.search('app'); trie.startsWith('app');`
- **Output:** `true`, `false`, `true`

### Solution (JS)

```javascript
export class Trie {
  constructor() {
    this.root = { children: new Map(), isEnd: false };
  }
  insert(word) {
    let node = this.root;
    for (const ch of word) {
      if (!node.children.has(ch)) {
        node.children.set(ch, { children: new Map(), isEnd: false });
      }
      node = node.children.get(ch);
    }
    node.isEnd = true;
  }
  search(word) {
    const node = this._traverse(word);
    return node !== null && node.isEnd;
  }
  startsWith(prefix) {
    return this._traverse(prefix) !== null;
  }
  _traverse(str) {
    let node = this.root;
    for (const ch of str) {
      if (!node.children.has(ch)) return null;
      node = node.children.get(ch);
    }
    return node;
  }
}
```

---

## 124. Word Finder

**Meta:** Free · Algo coding · Medium

### Question Description

Implement a `WordDictionary` data structure supporting `addWord(word)` and `search(word)` where `'.'` matches any single letter.

### Input / Output

- **Input:** `wd.addWord('bad'); wd.search('.ad'); wd.search('b..');`
- **Output:** `true`, `true`

### Solution (JS)

```javascript
export class WordDictionary {
  constructor() {
    this.root = { children: {}, isEnd: false };
  }
  addWord(word) {
    let node = this.root;
    for (const ch of word) {
      if (!node.children[ch])
        node.children[ch] = { children: {}, isEnd: false };
      node = node.children[ch];
    }
    node.isEnd = true;
  }
  search(word) {
    const dfs = (index, node) => {
      if (index === word.length) return node.isEnd;
      const ch = word[index];
      if (ch === ".") {
        return Object.values(node.children).some((child) =>
          dfs(index + 1, child),
        );
      }
      return node.children[ch] ? dfs(index + 1, node.children[ch]) : false;
    };
    return dfs(0, this.root);
  }
}
```

---

## 125. Binary Tree Rebuilding from Preorder and Inorder Traversals

**Meta:** Free · Algo coding · Medium

### Question Description

Given `preorder` and `inorder` traversal arrays of a binary tree (with unique values), construct and return the binary tree.

### Input / Output

- **Input:** `preorder = [3, 9, 20, 15, 7]`, `inorder = [9, 3, 15, 20, 7]`
- **Output:** Root `TreeNode(3)` with left `9` and right `20(15, 7)`

### Solution (JS)

```javascript
class TreeNode {
  constructor(val = 0, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

export function buildTree(preorder, inorder) {
  const inorderMap = new Map();
  inorder.forEach((val, idx) => inorderMap.set(val, idx));
  let preIdx = 0;

  function build(left, right) {
    if (left > right) return null;
    const rootVal = preorder[preIdx++];
    const root = new TreeNode(rootVal);
    const mid = inorderMap.get(rootVal);
    root.left = build(left, mid - 1);
    root.right = build(mid + 1, right);
    return root;
  }

  return build(0, inorder.length - 1);
}
```

---

## 126. Binary Tree Serialization and Deserialization

**Meta:** Free · Algo coding · Hard

### Question Description

Design functions `serialize(root)` to encode a binary tree to a string and `deserialize(data)` to reconstruct the exact tree.

### Input / Output

- **Input:** `TreeNode(1, TreeNode(2), TreeNode(3))`
- **Output:** Serialized string `'1,2,N,N,3,N,N'` and reconstructed `TreeNode`

### Solution (JS)

```javascript
export function serialize(root) {
  const res = [];
  function dfs(node) {
    if (!node) {
      res.push("N");
      return;
    }
    res.push(String(node.val));
    dfs(node.left);
    dfs(node.right);
  }
  dfs(root);
  return res.join(",");
}

export function deserialize(data) {
  const values = data.split(",");
  let idx = 0;
  function dfs() {
    if (values[idx] === "N") {
      idx++;
      return null;
    }
    const node = new TreeNode(Number(values[idx++]));
    node.left = dfs();
    node.right = dfs();
    return node;
  }
  return dfs();
}
```

---

## 127. Most Common Elements

**Meta:** Free · Algo coding · Medium

### Question Description

Given an integer array `nums` and integer `k`, return the `k` most frequent elements in $O(n)$ time.

### Input / Output

- **Input:** `topKFrequent([1, 1, 1, 2, 2, 3], 2)`
- **Output:** `[1, 2]`

### Solution (JS)

```javascript
export function topKFrequent(nums, k) {
  const count = new Map();
  for (const n of nums) count.set(n, (count.get(n) || 0) + 1);

  const buckets = Array.from({ length: nums.length + 1 }, () => []);
  for (const [num, freq] of count.entries()) buckets[freq].push(num);

  const result = [];
  for (let i = buckets.length - 1; i >= 0 && result.length < k; i--) {
    for (const num of buckets[i]) {
      result.push(num);
      if (result.length === k) break;
    }
  }
  return result;
}
```

---

## 128. Binary Search Tree Kth Smallest Element

**Meta:** Free · Algo coding · Medium

### Question Description

Given the root of a binary search tree and an integer `k` (1-indexed), return the `k`-th smallest value in the tree.

### Input / Output

- **Input:** `bst = [5,3,6,2,4,null,null,1]`, `k = 3`
- **Output:** `3`

### Solution (JS)

```javascript
export function kthSmallest(root, k) {
  const stack = [];
  let curr = root;

  while (curr !== null || stack.length > 0) {
    while (curr !== null) {
      stack.push(curr);
      curr = curr.left;
    }
    curr = stack.pop();
    if (--k === 0) return curr.val;
    curr = curr.right;
  }
  return -1;
}
```

---

## 129. Binary Search Tree Lowest Common Ancestor

**Meta:** Free · Algo coding · Medium

### Question Description

Given a binary search tree and two nodes `p` and `q`, find their lowest common ancestor (LCA).

### Input / Output

- **Input:** `root = [6,2,8,0,4,7,9]`, `p = 2`, `q = 8`
- **Output:** `TreeNode(6)`

### Solution (JS)

```javascript
export function lowestCommonAncestor(root, p, q) {
  let curr = root;
  while (curr) {
    if (p.val > curr.val && q.val > curr.val) curr = curr.right;
    else if (p.val < curr.val && q.val < curr.val) curr = curr.left;
    else return curr;
  }
  return null;
}
```

---

## 130. Validate Binary Search Tree

**Meta:** Free · Algo coding · Medium

### Question Description

Determine if a binary tree is a valid binary search tree (BST).

### Input / Output

- **Input:** `root = [2, 1, 3]` → `true` | `root = [5, 1, 4, null, null, 3, 6]` → `false`
- **Output:** `boolean`

### Solution (JS)

```javascript
export function isValidBST(root, min = -Infinity, max = Infinity) {
  if (!root) return true;
  if (root.val <= min || root.val >= max) return false;
  return (
    isValidBST(root.left, min, root.val) &&
    isValidBST(root.right, root.val, max)
  );
}
```

---

## 131. Binary Tree Maximum Total Path

**Meta:** Free · Algo coding · Hard

### Question Description

Given a binary tree, find the maximum path sum between any two nodes (a path may start and end at any node).

### Input / Output

- **Input:** `root = [-10, 9, 20, null, null, 15, 7]`
- **Output:** `42` (`15 -> 20 -> 7`)

### Solution (JS)

```javascript
export function maxPathSum(root) {
  let maxSum = -Infinity;

  function dfs(node) {
    if (!node) return 0;
    const left = Math.max(dfs(node.left), 0);
    const right = Math.max(dfs(node.right), 0);
    maxSum = Math.max(maxSum, node.val + left + right);
    return node.val + Math.max(left, right);
  }

  dfs(root);
  return maxSum;
}
```

---

## 132. Binary Tree Subtree

**Meta:** Free · Algo coding · Easy

### Question Description

Given the roots of two binary trees `root` and `subRoot`, return `true` if there is a subtree of `root` with the same structure and node values as `subRoot`.

### Input / Output

- **Input:** `root = [3, 4, 5, 1, 2]`, `subRoot = [4, 1, 2]`
- **Output:** `true`

### Solution (JS)

```javascript
function isSameTree(a, b) {
  if (!a && !b) return true;
  if (!a || !b || a.val !== b.val) return false;
  return isSameTree(a.left, b.left) && isSameTree(a.right, b.right);
}

export function isSubtree(root, subRoot) {
  if (!subRoot) return true;
  if (!root) return false;
  if (isSameTree(root, subRoot)) return true;
  return isSubtree(root.left, subRoot) || isSubtree(root.right, subRoot);
}
```

---

## 133. getElementsByStyle

**Meta:** Premium · JS functions · Medium

### Question Description

Implement a function that traverses descendants of `rootElement` and returns all DOM elements whose computed style matches `property: value`.

### Input / Output

- **Input:** `getElementsByStyle(document.body, 'font-size', '12px')`
- **Output:** `Element[]`

### Solution (JS)

```javascript
export function getElementsByStyle(rootElement, property, value) {
  const result = [];

  function traverse(element) {
    for (const child of element.children) {
      const computed = window.getComputedStyle(child);
      if (computed.getPropertyValue(property) === value) {
        result.push(child);
      }
      traverse(child);
    }
  }

  traverse(rootElement);
  return result;
}
```

---

## 134. Image Carousel

**Meta:** Free · UI coding · Medium

### Question Description

Build an image carousel component that displays one image at a time with Previous/Next buttons and pagination dots.

### Input / Output

- **Input:** `images: Array<{ src: string, alt: string }>`
- **Output:** Interactive React carousel component.

### Solution (React)

```js
import { useState } from "react";

export function ImageCarousel({ images }) {
  const [currIndex, setCurrIndex] = useState(0);
  const currImage = images[currIndex];

  const prev = () =>
    setCurrIndex((i) => (i - 1 + images.length) % images.length);
  const next = () => setCurrIndex((i) => (i + 1) % images.length);

  return (
    <div style={{ position: "relative", maxWidth: 600 }}>
      <img
        src={currImage.src}
        alt={currImage.alt}
        style={{ width: "100%", display: "block" }}
      />
      <button aria-label="Previous image" onClick={prev}>
        ‹
      </button>
      <button aria-label="Next image" onClick={next}>
        ›
      </button>
      <div>
        {images.map((img, i) => (
          <button
            key={img.src}
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === currIndex}
            onClick={() => setCurrIndex(i)}
            style={{ fontWeight: i === currIndex ? "bold" : "normal" }}
          >
            •
          </button>
        ))}
      </div>
    </div>
  );
}
```

---

## 135. Image Carousel II

**Meta:** Premium · UI coding · Medium

### Question Description

Build an image carousel that smoothly transitions between images using CSS `transform: translateX(...)`.

### Input / Output

- **Input:** `images: Array<{ src: string, alt: string }>`
- **Output:** Smoothly sliding React carousel.

### Solution (React)

```js
import { useState } from "react";

export function ImageCarouselII({ images }) {
  const [currIndex, setCurrIndex] = useState(0);

  return (
    <div style={{ overflow: "hidden", width: 600, position: "relative" }}>
      <div
        style={{
          display: "flex",
          transform: `translateX(-${currIndex * 100}%)`,
          transition: "transform 400ms ease-in-out",
        }}
      >
        {images.map((img) => (
          <img
            key={img.src}
            src={img.src}
            alt={img.alt}
            style={{ width: "100%", flexShrink: 0 }}
          />
        ))}
      </div>
      <button
        onClick={() =>
          setCurrIndex((i) => (i - 1 + images.length) % images.length)
        }
      >
        Prev
      </button>
      <button onClick={() => setCurrIndex((i) => (i + 1) % images.length)}>
        Next
      </button>
    </div>
  );
}
```

---

## 136. Image Carousel III

**Meta:** Premium · UI coding · Hard

### Question Description

Build a smoothly transitioning image carousel with a minimal DOM footprint (only rendering the active and incoming slides during transition).

### Input / Output

- **Input:** `images: Array<{ src: string, alt: string }>`
- **Output:** React carousel rendering at most 2 `<img>` nodes at a time.

### Solution (React)

```js
import { useState } from "react";

export function ImageCarouselIII({ images }) {
  const [index, setIndex] = useState(0);
  const [nextIndex, setNextIndex] = useState(null);

  function goTo(target) {
    if (nextIndex !== null || target === index) return;
    setNextIndex(target);
    setTimeout(() => {
      setIndex(target);
      setNextIndex(null);
    }, 350);
  }

  return (
    <div
      style={{
        position: "relative",
        width: 600,
        height: 400,
        overflow: "hidden",
      }}
    >
      <img
        src={images[index].src}
        alt={images[index].alt}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
      {nextIndex !== null && (
        <img
          src={images[nextIndex].src}
          alt={images[nextIndex].alt}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transition: "opacity 350ms",
          }}
        />
      )}
      <button onClick={() => goTo((index - 1 + images.length) % images.length)}>
        Prev
      </button>
      <button onClick={() => goTo((index + 1) % images.length)}>Next</button>
    </div>
  );
}
```

---

## 137. File Explorer

**Meta:** Premium · UI coding · Medium

### Question Description

Build a hierarchical file explorer component that recursively renders files and expandable/collapsible directories.

### Input / Output

- **Input:** `data: Array<{ id, name, children?: Array<...> }>`
- **Output:** Interactive React tree view.

### Solution (React)

```js
import { useState } from "react";

function FileNode({ node }) {
  const [expanded, setExpanded] = useState(false);
  const isDir = Array.isArray(node.children);

  return (
    <li style={{ listStyle: "none", paddingLeft: 16 }}>
      {isDir ? (
        <button onClick={() => setExpanded((e) => !e)}>
          {expanded ? "▼" : "▶"} {node.name}
        </button>
      ) : (
        <span>{node.name}</span>
      )}
      {isDir && expanded && (
        <ul>
          {node.children.map((child) => (
            <FileNode key={child.id} node={child} />
          ))}
        </ul>
      )}
    </li>
  );
}

export function FileExplorer({ data }) {
  return (
    <ul>
      {data.map((node) => (
        <FileNode key={node.id} node={node} />
      ))}
    </ul>
  );
}
```

---

## 138. Nested Checkboxes

**Meta:** Premium · UI coding · Hard

### Question Description

Build a nested checkboxes component where checking/unchecking a parent toggles all descendants, and parent checkboxes automatically show an `indeterminate` state when only some children are checked.

### Input / Output

- **Input:** `items: Array<{ id, name, checked, children?: Array<...> }>`
- **Output:** Interactive React nested checkbox tree.

### Solution (React)

```js
import { useEffect, useRef, useState } from "react";

function Checkbox({ checked, indeterminate, label, onChange }) {
  const ref = useRef(null);
  useEffect(() => {
    if (ref.current) ref.current.indeterminate = indeterminate;
  }, [indeterminate]);

  return (
    <label>
      <input ref={ref} type="checkbox" checked={checked} onChange={onChange} />
      {label}
    </label>
  );
}

function updateSubtree(node, checked) {
  return {
    ...node,
    checked,
    children: node.children?.map((c) => updateSubtree(c, checked)),
  };
}

function getState(node) {
  if (!node.children || node.children.length === 0) {
    return { checked: Boolean(node.checked), indeterminate: false };
  }
  const childStates = node.children.map(getState);
  const allChecked = childStates.every((s) => s.checked);
  const someChecked = childStates.some((s) => s.checked || s.indeterminate);
  return { checked: allChecked, indeterminate: !allChecked && someChecked };
}

export function NestedCheckboxes({ defaultItems }) {
  const [items, setItems] = useState(defaultItems);

  function toggleNode(list, targetId, nextChecked) {
    return list.map((node) => {
      if (node.id === targetId) return updateSubtree(node, nextChecked);
      if (node.children) {
        return {
          ...node,
          children: toggleNode(node.children, targetId, nextChecked),
        };
      }
      return node;
    });
  }

  function renderList(list) {
    return (
      <ul>
        {list.map((node) => {
          const { checked, indeterminate } = getState(node);
          return (
            <li key={node.id} style={{ listStyle: "none" }}>
              <Checkbox
                label={node.name}
                checked={checked}
                indeterminate={indeterminate}
                onChange={(e) =>
                  setItems((prev) =>
                    toggleNode(prev, node.id, e.target.checked),
                  )
                }
              />
              {node.children && renderList(node.children)}
            </li>
          );
        })}
      </ul>
    );
  }

  return <div>{renderList(items)}</div>;
}
```

---

## 139. Modal Dialog

**Meta:** Premium · UI coding · Medium

### Question Description

Build a reusable modal dialog component that renders in a portal when `open` is `true` and can be closed via a Close button.

### Input / Output

- **Input:** `{ open, title, onClose, children }`
- **Output:** Portal-rendered React modal dialog.

### Solution (React)

```js
import { createPortal } from "react-dom";

export function ModalDialog({ open, title, onClose, children }) {
  if (!open) return null;

  return createPortal(
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.5)",
        display: "grid",
        placeItems: "center",
      }}
    >
      <div
        style={{
          background: "#fff",
          padding: 24,
          borderRadius: 8,
          minWidth: 320,
        }}
      >
        <h2>{title}</h2>
        <div>{children}</div>
        <button onClick={onClose}>Close</button>
      </div>
    </div>,
    document.body,
  );
}
```

---

## 140. Modal Dialog II

**Meta:** Premium · UI coding · Medium

### Question Description

Enhance `ModalDialog` with proper ARIA roles and attributes (`role="dialog"`, `aria-modal="true"`, `aria-labelledby`, `aria-describedby`).

### Input / Output

- **Input:** `{ open, title, onClose, children }`
- **Output:** Semi-accessible React modal dialog.

### Solution (React)

```js
import { useId } from "react";
import { createPortal } from "react-dom";

export function ModalDialogII({ open, title, onClose, children }) {
  const titleId = useId();
  const bodyId = useId();

  if (!open) return null;

  return createPortal(
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.5)",
        display: "grid",
        placeItems: "center",
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={bodyId}
        style={{
          background: "#fff",
          padding: 24,
          borderRadius: 8,
          minWidth: 320,
        }}
      >
        <h2 id={titleId}>{title}</h2>
        <div id={bodyId}>{children}</div>
        <button onClick={onClose}>Close</button>
      </div>
    </div>,
    document.body,
  );
}
```
