***create-browser-history.md***

```js
// BrowserHistory class definition
class BrowserHistory {
  constructor(url) {
    this.history = [];
    this.pointer = -1;
    if (url !== undefined) {
      this.history.push(url);
      this.pointer++;
    }
  }

  visit(url) {
    this.history = this.history.slice(0, this.pointer + 1);
    this.history.push(url);
    this.pointer++;
  }

  back() {
    this.pointer = Math.max(0, --this.pointer);
    return this.history[this.pointer];
  }

  forward() {
    this.pointer = Math.min(this.history.length - 1, ++this.pointer);
    return this.history[this.pointer];
  }
}

// Driver code to test the BrowserHistory class
const browserHistory = new BrowserHistory("https://algodaily.com");

// Visiting new URLs
browserHistory.visit("https://google.com");
browserHistory.visit("https://facebook.com");

// Navigating back and forth
console.log(browserHistory.back()); // Should print "https://google.com"
console.log(browserHistory.back()); // Should print "https://algodaily.com"
console.log(browserHistory.forward()); // Should print "https://google.com"

// Visiting a new URL from a past page
browserHistory.visit("https://twitter.com");

console.log(browserHistory.back()); // Should print "https://google.com"
console.log(browserHistory.forward()); // Should print "https://twitter.com"
```

```js
function BrowserHistory() {
  // track history
  this.history = [];
  this.index = -1;

  // add new url at next index
  this.visit = function (url) {
    this.history[++this.index] = url;
    this.history.length = this.index + 1;
  };

  // return the url of the current index
  this.current = function () {
    return this.history[this.index];
  };

  // go to previous entry
  this.backward = function () {
    this.index = Math.max(0, --this.index);
  };

  // go to next entry
  this.forward = function () {
    this.index = Math.min(this.history.length - 1, ++this.index);
  };
}
Input:
const bh = new BrowserHistory();

bh.visit('A');
console.log(bh.current());

bh.visit('B');
console.log(bh.current());

bh.visit('C');
console.log(bh.current());

bh.backward();
console.log(bh.current());

bh.visit('D');
console.log(bh.current());

bh.backward();
console.log(bh.current());

bh.forward();
console.log(bh.current());

Output:
"A"

"B"

"C"

"B"

"D"

"B"

"D"

```

**********************

# **Browser History – Two JavaScript Implementations Explained**

Both implementations solve the same problem using an **array and a pointer (index)**.

The first uses a JavaScript class. The second uses a constructor function with methods attached to `this`.

Let's understand both implementations, dry-run the output, identify improvements, and cover senior interview questions.

## **1. Understand the problem**

Browser history should support three operations:

1. `visit(url)` – Visit a new URL.
2. `back()` – Navigate to the previous URL.
3. `forward()` – Navigate to the next URL.

The most important rule:

**When a user goes backward and visits a new URL, all forward history must be deleted.**

Example:

```plaintext
A → B → C → D
```

User clicks Back twice:

```plaintext
A → B → C → D
       ↑
```

Current page is B.

Now the user visits E:

```plaintext
A → B → E
```

C and D are removed.

## **2. First implementation – Class-based approach**

```javascript
class BrowserHistory {
  constructor(url) {
    this.history = [];
    this.pointer = -1;

    if (url !== undefined) {
      this.history.push(url);
      this.pointer++;
    }
  }

  visit(url) {
    this.history = this.history.slice(0, this.pointer + 1);
    this.history.push(url);
    this.pointer++;
  }

  back() {
    this.pointer = Math.max(0, --this.pointer);
    return this.history[this.pointer];
  }

  forward() {
    this.pointer = Math.min(
      this.history.length - 1,
      ++this.pointer
    );

    return this.history[this.pointer];
  }
}
```

### **Explanation**

**A. Constructor**

```javascript
constructor(url) {
  this.history = [];
  this.pointer = -1;

  if (url !== undefined) {
    this.history.push(url);
    this.pointer++;
  }
}
```

- `history` stores visited URLs.
- `pointer` identifies the current URL.
- Initially, pointer is `-1`, meaning there is no current page.
- If an initial URL exists, it is added and the pointer becomes `0`.

Example:

```javascript
const browser = new BrowserHistory("A");

console.log(browser.history); // ["A"]
console.log(browser.pointer); // 0
```

**B. Visit**

```javascript
visit(url) {
  this.history = this.history.slice(0, this.pointer + 1);
  this.history.push(url);
  this.pointer++;
}
```

The important line is:

```javascript
this.history.slice(0, this.pointer + 1);
```

It removes forward history.

Example:

```javascript
this.history = ["A", "B", "C"];
this.pointer = 1;
```

The user is currently at B.

```javascript
this.history.slice(0, 2);
```

Result:

```javascript
["A", "B"]
```

Then adding D gives:

```javascript
["A", "B", "D"]
```

**C. Back**

```javascript
back() {
  this.pointer = Math.max(0, --this.pointer);
  return this.history[this.pointer];
}
```

The pointer moves one position backward.

`Math.max(0, ...)` prevents the pointer from becoming negative.

Example:

```plaintext
History:  A  B  C
Index:    0  1  2
Pointer:        ↑
```

After `back()`:

```plaintext
History:  A  B  C
Pointer:     ↑
```

Returns B.

**D. Forward**

```javascript
forward() {
  this.pointer = Math.min(
    this.history.length - 1,
    ++this.pointer
  );

  return this.history[this.pointer];
}
```

`Math.min()` prevents the pointer from exceeding the last available index.

## **3. Second implementation – Constructor function**

```javascript
function BrowserHistory() {
  this.history = [];
  this.index = -1;

  this.visit = function (url) {
    this.history[++this.index] = url;
    this.history.length = this.index + 1;
  };

  this.current = function () {
    return this.history[this.index];
  };

  this.backward = function () {
    this.index = Math.max(0, --this.index);
  };

  this.forward = function () {
    this.index = Math.min(
      this.history.length - 1,
      ++this.index
    );
  };
}
```

### **Explanation**

**A. Visit**

```javascript
this.visit = function (url) {
  this.history[++this.index] = url;
  this.history.length = this.index + 1;
};
```

This implementation uses a different technique to remove forward history.

Suppose:

```javascript
this.history = ["A", "B", "C"];
this.index = 1;
```

Now execute:

```javascript
this.history[++this.index] = "D";
```

First, `index` becomes 2.

Then D is assigned at index 2:

```javascript
["A", "B", "D"]
```

If there were additional elements after index 2, this line removes them:

```javascript
this.history.length = this.index + 1;
```

This is an efficient way to truncate an array.

**B. Current**

```javascript
this.current = function () {
  return this.history[this.index];
};
```

Returns the currently selected URL without changing the pointer.

**C. Backward and Forward**

Both methods update the pointer but don't return the current URL.

That is why the example calls:

```javascript
bh.backward();
console.log(bh.current());
```

## **4. Dry run of the second implementation**

Input:

```javascript
const bh = new BrowserHistory();

bh.visit("A");
console.log(bh.current());

bh.visit("B");
console.log(bh.current());

bh.visit("C");
console.log(bh.current());

bh.backward();
console.log(bh.current());

bh.visit("D");
console.log(bh.current());

bh.backward();
console.log(bh.current());

bh.forward();
console.log(bh.current());
```

### **Step-by-step execution**

| Operation | History array | Index | Current   |
| --------- | ------------- | ----- | --------- |
| Initial   | `[]`          | -1    | undefined |
| visit A   | `[A]`         | 0     | A         |
| visit B   | `[A, B]`      | 1     | B         |
| visit C   | `[A, B, C]`   | 2     | C         |
| backward  | `[A, B, C]`   | 1     | B         |
| visit D   | `[A, B, D]`   | 2     | D         |
| backward  | `[A, B, D]`   | 1     | B         |
| forward   | `[A, B, D]`   | 2     | D         |

**Final console output**

```plaintext
A
B
C
B
D
B
D
```

All expected outputs are correct

## **5. Important differences between the implementations**

| Feature                  | Class implementation                | Constructor function               |
| ------------------------ | ----------------------------------- | ---------------------------------- |
| Object creation          | `new BrowserHistory()`              | `new BrowserHistory()`             |
| Methods                  | Shared through prototype            | Created separately per instance    |
| Current URL              | `back()` / `forward()` return URL   | Separate `current()` method        |
| Forward history deletion | `slice()`                           | Array length truncation            |
| Pointer name             | `pointer`                           | `index`                            |
| Memory efficiency        | Generally better for many instances | Each instance gets its own methods |

### **Important JavaScript concept**

In the class implementation, methods are placed on the prototype:

```javascript
BrowserHistory.prototype.visit;
```

In the constructor-function implementation, methods are assigned to each instance:

```javascript
bh.hasOwnProperty("visit"); // true
```

With the class implementation:

```javascript
const a = new BrowserHistory();
const b = new BrowserHistory();

console.log(a.visit === b.visit); // true
```

With the constructor-function implementation:

```javascript
const a = new BrowserHistory();
const b = new BrowserHistory();

console.log(a.visit === b.visit); // false
```

This matters when creating many instances because each constructor-function instance gets separate method functions.

## **6. Improved implementation for interviews**

I would recommend the following version. It combines the readability of the class implementation with the efficient array truncation of the constructor-function implementation.

```javascript
class BrowserHistory {
  constructor(initialUrl = null) {
    this.history = [];
    this.index = -1;

    if (initialUrl !== null) {
      this.visit(initialUrl);
    }
  }

  visit(url) {
    if (typeof url !== "string" || url.trim() === "") {
      throw new TypeError("URL must be a non-empty string");
    }

    // Remove forward history.
    this.history.length = this.index + 1;

    // Add the new URL.
    this.history.push(url);

    // Update current position.
    this.index++;

    return this.current();
  }

  current() {
    return this.history[this.index] ?? null;
  }

  back() {
    if (this.index > 0) {
      this.index--;
    }

    return this.current();
  }

  forward() {
    if (this.index < this.history.length - 1) {
      this.index++;
    }

    return this.current();
  }

  canGoBack() {
    return this.index > 0;
  }

  canGoForward() {
    return this.index < this.history.length - 1;
  }
}
```

This version provides:

- Input validation.
- Safe navigation at the beginning and end.
- Current URL retrieval.
- Forward history truncation.
- Backward and forward availability checks.
- Consistent return values.

## **7. Time and space complexity**

Let `n` represent the number of URLs in the history.

| Operation | First implementation             | Second implementation |
| --------- | -------------------------------- | --------------------- |
| Visit     | O(n) worst case due to `slice()` | O(1) amortized        |
| Back      | O(1)                             | O(1)                  |
| Forward   | O(1)                             | O(1)                  |
| Current   | O(1)                             | O(1)                  |

Space complexity: O(n).

The first implementation creates a new array when calling `slice()`. The second truncates the existing array directly.

## **8. Senior-level interview follow-up questions**

1. Why is `slice()` used in the first implementation instead of `splice()`?
2. What is the difference between `this.history[++this.index]` and `this.history[this.index++]`?
3. Why does setting `history.length` remove forward history?
4. What happens if `back()` is called multiple times at index 0?
5. What happens if `forward()` is called multiple times at the last index?
6. Why are class methods more memory-efficient than methods created inside a constructor function?
7. How would you implement `replaceCurrentUrl()` without adding a new history entry?
8. How would you add a maximum history size, such as 100 entries?
9. How would you implement browser history using a doubly linked list?
10. How would you implement undo/redo functionality using the same approach?

**Key interview takeaway:** The array stores navigation entries, and the pointer represents the current position. Visiting a new URL truncates everything after the pointer before inserting the new URL. This same pattern is used in undo/redo systems, editor history, and state management.

# **Browser History – 10 Advanced JavaScript Interview Questions**

Let's understand each question with examples, dry runs, and practical implementations.

## **1. Why is&#x20;**`slice()`**&#x20;used in the first implementation instead of&#x20;**`splice()`**?**

Both methods can remove forward history, but they behave differently.

### **Using&#x20;**`slice()`

```javascript
const history = ["A", "B", "C", "D"];
const index = 1;

const updatedHistory = history.slice(0, index + 1);

console.log(updatedHistory);
// ["A", "B"]
```

- Returns a new array.
- Does not modify the original array.
- Copies elements from the original array.

### **Using&#x20;**`splice()`

```javascript
const history = ["A", "B", "C", "D"];
const index = 1;

history.splice(index + 1);

console.log(history);
// ["A", "B"]
```

- Modifies the original array.
- Removes elements starting from the specified index.
- Returns the removed elements.

### **Comparison**

| Feature                | slice()                  | splice()                   |
| ---------------------- | ------------------------ | -------------------------- |
| Mutates original array | No                       | Yes                        |
| Returns                | New array                | Removed elements           |
| Use case               | Extract elements         | Add/remove elements        |
| Browser history        | Creates a truncated copy | Truncates existing history |

**Interview answer:** `slice()` is used when we want to create a new truncated history array without mutating the existing array. `splice()` can also solve the problem, but it modifies the original array.

## **2. Difference between&#x20;**`this.history[++this.index]`**&#x20;and&#x20;**`this.history[this.index++]`**?**

This is a question about pre-increment and post-increment operators.

### **Pre-increment:&#x20;**`++index`

Increments first, then returns the updated value.

```javascript
let index = 0;

const history = [];

history[++index] = "A";

console.log(index);   // 1
console.log(history); // [empty, "A"]
```

Execution:

1. `index` is initially 0.
2. `++index` changes it to 1.
3. `"A"` is assigned at index 1.

### **Post-increment:&#x20;**`index++`

Returns the current value first, then increments.

```javascript
let index = 0;

const history = [];

history[index++] = "A";

console.log(index);   // 1
console.log(history); // ["A"]
```

Execution:

1. `index` is initially 0.
2. Current value 0 is used as the array index.
3. `"A"` is assigned at index 0.
4. `index` becomes 1.

### **Visual comparison**

| Expression         | Assignment index | Final index |
| ------------------ | ---------------- | ----------- |
| `history[++index]` | 1                | 1           |
| `history[index++]` | 0                | 1           |

**Interview answer:** Pre-increment updates the value before using it. Post-increment uses the existing value and increments afterward.

For browser history, post-increment is usually more suitable when the pointer starts at `-1`:

```javascript
this.history[++this.index] = url;
```

This places the first URL at index 0.

## **3. Why does setting&#x20;**`history.length`**&#x20;remove forward history?**

JavaScript arrays have a special writable `length` property.

When you reduce the length, elements beyond the new length are deleted.

```javascript
const history = ["A", "B", "C", "D", "E"];

history.length = 3;

console.log(history);
// ["A", "B", "C"]
```

The elements at indexes 3 and 4 are removed.

### **Browser history example**

```javascript
const history = ["A", "B", "C", "D"];
let index = 1;

// Current page = B

history.length = index + 1;

console.log(history);
// ["A", "B"]
```

Now visiting E:

```javascript
history[++index] = "E";

console.log(history);
// ["A", "B", "E"]
```

This removes the forward navigation entries.

**Important:** Increasing `history.length` does not populate new entries with values. It creates empty slots.

## **4. What happens if&#x20;**`back()`**&#x20;is called multiple times at index 0?**

Consider:

```javascript
const history = ["A", "B", "C"];
let index = 0;

function back() {
  index = Math.max(0, index - 1);
  return history[index];
}
```

Execute:

```javascript
console.log(back());
console.log(back());
console.log(back());
```

Output:

```plaintext
A
A
A
```

Why?

The expression:

```javascript
Math.max(0, index - 1);
```

ensures that the index never becomes negative.

When the pointer reaches zero, further Back operations keep it at zero.

This is called **boundary checking**.

Alternative implementation:

```javascript
function back() {
  if (index > 0) {
    index--;
  }

  return history[index];
}
```

I prefer this version because it makes the condition explicit.

## **5. What happens if&#x20;**`forward()`**&#x20;is called multiple times at the last index?**

The same principle applies in the opposite direction.

```javascript
const history = ["A", "B", "C"];
let index = 2;

function forward() {
  index = Math.min(history.length - 1, index + 1);
  return history[index];
}
```

Execute:

```javascript
console.log(forward());
console.log(forward());
console.log(forward());
```

Output:

```plaintext
C
C
C
```

Why?

The expression:

```javascript
Math.min(history.length - 1, index + 1);
```

prevents the index from exceeding the final array position.

Alternative:

```javascript
function forward() {
  if (index < history.length - 1) {
    index++;
  }

  return history[index];
}
```

**Interview takeaway:** Always validate array boundaries before moving a pointer.

## **6. Why are class methods more memory-efficient than methods created inside a constructor function?**

Consider two implementations.

### **Constructor function**

```javascript
function BrowserHistory() {
  this.history = [];

  this.visit = function (url) {
    this.history.push(url);
  };

  this.back = function () {
    console.log("Going back");
  };
}

const bh1 = new BrowserHistory();
const bh2 = new BrowserHistory();

console.log(bh1.visit === bh2.visit);
// false
```

Every time we create an instance, new function objects are created for `visit()` and `back()`.

### **Class implementation**

```javascript
class BrowserHistory {
  constructor() {
    this.history = [];
  }

  visit(url) {
    this.history.push(url);
  }

  back() {
    console.log("Going back");
  }
}

const bh1 = new BrowserHistory();
const bh2 = new BrowserHistory();

console.log(bh1.visit === bh2.visit);
// true
```

Class methods are stored on the prototype and shared by all instances.

### **Memory comparison**

**Constructor function**

Instance 1

visit() A

back() A

Instance 2

visit() B

back() B

**Class**

Shared prototype methods

visit() and back()

**Instance 1**

history data

**Instance 2**

history data

**Interview answer:** Class methods are shared through the prototype, avoiding duplicate function objects for every instance. This generally saves memory when creating many instances.

One exception: if constructor functions assign methods that close over instance-specific variables, that closure behavior may be intentional. Class methods can also use private instance fields without creating a new method per instance.

## **7. How would you implement&#x20;**`replaceCurrentUrl()`**&#x20;without adding a new history entry?**

We should replace the URL at the current pointer rather than push another entry.

```javascript
class BrowserHistory {
  constructor() {
    this.history = [];
    this.index = -1;
  }

  visit(url) {
    this.history.length = this.index + 1;
    this.history.push(url);
    this.index++;
  }

  replaceCurrentUrl(url) {
    if (this.index === -1) {
      this.visit(url);
      return;
    }

    this.history[this.index] = url;
  }

  current() {
    return this.history[this.index] ?? null;
  }
}
```

### **Example**

```javascript
const bh = new BrowserHistory();

bh.visit("A");
bh.visit("B");
bh.visit("C");

bh.replaceCurrentUrl("D");

console.log(bh.history);
// ["A", "B", "D"]

console.log(bh.index);
// 2
```

Notice:

- The array length remains 3.
- The index remains 2.
- No additional history entry is created.

**Real-world equivalent:** Browser `history.replaceState()` updates the current history entry without creating another one.

## **8. How would you add a maximum history size of 100 entries?**

Suppose we want to retain only the latest 100 visited URLs.

When the history exceeds 100 entries, remove the oldest entry and adjust the pointer.

```javascript
class BrowserHistory {
  constructor(maxSize = 100) {
    this.history = [];
    this.index = -1;
    this.maxSize = maxSize;
  }

  visit(url) {
    this.history.length = this.index + 1;
    this.history.push(url);
    this.index++;

    if (this.history.length > this.maxSize) {
      this.history.shift();
      this.index--;
    }
  }

  back() {
    if (this.index > 0) {
      this.index--;
    }

    return this.current();
  }

  forward() {
    if (this.index < this.history.length - 1) {
      this.index++;
    }

    return this.current();
  }

  current() {
    return this.history[this.index] ?? null;
  }
}
```

### **Example**

```javascript
const bh = new BrowserHistory(3);

bh.visit("A");
bh.visit("B");
bh.visit("C");
bh.visit("D");

console.log(bh.history);
// ["B", "C", "D"]

console.log(bh.current());
// "D"

console.log(bh.back());
// "C"
```

Why use `shift()`?

It removes the first element, so the oldest entry is discarded.

**Complexity consideration:** `shift()` takes O(n) because remaining elements must be reindexed. For a small limit of 100, this is usually acceptable. For a high-volume history system, a circular buffer can provide O(1) insertion and removal at the ends.

## **9. How would you implement browser history using a doubly linked list?**

A doubly linked list has two pointers:

- `prev`: Previous node.
- `next`: Next node.

Each node stores a URL.

[Complete DSA Series Part 6: Linked Lists - Wasil Zafar](https://images.openai.com/static-rsc-4/Ho3FcL9fRM5w7798Jn3eacD1B23vNC9GartEt6oDLSsPvqsYNefoyqpGFthq8d4HEyr7lH_4ba9OYE-85K9ei43LuSmH-ISnyj_XciIRNvwVx23RzXzk2w4kToo6kczv4qc_FhWaFb3kEp3-IjCYZ6ZA0hqVapCLK1kH9mk9KbE?purpose=inline)

[wasilzafar.com](https://www.wasilzafar.com/pages/series/data-structures/dsa-linked-lists-guide.html?utm_source=chatgpt.com)

### **Implementation**

```javascript
class Node {
  constructor(url) {
    this.url = url;
    this.prev = null;
    this.next = null;
  }
}

class BrowserHistory {
  constructor(initialUrl) {
    this.current = initialUrl
      ? new Node(initialUrl)
      : null;
  }

  visit(url) {
    const newNode = new Node(url);

    if (this.current) {
      // Remove forward history.
      this.current.next = null;

      newNode.prev = this.current;
      this.current.next = newNode;
    }

    this.current = newNode;

    return this.current.url;
  }

  back() {
    if (this.current?.prev) {
      this.current = this.current.prev;
    }

    return this.current?.url ?? null;
  }

  forward() {
    if (this.current?.next) {
      this.current = this.current.next;
    }

    return this.current?.url ?? null;
  }
}
```

### **Example**

```javascript
const bh = new BrowserHistory("A");

bh.visit("B");
bh.visit("C");

console.log(bh.back());
// B

bh.visit("D");

console.log(bh.forward());
// D

console.log(bh.back());
// B
```

### **How does visiting D remove C?**

Initially:

```plaintext
A ⇄ B ⇄ C
```

After navigating backward:

```plaintext
A ⇄ B ⇄ C
     ↑
```

When visiting D:

```javascript
this.current.next = null;
```

The link between B and C is removed.

Then D is attached:

```plaintext
A ⇄ B ⇄ D
```

### **Complexity comparison**

| Operation              | Array + pointer                | Doubly linked list |
| ---------------------- | ------------------------------ | ------------------ |
| Visit                  | O(1) amortized with truncation | O(1)               |
| Back                   | O(1)                           | O(1)               |
| Forward                | O(1)                           | O(1)               |
| Remove forward history | O(n) for array truncation      | O(1) to unlink     |
| Random access          | O(1)                           | O(n)               |

**Interview point:** A doubly linked list is useful when navigation is sequential and frequent. An array is generally simpler and offers better cache locality. For ordinary browser history, an array is usually the better practical choice.

## **10. How would you implement undo/redo functionality using the same approach?**

Undo/redo uses exactly the same array-and-pointer pattern.

Examples:

- Text editor.
- Drawing application.
- Form editor.
- Workflow builder.

### **Implementation**

```javascript
class UndoRedo {
  constructor(initialState) {
    this.history = [initialState];
    this.index = 0;
  }

  execute(newState) {
    // Remove redo history.
    this.history.length = this.index + 1;

    // Store new state.
    this.history.push(newState);

    this.index++;
  }

  undo() {
    if (this.index > 0) {
      this.index--;
    }

    return this.current();
  }

  redo() {
    if (this.index < this.history.length - 1) {
      this.index++;
    }

    return this.current();
  }

  current() {
    return this.history[this.index];
  }
}
```

### **Example: Text editor**

```javascript
const editor = new UndoRedo("Hello");

editor.execute("Hello World");
editor.execute("Hello World!");

console.log(editor.current());
// Hello World!

editor.undo();

console.log(editor.current());
// Hello World

editor.undo();

console.log(editor.current());
// Hello

editor.redo();

console.log(editor.current());
// Hello World
```

### **Dry run**

| Operation | History                          | Index | Current      |
| --------- | -------------------------------- | ----- | ------------ |
| Initial   | Hello                            | 0     | Hello        |
| Execute   | Hello, Hello World               | 1     | Hello World  |
| Execute   | Hello, Hello World, Hello World! | 2     | Hello World! |
| Undo      | Same                             | 1     | Hello World  |
| Undo      | Same                             | 0     | Hello        |
| Redo      | Same                             | 1     | Hello World  |

### **Important: New action after undo**

```javascript
editor.undo();

editor.execute("Hello ChatGPT");

console.log(editor.history);
```

Result:

```javascript
[
  "Hello",
  "Hello ChatGPT"
]
```

The old redo state `"Hello World!"` is discarded.

This is the same behavior as visiting a new URL after navigating backward.

**Production consideration:** For large editor documents, storing a complete copy of the document after every change can consume significant memory. Instead, use command objects, patches/diffs, immutable structural sharing, or periodic snapshots.

## **Final revision: 10 questions at a glance**

| #   | Question                     | Key concept                          |
| --- | ---------------------------- | ------------------------------------ |
| 1   | slice vs splice              | Immutable vs mutable array operation |
| 2   | Pre vs post increment        | Evaluation order                     |
| 3   | Array length                 | Truncating elements                  |
| 4   | Back at index 0              | Lower boundary                       |
| 5   | Forward at last index        | Upper boundary                       |
| 6   | Class vs constructor methods | Prototype sharing                    |
| 7   | Replace URL                  | Update current entry                 |
| 8   | Maximum history              | Bounded storage                      |
| 9   | Doubly linked list           | Previous/next pointers               |
| 10  | Undo/redo                    | State history and pointer            |

## **Test your understanding**

**JavaScript Interview Quiz**

5/5 answered

**1. Which method modifies the original array?**

slice()

splice()

Both

Incorrect

splice() modifies the original array; slice() returns a new array.

**2. What is the result of let i=0; arr[i++] = 'A'?**

A is assigned at index 0

A is assigned at index 1

A is assigned at index -1

Incorrect

Post-increment uses the current index before incrementing.

**3. What happens when history.length is reduced?**

Elements are added

Elements beyond the new length are deleted

The array is copied

Correct

Reducing array length removes elements beyond the new boundary.

**4. Why are class methods shared?**

They are stored on the prototype

They are stored in localStorage

They are static methods

Incorrect

All instances access the same prototype method function.

**5. What should happen to redo history after a new action following undo?**

Keep all future states

Remove future states

Move to index zero

Correct

A new action creates a new branch of history and discards the old redo path.

# **2/5 correct**

Retry quiz

**Senior developer takeaway:** Browser history, undo/redo, and editor state management are variations of the same data-structure problem: maintain a sequence of states, track the current position, and discard future states when a new branch is created.
