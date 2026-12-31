# **Senior React Machine Coding Round: 8 Important Problems**

These are common frontend machine-coding exercises. For a senior React interview, prepare each with:

- Functional requirements and edge cases.
- Reusable React components.
- State management and hooks.
- API integration where applicable.
- Performance and accessibility.
- TypeScript implementation.

I'll explain the approach, component structure and important implementation details for each.

# **1. Pagination**

Must know

### **Requirements**

1. Display a list of records.
2. Show a fixed number of records per page.
3. Previous and Next buttons.
4. Page number buttons.
5. Disable Previous on the first page.
6. Disable Next on the last page.

### **Logic**

Suppose we have 100 records and want to display 10 per page.

\\[ TotalPages = \lceil 100/10 \rceil = 10 \\]

For page 1:

\\[ startIndex = (1-1)\times10 = 0 \\]

\\[ endIndex = 0+10 = 10 \\]

### **React implementation**

```typescript

import { useState } from "react";

const data = Array.from(
  { length: 100 },
  (_, i) => `User ${i + 1}`
);

function Pagination() {
  const [page, setPage] = useState(1);
  const pageSize = 10;

  const totalPages = Math.ceil(data.length / pageSize);

  const startIndex = (page - 1) * pageSize;

  const currentData = data.slice(
    startIndex,
    startIndex + pageSize
  );

  return (
    <div>
      {currentData.map(item => (
        <p key={item}>{item}</p>
      ))}

      <button
        disabled={page === 1}
        onClick={() => setPage(p => p - 1)}
      >
        Previous
      </button>

      <span> Page {page} of {totalPages} </span>

      <button
        disabled={page === totalPages}
        onClick={() => setPage(p => p + 1)}
      >
        Next
      </button>
    </div>
  );
}

export default Pagination;

```

**Senior-level follow-ups:**

- How would you implement server-side pagination?
- How do you preserve page number in URL query parameters?
- What happens if records are deleted from the current page?
- How would you handle 1 million records?

For large datasets, prefer server-side pagination rather than loading everything into the browser.

# **2. Sort / Filter / Search**

Must know

### **Requirements**

Build a user table supporting:

- Search by name.
- Filter by department.
- Sort by name.
- Sort by salary.
- Combine search, filter and sorting.

### **Example data**

```typescript
const users = [
  { id: 1, name: "Rahul", department: "IT", salary: 50000 },
  { id: 2, name: "Amit", department: "HR", salary: 40000 },
  { id: 3, name: "Priya", department: "IT", salary: 70000 },
  { id: 4, name: "Sneha", department: "Finance", salary: 60000 }
];
```

### **React implementation**

```typescript

import { useMemo, useState } from "react";

function UserTable() {
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");
  const [sortBy, setSortBy] = useState("name");
  const [order, setOrder] = useState("asc");

  const users = [
    { id: 1, name: "Rahul", department: "IT", salary: 50000 },
    { id: 2, name: "Amit", department: "HR", salary: 40000 },
    { id: 3, name: "Priya", department: "IT", salary: 70000 },
    { id: 4, name: "Sneha", department: "Finance", salary: 60000 }
  ];

  const result = useMemo(() => {
    return users
      .filter(user =>
        user.name.toLowerCase().includes(search.toLowerCase())
      )
      .filter(user =>
        department === "All" ||
        user.department === department
      )
      .sort((a, b) => {
        const comparison =
          a[sortBy].toString().localeCompare(
            b[sortBy].toString(),
            undefined,
            { numeric: true }
          );

        return order === "asc" ? comparison : -comparison;
      });
  }, [search, department, sortBy, order]);

  return (
    <div>
      <input
        placeholder="Search user"
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <select
        value={department}
        onChange={e => setDepartment(e.target.value)}
      >
        <option>All</option>
        <option>IT</option>
        <option>HR</option>
        <option>Finance</option>
      </select>

      <select
        value={sortBy}
        onChange={e => setSortBy(e.target.value)}
      >
        <option value="name">Name</option>
        <option value="salary">Salary</option>
      </select>

      <button
        onClick={() =>
          setOrder(prev => prev === "asc" ? "desc" : "asc")
        }
      >
        Toggle sort
      </button>

      {result.map(user => (
        <p key={user.id}>
          {user.name} - {user.department} - {user.salary}
        </p>
      ))}
    </div>
  );
}

```

**Important:** In a production implementation, avoid sorting a shared source array in place. Use a copied array or derive a sorted result without mutation. For API-based search, consider debouncing and request cancellation.

# **3. Design a Navbar**

Must know

[Meganav — Untitled UI by Jordan Hughes® on Dribbble](https://images.openai.com/static-rsc-4/IZYLI7KeKnHYpAOv44venF5LvP1LBFrMhzumRnplwBepXmO8HUwZNWqCLmpdTJpOfSD4iATf_M6MfSr-Fy4P-bT35FNb2_AvnXb6XX2vJMe7CmCZQ_ornSq9t25h7IPk8eAGqR7sDbQiUtFi_DEdrYChWIeThuTFr_HIdGuixUc?purpose=inline)

[dribbble.com](https://dribbble.com/shots/20090433-Meganav-Untitled-UI?utm_source=chatgpt.com)

### **Requirements**

1. Logo.
2. Navigation links.
3. Dropdown menu.
4. Search.
5. User profile.
6. Mobile hamburger menu.
7. Responsive design.
8. Active route highlighting.

### **Component structure**

```plaintext
Navbar
 ├── Logo
 ├── NavLinks
 │    ├── Home
 │    ├── Products
 │    └── Services
 ├── SearchBar
 ├── UserMenu
 └── MobileMenu
```

### **React implementation**

```typescript

import { useState } from "react";

const links = ["Home", "Products", "Services", "Contact"];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="logo">MyApp</div>

      <button
        className="hamburger"
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(prev => !prev)}
      >
        ☰
      </button>

      <div className={menuOpen ? "nav-links open" : "nav-links"}>
        {links.map(link => (
          <a
            key={link}
            href={`/${link.toLowerCase()}`}
            onClick={() => setMenuOpen(false)}
          >
            {link}
          </a>
        ))}
      </div>

      <button className="profile">Profile</button>
    </nav>
  );
}

```

```css
.navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 24px;
  background: #fff;
}

.nav-links {
  display: flex;
  gap: 24px;
}

.hamburger {
  display: none;
}

@media (max-width: 768px) {
  .hamburger {
    display: block;
  }

  .nav-links {
    display: none;
    flex-direction: column;
    position: absolute;
    top: 60px;
    left: 0;
    width: 100%;
    padding: 20px;
    background: white;
  }

  .nav-links.open {
    display: flex;
  }
}
```

**Senior-level follow-ups:** keyboard navigation, focus management, dropdown accessibility, active route using React Router, responsive breakpoints and sticky navigation.

# **4. Implement Infinite Scroll**

Must know

### **Requirements**

1. Initially load 20 records.
2. When the user scrolls near the bottom, load the next 20.
3. Show a loading indicator.
4. Stop when there are no more records.
5. Handle API failures.
6. Avoid duplicate API requests.

### **Recommended approach: Intersection Observer**

Instead of attaching scroll listeners and calculating scroll positions manually, use the browser's `IntersectionObserver`.

[Use Intersection Observer instead of Scroll Events](https://images.openai.com/static-rsc-4/rgA5puUI-JbIYb-vDuE0O5XyBWhbj6ZkZwRP3ULOHCCNyBAGjpWCwZTxfi8-rFXveloeYIFccWvu9POeTu0e6eBSqp-wJ-MMPjCAil_p_Z6deyIg7HKpJCh3xfWXLDb2p0WG55t21r8GqkvNWX96YmbKZzDHkvx6_cNQ-gFo2Nc?purpose=inline)

[blog.jonathanlau.io](https://blog.jonathanlau.io/posts/use-intersection-observer-instead/?utm_source=chatgpt.com)

### **React implementation**

```typescript

import { useEffect, useRef, useState } from "react";

function InfiniteScroll() {
  const [items, setItems] = useState<number[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const observerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadItems() {
      if (loading || !hasMore) return;

      setLoading(true);

      try {
        const response = await fetch(
          `/api/items?page=${page}&limit=20`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch");
        }

        const result = await response.json();

        setItems(prev => [...prev, ...result.items]);
        setHasMore(result.items.length === 20);
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error(error);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadItems();

    return () => controller.abort();
  }, [page]);

  useEffect(() => {
    const node = observerRef.current;
    if (!node || !hasMore || loading) return;

    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting) {
          setPage(prev => prev + 1);
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [loading, hasMore]);

  return (
    <div>
      {items.map(item => (
        <p key={item}>Item {item}</p>
      ))}

      {loading && <p>Loading...</p>}

      {hasMore && <div ref={observerRef} />}

      {!hasMore && <p>No more records</p>}
    </div>
  );
}

```

**Important senior-level correction:** This is a simplified example. A production implementation should use an in-flight request guard or a data-fetching library to prevent duplicate requests, track the page actually requested, retry failures without losing pagination state, and handle repeated observer notifications. Also consider virtualization when the accumulated list becomes large.

# **5. Typeahead / Autocomplete using Trie**

Good to have – senior-level problem

### **What is Typeahead?**

When a user starts typing in a search box, suggestions appear automatically.

Example:

fac

Searching

 Facebook

 Facebook Marketplace

 Face recognition

### **What is a Trie?**

A Trie is a tree-like data structure used for efficient prefix searching.

For example, words:

```plaintext
facebook
face
factory
```

Trie structure:

```plaintext
          root
           |
           f
           |
           a
           |
           c
          / \
         e   t
        /     \
       b       o
      /         \
     o           r
    /             \
   o               y
  /
 k
```

### **TypeScript Trie implementation**

```typescript

class TrieNode {
  children: Map<string, TrieNode> = new Map();
  isEndOfWord = false;
}

class Trie {
  private root = new TrieNode();

  insert(word: string): void {
    let node = this.root;

    for (const char of word.toLowerCase()) {
      if (!node.children.has(char)) {
        node.children.set(char, new TrieNode());
      }

      node = node.children.get(char)!;
    }

    node.isEndOfWord = true;
  }

  searchPrefix(prefix: string): string[] {
    let node = this.root;

    for (const char of prefix.toLowerCase()) {
      const next = node.children.get(char);

      if (!next) return [];

      node = next;
    }

    return this.collectWords(node, prefix.toLowerCase());
  }

  private collectWords(
    node: TrieNode,
    prefix: string
  ): string[] {
    const results: string[] = [];

    if (node.isEndOfWord) {
      results.push(prefix);
    }

    for (const [char, child] of node.children) {
      results.push(
        ...this.collectWords(child, prefix + char)
      );
    }

    return results;
  }
}

const trie = new Trie();

["facebook", "face", "factory", "faced"].forEach(
  word => trie.insert(word)
);

console.log(trie.searchPrefix("fac"));

```

Output:

```javascript
["facebook", "face", "faced", "factory"]
```

### **React autocomplete component**

```typescript

import { useState } from "react";

const words = [
  "facebook",
  "face",
  "factory",
  "faced",
  "google",
  "github"
];

function Autocomplete() {
  const [query, setQuery] = useState("");

  const suggestions = query.length >= 2
    ? words.filter(word =>
        word.toLowerCase().startsWith(query.toLowerCase())
      )
    : [];

  return (
    <div>
      <input
        value={query}
        placeholder="Search..."
        onChange={e => setQuery(e.target.value)}
        role="combobox"
        aria-expanded={suggestions.length > 0}
        aria-controls="suggestions"
      />

      <ul id="suggestions" role="listbox">
        {suggestions.map(word => (
          <li
            key={word}
            role="option"
            aria-selected="false"
            onClick={() => setQuery(word)}
          >
            {word}
          </li>
        ))}
      </ul>
    </div>
  );
}

```

**Trie complexity:**

| Operation           | Complexity                          |
| ------------------- | ----------------------------------- |
| Insert word         | O(L)                                |
| Search prefix       | O(P)                                |
| Collect suggestions | Depends on number of matching words |
| Space               | O(total characters stored)          |

L = word length, P = prefix length.

**Senior-level follow-ups:**

- How do you implement keyboard navigation?
- How do you debounce API calls?
- How do you rank suggestions by popularity?
- How do you handle 1 million search terms?
- How do you support fuzzy search?

Important: A Trie is useful for prefix matching, but for large datasets, consider server-side search, ranking, caching and limiting the number of returned suggestions.

# **6. Create an Analog Clock**

Good to have

### **Requirements**

1. Display hour, minute and second hands.
2. Update every second.
3. Calculate hand rotation.
4. Display clock numbers.
5. Clean up intervals.
6. Make the clock responsive.

[Modern clock face with numbers and clock hands. Blank clock dial with hours, minutes, and seconds hands](https://images.openai.com/static-rsc-4/GcBCkGFUv16n3xIFJsQZ7KdOCmNZJiMKrsXV-b3_Iszcep3NXXN1tc4glH2ycaYa5_MzG_Vl_zCg15rBjnWFurxiwsQQYtN01DYV05YGu632xyeI4ewOoUIMLgI7GifAiz7iO29fCSCOuiU9rGJxymyBI7vefziH4CEtXrXmKet4dHoKGhWZGfCEV7wSUDPh?purpose=inline)

### **Rotation formula**

**Second hand:**

\\[ SecondAngle = Second \times 6 \\]

**Minute hand:**

\\[ MinuteAngle = Minute \times 6 + Second \times 0.1 \\]

**Hour hand:**

\\[ HourAngle = (Hour \bmod 12)\times30 + Minute\times0.5 \\]

### **React implementation**

```typescript

import { useEffect, useState } from "react";

function AnalogClock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const hours = time.getHours() % 12;
  const minutes = time.getMinutes();
  const seconds = time.getSeconds();

  const hourAngle = hours * 30 + minutes * 0.5;
  const minuteAngle = minutes * 6 + seconds * 0.1;
  const secondAngle = seconds * 6;

  return (
    <div className="clock">
      {Array.from({ length: 12 }, (_, i) => {
        const angle = i * 30;

        return (
          <span
            key={i}
            className="number"
            style={{
              transform: `rotate(${angle}deg) translateY(-125px) rotate(-${angle}deg)`
            }}
          >
            {i === 0 ? 12 : i}
          </span>
        );
      })}

      <div
        className="hand hour"
        style={{ transform: `rotate(${hourAngle}deg)` }}
      />

      <div
        className="hand minute"
        style={{ transform: `rotate(${minuteAngle}deg)` }}
      />

      <div
        className="hand second"
        style={{ transform: `rotate(${secondAngle}deg)` }}
      />

      <div className="center" />
    </div>
  );
}

export default AnalogClock;

```

### **CSS**

```css
.clock {
  width: 300px;
  height: 300px;
  border: 5px solid #333;
  border-radius: 50%;
  position: relative;
  margin: 30px auto;
}

.number {
  position: absolute;
  left: 50%;
  top: 50%;
  transform-origin: center;
  font-size: 18px;
}

.hand {
  position: absolute;
  bottom: 50%;
  left: 50%;
  transform-origin: bottom center;
  border-radius: 5px;
}

.hour {
  width: 6px;
  height: 65px;
  background: black;
}

.minute {
  width: 4px;
  height: 95px;
  background: black;
}

.second {
  width: 2px;
  height: 110px;
  background: red;
}

.center {
  width: 12px;
  height: 12px;
  background: black;
  border-radius: 50%;
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
}
```

**Interview follow-ups:**

- Why use `useEffect`?
- Why clear the interval?
- Why use `transform: rotate()` instead of changing positions?
- How would you support different time zones?
- How would you animate the second hand smoothly?

Senior tip: For smooth movement, update more frequently using `requestAnimationFrame` and derive the rotation from the current timestamp. Don't rely on interval timing as an exact clock.

# **7. Implement a Poll Widget**

Good to have

### **Requirements**

1. Display a question.
2. Show multiple options.
3. Allow users to select an option.
4. Submit the vote.
5. Display vote percentages.
6. Prevent duplicate voting.
7. Show results.

### **Example UI**

**Which frontend framework do you prefer?**

React

Angular

Vue

Svelte

Submit vote

### **React implementation**

```typescript

import { useState } from "react";

const initialOptions = [
  { id: 1, label: "React", votes: 45 },
  { id: 2, label: "Angular", votes: 25 },
  { id: 3, label: "Vue", votes: 20 },
  { id: 4, label: "Svelte", votes: 10 }
];

function PollWidget() {
  const [options, setOptions] = useState(initialOptions);
  const [selected, setSelected] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const totalVotes = options.reduce(
    (sum, option) => sum + option.votes,
    0
  );

  function submitVote() {
    if (selected === null || submitted) return;

    setOptions(prev =>
      prev.map(option =>
        option.id === selected
          ? { ...option, votes: option.votes + 1 }
          : option
      )
    );

    setSubmitted(true);
  }

  return (
    <div>
      <h3>Which framework do you prefer?</h3>

      {options.map(option => (
        <label key={option.id}>
          <input
            type="radio"
            name="poll"
            disabled={submitted}
            checked={selected === option.id}
            onChange={() => setSelected(option.id)}
          />
          {option.label}
        </label>
      ))}

      <button onClick={submitVote} disabled={selected === null || submitted}>
        Submit
      </button>

      {submitted && options.map(option => {
        const percentage = Math.round(
          option.votes / (totalVotes + 1) * 100
        );

        return (
          <p key={option.id}>
            {option.label}: {percentage}%
          </p>
        );
      })}
    </div>
  );
}

```

**Senior-level follow-ups:**

- How do you prevent multiple votes?
- How do you handle simultaneous voting?
- How do you update results in real time?
- How do you persist poll results?
- How do you handle anonymous voting?

Important: In production, the backend must enforce one vote per eligible user or voting identity. React state alone cannot prevent duplicate voting or protect vote counts from manipulation.

# **8. Implement Folder / File Structure**

Trending – Must Do

This is one of the most important React machine-coding questions because it tests recursion, component reusability, state management and tree traversal.

### **Requirements**

1. Display folders and files.
2. A folder can contain files or subfolders.
3. Expand and collapse folders.
4. Support multiple nesting levels.
5. Display different icons for folders and files.
6. Clicking a folder toggles its visibility.
7. Support empty folders.

### **Expected UI**

**src**

Folder

 components

 Header.tsx

 Footer.tsx

 hooks

 useAuth.ts

 App.tsx

 index.ts

### **Step 1: Define the data structure**

Use a recursive interface.

```typescript
interface FileNode {
  id: string;
  name: string;
  type: "folder" | "file";
  children?: FileNode[];
}
```

Example data:

```typescript
const fileData: FileNode[] = [
  {
    id: "1",
    name: "src",
    type: "folder",
    children: [
      {
        id: "2",
        name: "components",
        type: "folder",
        children: [
          {
            id: "3",
            name: "Header.tsx",
            type: "file"
          },
          {
            id: "4",
            name: "Footer.tsx",
            type: "file"
          }
        ]
      },
      {
        id: "5",
        name: "hooks",
        type: "folder",
        children: [
          {
            id: "6",
            name: "useAuth.ts",
            type: "file"
          }
        ]
      },
      {
        id: "7",
        name: "App.tsx",
        type: "file"
      }
    ]
  }
];
```

### **Step 2: Create a recursive component**

The main concept is that a folder can render another instance of the same component.

```typescript

import { useState } from "react";

interface FileNode {
  id: string;
  name: string;
  type: "folder" | "file";
  children?: FileNode[];
}

interface FileTreeProps {
  nodes: FileNode[];
}

function FileTree({ nodes }: FileTreeProps) {
  return (
    <ul>
      {nodes.map(node => (
        <TreeNode key={node.id} node={node} />
      ))}
    </ul>
  );
}

function TreeNode({ node }: { node: FileNode }) {
  const [expanded, setExpanded] = useState(false);

  const isFolder = node.type === "folder";

  return (
    <li>
      <div
        onClick={() => {
          if (isFolder) {
            setExpanded(prev => !prev);
          }
        }}
        style={{ cursor: isFolder ? "pointer" : "default" }}
      >
        {isFolder
          ? expanded ? "📂" : "📁"
          : "📄"
        }

        {" "}{node.name}
      </div>

      {isFolder &&
        expanded &&
        node.children &&
        node.children.length > 0 && (
          <FileTree nodes={node.children} />
        )
      }
    </li>
  );
}

export default FileTree;

```

### **Step 3: Use the component**

```typescript
function App() {
  return (
    <div>
      <h2>File Explorer</h2>
      <FileTree nodes={fileData} />
    </div>
  );
}
```

### **How recursion works**

Consider this structure:

```plaintext
src
 ├── components
 │    ├── Header.tsx
 │    └── Footer.tsx
 └── hooks
      └── useAuth.ts
```

Execution flow:

1. `FileTree` receives the root `src`.
2. `TreeNode` renders `src`.
3. User expands `src`.
4. Another `FileTree` renders its children.
5. `components` and `hooks` are rendered as `TreeNode` components.
6. Expanding `components` renders its children.
7. The process continues for any nesting depth.

**Why recursion?**

We don't know how many folder levels exist. Recursion allows the same component to handle any depth without hardcoding nested levels.

### **Senior-level follow-ups**

| Question                              | Expected approach                    |
| ------------------------------------- | ------------------------------------ |
| How do you expand all folders?        | Maintain expanded IDs in a Set       |
| How do you collapse all folders?      | Clear the expanded ID Set            |
| How do you add a new file?            | Immutable recursive tree update      |
| How do you delete a folder?           | Recursive filtering by ID            |
| How do you rename a file?             | Recursive immutable update           |
| How do you search files?              | Recursive tree traversal             |
| How do you handle 50,000 files?       | Lazy loading and virtualization      |
| How do you avoid unnecessary renders? | Memoized tree nodes and stable props |

## **9. Nested Comments – Same recursion concept**

Important variation

The interviewer may ask the same folder structure question in a different form: build a nested comment system like Reddit or YouTube.

**Rahul**\
This is the main comment.

Reply · Like

**Amit**\
Yes, I agree with this.

Reply · Like

**Priya**\
That's a good point.

Reply · Like

**Sneha**\
Another comment.

Reply · Like

### **Comment data structure**

```typescript
interface Comment {
  id: string;
  author: string;
  message: string;
  replies: Comment[];
}
```

### **Recursive rendering**

```typescript
function CommentList({
  comments
}: {
  comments: Comment[];
}) {
  return (
    <div>
      {comments.map(comment => (
        <div key={comment.id}>
          <strong>{comment.author}</strong>
          <p>{comment.message}</p>

          {comment.replies.length > 0 && (
            <div style={{ marginLeft: 24 }}>
              <CommentList comments={comment.replies} />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
```

The same recursive rendering principle works for:

- Folder/file explorer.
- Nested comments.
- Organization hierarchy.
- Category/subcategory trees.
- Menu with nested dropdowns.
- Product category navigation.
- Tree-view components.

# **10. Final interview preparation checklist**

| Problem                 | Most important concept              | Priority  |
| ----------------------- | ----------------------------------- | --------- |
| Pagination              | Array slicing, API pagination       | High      |
| Sort / Filter / Search  | Array methods, derived state        | High      |
| Navbar                  | Responsive design, accessibility    | High      |
| Infinite scroll         | Intersection Observer, API handling | High      |
| Typeahead / Trie        | Data structures, prefix search      | Medium    |
| Analog clock            | Date, calculations, useEffect       | Medium    |
| Poll widget             | State management, voting            | Medium    |
| Folder / File structure | Recursion, tree traversal           | Very high |
| Nested comments         | Recursion, nested state updates     | Very high |

## **My recommended preparation order**

1. Folder/File Explorer + Nested Comments.
2. Pagination + Search + Sort + Filter.
3. Infinite Scroll.
4. Navbar.
5. Typeahead with Trie.
6. Poll Widget.
7. Analog Clock.

**One important senior-level expectation:** Don't stop after making the UI work. Be prepared to explain how you would make it reusable, accessible, responsive, testable and performant.

For each exercise, practise implementing the solution independently in TypeScript within 30–45 minutes.

Exactly. This is a **promise-based concurrency limiter**. Instead of creating fixed workers with `async/await`, we can use `.then()` and `.finally()` to start the next request whenever an existing request settles.

## **JavaScript solution using Promises**

```javascript

function promisePool(tasks, limit) {
  return new Promise((resolve) => {
    const results = [];
    let nextIndex = 0;
    let completed = 0;

    function runNext() {
      // All tasks completed
      if (completed === tasks.length) {
        resolve(results);
        return;
      }

      // No more tasks to start
      if (nextIndex >= tasks.length) {
        return;
      }

      const currentIndex = nextIndex++;

      tasks[currentIndex]()
        .then((result) => {
          results[currentIndex] = result;
        })
        .catch((error) => {
          results[currentIndex] = { error: error.message };
        })
        .finally(() => {
          completed++;

          // Start the next request as soon as one settles
          runNext();
        });
    }

    // Start only `limit` requests initially
    const initialCount = Math.min(limit, tasks.length);

    for (let i = 0; i < initialCount; i++) {
      runNext();
    }
  });
}

```

## **Example**

```javascript

const tasks = Array.from({ length: 1000 }, (_, i) => {
  return () => fetch(`/api/users/${i + 1}`)
    .then(response => {
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      return response.json();
    });
});

promisePool(tasks, 10).then(results => {
  console.log("All requests completed", results);
});

```

## **Execution flow**

Suppose 10 requests are active:

1. Request 1 completes.
2. Its `.finally()` executes.
3. Request 11 starts immediately.
4. Request 5 completes.
5. Request 12 starts immediately.

Maximum 10 concurrent requests

**Important interview point:** Use `.finally()` rather than only `.then()` to schedule the next request. Otherwise, a rejected promise could prevent the queue from progressing.

Also, this implementation preserves the original task order in `results`, even if requests finish in a different order.

**Time complexity:** O(n) scheduling operations.\
**Space complexity:** O(n) for results and O(10) active requests.
