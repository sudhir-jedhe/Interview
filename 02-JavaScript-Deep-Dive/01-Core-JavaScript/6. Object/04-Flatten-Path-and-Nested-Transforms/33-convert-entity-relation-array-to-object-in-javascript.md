```
Given an array with two entries, parent and child relation, convert the array to a relation tree object (parent -> child -> grandchild) in JavaScript.

// The input array will contain relations for many ancestries in random order, We must return the array of strings representing different relationships.


Input:
[
  ["lion", "cat"],
  ["cat", "mammal"],
  ["dog", "mammal"],
  ["mammal", "animal"],
  ["fish", "animal"],
  ["shark", "fish"],
];

Output:
[
  "animal -> mammal -> cat -> lion",
  "animal -> mammal -> cat",
  "animal -> mammal -> dog",
  "animal -> mammal",
  "animal -> fish",
  "animal -> fish -> shark"
]

```

```js
const ancestry = (arr) => {

    // aggregate parent / child relation
    const aggregate = (arr) => {
  
      // aggregate the values for easier processing
      return arr.reduce((a, b) => {
        const [child, parent] = b;
  
        // aggregating on child
        a[child] = parent;
  
        return a;
      }, {});
    };
    
    // for a relationship from the aggregated value
    const convert = (obj) => {
      return Object.keys(obj).reduce((a, b) => {
        a.push(getKey(obj, b));
        return a;
      }, []);
    };
  
    // helper function to form the string
    // till the last hierarchy
    const getKey = (obj, key) => {
      // access the
      const val = obj[key];
  
      // the formation can be reversed by chaning the order of the keys
      // child -> parent | parent -> child
      if(val in obj){
        return getKey(obj, val) + " -> " + key;
      }else{
        return val + " -> " + key;
      }
    };
    
    // get the aggregated map
    const aggregatedMap = aggregate(arr);
    
    // return the ancestory 
    return convert(aggregatedMap);
  
  };


  Input:
const arr = [
  ["lion", "cat"],
  ["cat", "mammal"],
  ["dog", "mammal"],
  ["mammal", "animal"],
  ["fish", "animal"],
  ["shark", "fish"],
];

console.log(ancestry(arr));

Output:
[
  "animal -> mammal -> cat -> lion",
  "animal -> mammal -> cat",
  "animal -> mammal -> dog",
  "animal -> mammal",
  "animal -> fish",
  "animal -> fish -> shark"
]

```

To implement the solution, we need to transform an array of parent-child relationships into a hierarchical tree structure. This can be achieved through a few key steps:

### Problem Breakdown

1. **Aggregate the Relationships**: The input consists of parent-child pairs. We need to organize this information into a structure that allows easy traversal and string formation.
2. **Construct Relationship Chains**: For each individual node (child), we should trace its ancestors all the way to the root, and then construct the corresponding string representation.

### Steps

1. **Aggregation**: We'll first create an object where each key is a child and its value is the parent.
2. **Trace Ancestors**: For each key (child) in the aggregation, we'll trace its ancestors until we reach the root (i.e., a parent without a further parent).
3. **Generate the Strings**: Once we have the full chain for a child, we'll join them using `" -> "` and collect them.

### Implementation

```javascript
const ancestry = (arr) => {
  // Aggregate the parent-child relationship into a map
  const aggregate = (arr) => {
    return arr.reduce((map, [child, parent]) => {
      map[child] = parent;
      return map;
    }, {});
  };

  // Helper function to construct the relationship chain
  const getRelationshipChain = (obj, key) => {
    const chain = [];
    let current = key;
    
    // Trace up the tree until we reach the root
    while (current in obj) {
      chain.unshift(current);  // Add the current child at the start
      current = obj[current];  // Move to the parent
    }
    
    chain.unshift(current);  // Add the root
    return chain.join(" -> ");
  };

  // 1. Aggregate the relationships
  const aggregatedMap = aggregate(arr);
  
  // 2. Collect all unique relationships
  const relationships = [];
  const seen = new Set(); // To avoid duplicates
  
  // For every child in the aggregated map, generate the relationship chain
  for (const child in aggregatedMap) {
    const relationship = getRelationshipChain(aggregatedMap, child);
    if (!seen.has(relationship)) {
      relationships.push(relationship);
      seen.add(relationship);  // Mark this chain as seen
    }
  }
  
  return relationships;
};

// Example input
const arr = [
  ["lion", "cat"],
  ["cat", "mammal"],
  ["dog", "mammal"],
  ["mammal", "animal"],
  ["fish", "animal"],
  ["shark", "fish"],
];

// Example usage
console.log(ancestry(arr));
```

### Explanation

1. **`aggregate` function**:
   - This function takes the input array and converts it into a map (object) where each key is a child, and its value is the parent.

2. **`getRelationshipChain` function**:
   - This function takes the map and a child as input. It traces all the way up to the root (parent with no further parent) and constructs the full relationship chain.

3. **Main Process**:
   - First, we aggregate all parent-child relationships.
   - Then, for each child in the aggregated map, we generate its relationship chain using `getRelationshipChain` and store it in a `seen` set to avoid duplicates.

4. **Return the Result**:
   - After collecting all unique chains, we return them as the final result.

### Example Output

For the input:

```javascript
const arr = [
  ["lion", "cat"],
  ["cat", "mammal"],
  ["dog", "mammal"],
  ["mammal", "animal"],
  ["fish", "animal"],
  ["shark", "fish"],
];
```

The output will be:

```javascript
[
  "animal -> mammal -> cat -> lion",
  "animal -> mammal -> cat",
  "animal -> mammal -> dog",
  "animal -> mammal",
  "animal -> fish",
  "animal -> fish -> shark"
]
```

### Key Points

- **Efficiency**: The `aggregate` and `getRelationshipChain` functions are both linear in terms of time complexity (`O(n)`), where `n` is the number of relationships in the input.
- **Avoiding Duplicates**: We use a `Set` to track the unique chains and ensure that we only add each unique relationship once.
- **Flexible Input**: The solution works for arbitrary input sizes and arbitrary parent-child relations.

This approach efficiently builds the ancestry tree and generates the relationship strings as required.

*************************

# **Convert Parent-Child Relationships into an Ancestry Tree in JavaScript**

This is a common senior JavaScript interview problem. It tests:

1. Array and object manipulation.
2. `reduce()` and `Map`.
3. Tree construction.
4. Recursion and iteration.
5. Parent-child traversal.
6. Time and space complexity.
7. Handling invalid relationships and circular dependencies.

Let's understand the problem and improve the provided implementation.

## **1. Understand the input and expected output**

Input:

```javascript
const arr = [
  ["lion", "cat"],
  ["cat", "mammal"],
  ["dog", "mammal"],
  ["mammal", "animal"],
  ["fish", "animal"],
  ["shark", "fish"]
];
```

Each entry represents:

```plaintext
[child, parent]
```

For example:

```javascript
["lion", "cat"]
```

Means:

```plaintext
cat
 |
lion
```

The complete hierarchy is:

Root

**animal**

**mammal**

**cat**

lion

**dog**

**fish**

shark

Expected output:

```javascript
[
  "animal -> mammal -> cat -> lion",
  "animal -> mammal -> cat",
  "animal -> mammal -> dog",
  "animal -> mammal",
  "animal -> fish",
  "animal -> fish -> shark"
]
```

Notice that the output contains the complete ancestry path for every child, including intermediate nodes.

## **2. Understand the original solution**

The original implementation uses an object to store the parent of each child.

```javascript
const aggregate = (arr) => {
  return arr.reduce((map, [child, parent]) => {
    map[child] = parent;
    return map;
  }, {});
};
```

For the given input, the resulting object is:

```javascript
{
  lion: "cat",
  cat: "mammal",
  dog: "mammal",
  mammal: "animal",
  fish: "animal",
  shark: "fish"
}
```

This is a child-to-parent lookup table.

For example:

```javascript
map["lion"];   // "cat"
map["cat"];    // "mammal"
map["mammal"]; // "animal"
```

We can use this mapping to travel upward through the hierarchy.

### **How does **`getKey()`** work?**

```javascript
function getKey(obj, key) {
  const val = obj[key];

  if (val in obj) {
    return getKey(obj, val) + " -> " + key;
  }

  return val + " -> " + key;
}
```

Consider:

```javascript
getKey(aggregatedMap, "lion");
```

Execution:

```plaintext
getKey("lion")
    |
    | parent = cat
    v
getKey("cat")
    |
    | parent = mammal
    v
getKey("mammal")
    |
    | parent = animal
    v
getKey("animal")
    |
    | animal is not a child key
    v
Return "animal -> mammal -> cat -> lion"
```

This is recursion: the function calls itself until it reaches a root node.

**Important correction:** The original implementation is correct for the sample input, but it does not validate circular relationships, duplicate parents, malformed entries, or special object keys.

## **3. Improved solution: Using Map and iteration**

For an interview, I would first show an iterative implementation because it avoids recursion stack overflow.

```javascript
function ancestry(arr) {
  const parentMap = new Map();

  // Build child -> parent mapping
  for (const [child, parent] of arr) {
    if (parentMap.has(child)) {
      throw new Error(`Multiple parents found for: ${child}`);
    }

    parentMap.set(child, parent);
  }

  // Generate ancestry path for every child
  const result = [];

  for (const child of parentMap.keys()) {
    const path = [];
    const visited = new Set();

    let current = child;

    while (parentMap.has(current)) {
      if (visited.has(current)) {
        throw new Error(`Circular relationship detected: ${current}`);
      }

      visited.add(current);
      path.unshift(current);

      current = parentMap.get(current);
    }

    path.unshift(current);

    result.push(path.join(" -> "));
  }

  return result;
}

const arr = [
  ["lion", "cat"],
  ["cat", "mammal"],
  ["dog", "mammal"],
  ["mammal", "animal"],
  ["fish", "animal"],
  ["shark", "fish"]
];

console.log(ancestry(arr));
```

Output:

```javascript
[
  "animal -> mammal -> cat -> lion",
  "animal -> mammal -> cat",
  "animal -> mammal -> dog",
  "animal -> mammal",
  "animal -> fish",
  "animal -> fish -> shark"
]
```

### **Why use **`Map`** instead of a regular object?**

| Object                                            | Map                                        |
| ------------------------------------------------- | ------------------------------------------ |
| Keys are strings or symbols                       | Keys can be any value                      |
| Has inherited properties unless created carefully | No inherited user-defined keys             |
| Uses `Object.keys()` or `Object.entries()`        | Uses `.keys()`, `.values()`, `.entries()`  |
| Common for simple dictionaries                    | Useful for dynamic key-value relationships |

For this problem, `Map` makes the relationship lookup explicit and avoids object prototype-key issues.

## **4. Build the actual tree object**

The previous solution generates strings. However, the problem title also mentions converting relationships into an object.

We can construct a parent-to-children tree.

```javascript
function buildTree(arr) {
  const tree = new Map();

  for (const [child, parent] of arr) {
    if (!tree.has(parent)) {
      tree.set(parent, []);
    }

    if (!tree.has(child)) {
      tree.set(child, []);
    }

    tree.get(parent).push(child);
  }

  const children = new Set(arr.map(([child]) => child));

  const roots = [...tree.keys()].filter(
    node => !children.has(node)
  );

  return roots.map(root => ({
    [root]: buildChildren(root, tree)
  }));
}

function buildChildren(node, tree) {
  const result = {};

  for (const child of tree.get(node) || []) {
    result[child] = buildChildren(child, tree);
  }

  return result;
}

console.log(JSON.stringify(buildTree(arr), null, 2));
```

Output:

```json
[
  {
    "animal": {
      "mammal": {
        "cat": {
          "lion": {}
        },
        "dog": {}
      },
      "fish": {
        "shark": {}
      }
    }
  }
]
```

This solution creates a nested object, rather than an array of strings.

Note that this version assumes valid, acyclic relationships and unique parent-child pairs. A production implementation should validate those assumptions before building the tree.

## **5. Alternative: Build all relationship strings using DFS**

DFS stands for Depth-First Search.

Instead of starting from each child and moving upward, we can start at the root and travel downward.

```javascript
function ancestryDFS(arr) {
  const childrenMap = new Map();
  const children = new Set();

  // Build parent -> children mapping
  for (const [child, parent] of arr) {
    if (!childrenMap.has(parent)) {
      childrenMap.set(parent, []);
    }

    childrenMap.get(parent).push(child);
    children.add(child);
  }

  // Identify root nodes
  const roots = [...childrenMap.keys()].filter(
    node => !children.has(node)
  );

  const result = [];

  function dfs(node, path) {
    const currentPath = [...path, node];

    result.push(currentPath.join(" -> "));

    for (const child of childrenMap.get(node) || []) {
      dfs(child, currentPath);
    }
  }

  for (const root of roots) {
    dfs(root, []);
  }

  return result;
}

console.log(ancestryDFS(arr));
```

Output:

```javascript
[
  "animal",
  "animal -> mammal",
  "animal -> mammal -> cat",
  "animal -> mammal -> cat -> lion",
  "animal -> mammal -> dog",
  "animal -> fish",
  "animal -> fish -> shark"
]
```

This produces root-to-node paths for every node, including roots.

The requested output excludes the root-only path `"animal"`, so we can change:

```javascript
result.push(currentPath.join(" -> "));
```

To:

```javascript
if (currentPath.length > 1) {
  result.push(currentPath.join(" -> "));
}
```

Now the output matches the original requirement.

### **Difference between the approaches**

| Approach           | Traversal           | Main data structure |
| ------------------ | ------------------- | ------------------- |
| Original solution  | Child to parent     | Object              |
| Iterative solution | Child to parent     | Map                 |
| Tree construction  | Parent to child     | Map                 |
| DFS solution       | Root to descendants | Map + recursion     |

## **6. Time and space complexity**

Let:

- `n` = number of relationships.
- `d` = maximum hierarchy depth.
- `L` = total number of node references across all generated paths.

| Operation                  | Complexity                        |
| -------------------------- | --------------------------------- |
| Build parent map           | O(n)                              |
| Generate one ancestry path | O(d) plus path construction       |
| Generate all paths         | O(L) with efficient path handling |
| Store output strings       | O(L)                              |

A useful correction to the original explanation: the entire algorithm is not necessarily O(n).

Each child may require traversing several ancestors. In a long chain of `n` relationships, generating all ancestry paths can take O(n²) time and output space in total, because the output itself contains a quadratic number of node references.

For example:

```plaintext
A
|
B
|
C
|
D
|
E
```

The output includes:

```plaintext
A -> B
A -> B -> C
A -> B -> C -> D
A -> B -> C -> D -> E
```

For a chain of length `n`, the combined output size is O(n²).

# **7. Important senior-level edge cases**

### **Case 1: Circular relationships**

Input:

```javascript
const arr = [
  ["lion", "cat"],
  ["cat", "mammal"],
  ["mammal", "lion"]
];
```

This creates a cycle:

```plaintext
lion -> cat -> mammal -> lion
```

Without cycle detection, recursive traversal can continue indefinitely until a stack overflow.

Solution: Maintain a `Set` of visited nodes while traversing each path, as in the iterative implementation.

### **Case 2: Multiple parents**

Input:

```javascript
const arr = [
  ["lion", "cat"],
  ["lion", "animal"]
];
```

Should a lion have two parents?

That depends on the domain.

- If the data represents a strict tree, reject this input.
- If the data represents a general graph, support multiple parent relationships.

A `Map` with one parent per child cannot represent multiple parents.

### **Case 3: Duplicate relationships**

Input:

```javascript
const arr = [
  ["lion", "cat"],
  ["lion", "cat"]
];
```

You may choose to ignore duplicates or reject them. The behavior should be explicitly defined.

### **Case 4: Empty input**

```javascript
console.log(ancestry([]));
// []
```

The implementation should handle this naturally.

### **Case 5: Disconnected hierarchies**

Input:

```javascript
const arr = [
  ["lion", "cat"],
  ["cat", "mammal"],
  ["eagle", "bird"]
];
```

There are two separate ancestry trees. A root-finding approach should identify both `mammal` and `bird`.

# **8. Senior React interview scenario**

**Scenario:** An API returns a category hierarchy for an e-commerce application.

```javascript
const categories = [
  ["iPhone", "Mobile"],
  ["Mobile", "Electronics"],
  ["Laptop", "Electronics"],
  ["Shirt", "Clothing"],
  ["Electronics", "Products"],
  ["Clothing", "Products"]
];
```

You need to display nested categories in a React component.

A good approach is:

1. Transform the API response into a tree.
2. Store the tree in state if it is independently updated.
3. Render it recursively.
4. Use stable IDs as React keys rather than category names if names are not unique.

Example recursive React component:

```javascript
function CategoryTree({ data }) {
  return (
    <ul>
      {Object.entries(data).map(([name, children]) => (
        <li key={name}>
          {name}

          {Object.keys(children).length > 0 && (
            <CategoryTree data={children} />
          )}
        </li>
      ))}
    </ul>
  );
}
```

This is useful for:

- Product category trees.
- Organization hierarchies.
- File and folder structures.
- Employee reporting structures.
- Nested navigation menus.
- Taxonomy and classification systems.

# **9. Senior interview questions to practise**

1. Why would you use `Map` instead of an object for relationships?
2. What is the difference between a tree and a directed graph?
3. How do you detect cycles in a graph?
4. How would you support multiple parents for one child?
5. How would you avoid recursion stack overflow for deeply nested data?
6. How would you find the root node of a hierarchy?
7. How would you find the lowest common ancestor of two nodes?
8. How would you return only leaf-node ancestry paths?
9. How would you construct a tree from unordered relationships?
10. How would you optimize ancestry generation for 100,000 relationships?
11. How would you handle duplicate relationships?
12. How would you update a hierarchy when a parent changes?
13. How would you prevent infinite rendering in a recursive React component?
14. How would you preserve node identity when rendering duplicate category names?
15. How would you represent relationships where a node can have multiple parents?

**Key interview takeaway:** The central idea is to convert the input into a lookup structure, then traverse that structure to build the hierarchy. Be clear whether the requirement is to generate ancestry strings, construct a nested tree, or support a general graph—these are related but different problems.

# **15 Senior JavaScript Interview Questions: Tree, Graph and Ancestry Relationships**

These questions build on the parent-child relationship problem. I'll explain each with a practical example, JavaScript implementation where useful, and the key points to mention in a senior developer interview.

## **1. Why would you use **`Map`** instead of an object for relationships?**

<details><summary>Show Answer</summary>


`Map` is useful when managing dynamic relationships because it provides direct key-value storage without inherited object properties.

Example using an object:

```javascript
const parentMap = {};

parentMap["lion"] = "cat";
parentMap["cat"] = "mammal";

console.log(parentMap["lion"]); // cat
```

Using `Map`:

```javascript
const parentMap = new Map();

parentMap.set("lion", "cat");
parentMap.set("cat", "mammal");

console.log(parentMap.get("lion")); // cat
console.log(parentMap.has("lion")); // true
console.log(parentMap.size); // 2
```

**Important differences:**

| Feature                      | Object                 | Map                                |
| ---------------------------- | ---------------------- | ---------------------------------- |
| Keys                         | Strings and symbols    | Any value                          |
| Key lookup                   | `obj[key]`             | `map.get(key)`                     |
| Check existence              | `Object.hasOwn()`      | `map.has()`                        |
| Size                         | Calculate manually     | `.size`                            |
| Iteration                    | Object methods         | Direct iteration                   |
| Inherited properties         | Yes, unless controlled | No inherited user-defined keys     |
| Frequent additions/deletions | Depends on usage       | Designed for key-value collections |

**Real-world scenario:** An organization hierarchy where employee IDs map to manager IDs.

```javascript
const managerMap = new Map();

managerMap.set(101, 100);
managerMap.set(102, 100);
managerMap.set(103, 101);

console.log(managerMap.get(103)); // 101
```

**Senior interview point:** `Map` is not automatically faster than an object in every situation. Choose based on key types, API requirements, and usage patterns.


</details>

## **2. What is the difference between a tree and a directed graph?**

<details><summary>Show Answer</summary>


A tree is a special type of graph.

A directed graph contains nodes connected by edges that have a direction.

A tree has additional restrictions:

- There is one root in a non-empty rooted tree.
- Every non-root node has exactly one parent.
- There are no cycles.
- Every node is reachable from the root.


</details>

### **Tree example**

Root

**A**

**B**

**D**

**C**

**E**

Each child has exactly one parent.

### **Directed graph example**

A

B

C

D

E

F

A graph can contain multiple paths, multiple parents and cycles.

For example:

```javascript
const graph = new Map([
  ["A", ["B", "C"]],
  ["B", ["D"]],
  ["C", ["D"]],
  ["D", ["A"]]
]);
```

Here:

- D has two incoming relationships.
- D can reach A again.
- A cycle exists.

**Real-world examples:**

| Tree                   | Directed graph           |
| ---------------------- | ------------------------ |
| File system hierarchy  | Social network following |
| Organization hierarchy | Dependency graph         |
| Product categories     | Web page links           |
| DOM hierarchy          | Workflow transitions     |

**Interview takeaway:** Every tree is a directed or undirected graph depending on how its edges are represented, but not every graph is a tree.

## **3. How do you detect cycles in a graph?**

<details><summary>Show Answer</summary>


For a directed graph, use DFS (Depth-First Search) with three node states:

1. `0` – Not visited.
2. `1` – Currently being visited.
3. `2` – Completely processed.

If DFS reaches a node that is already in state `1`, a cycle exists.


</details>

### **Implementation**

```javascript
function hasCycle(graph) {
  const state = new Map();

  function dfs(node) {
    const currentState = state.get(node) || 0;

    // Currently in the recursion path
    if (currentState === 1) {
      return true;
    }

    // Already processed
    if (currentState === 2) {
      return false;
    }

    state.set(node, 1);

    for (const neighbor of graph.get(node) || []) {
      if (dfs(neighbor)) {
        return true;
      }
    }

    state.set(node, 2);

    return false;
  }

  for (const node of graph.keys()) {
    if (dfs(node)) {
      return true;
    }
  }

  return false;
}

const graph = new Map([
  ["A", ["B"]],
  ["B", ["C"]],
  ["C", ["A"]]
]);

console.log(hasCycle(graph)); // true
```

### **Dry run**

```plaintext
A -> B -> C -> A

Visit A: state = 1
Visit B: state = 1
Visit C: state = 1

C reaches A.

A is already in state 1.

Cycle detected!
```

**Complexity:**

- Time: O(V + E)
- Space: O(V)

Where V is the number of vertices and E is the number of edges.

**Senior interview point:** This three-state DFS approach is for directed graphs. For undirected graphs, you generally track the parent node so the edge back to the parent is not incorrectly treated as a cycle.

## **4. How would you support multiple parents for one child?**

<details><summary>Show Answer</summary>


A normal parent lookup stores one parent per child:

```javascript
const parentMap = new Map();

parentMap.set("lion", "cat");
```

If a child has multiple parents, store an array of parents instead.


</details>

### **Implementation**

```javascript
function buildParentMap(arr) {
  const parentMap = new Map();

  for (const [child, parent] of arr) {
    if (!parentMap.has(child)) {
      parentMap.set(child, []);
    }

    parentMap.get(child).push(parent);
  }

  return parentMap;
}

const arr = [
  ["lion", "cat"],
  ["lion", "animal"],
  ["cat", "mammal"]
];

const parentMap = buildParentMap(arr);

console.log(parentMap.get("lion"));
// ["cat", "animal"]
```

Now the relationship is:

```plaintext
cat ------\
           > lion
animal ---/
```

This is no longer a strict tree. It is a directed graph.

**Real-world scenario:** A software dependency can be required by several different packages.

```javascript
const dependencies = new Map([
  ["app", ["react", "router"]],
  ["router", ["react"]],
  ["dashboard", ["react"]]
]);
```

**Important:** If multiple ancestry paths exist, you need to decide whether the output should contain every possible path or only one selected path.

## **5. How would you avoid recursion stack overflow for deeply nested data?**

<details><summary>Show Answer</summary>


JavaScript recursion consumes call stack space. If the hierarchy is very deep, recursive DFS can throw:

```plaintext
RangeError: Maximum call stack size exceeded
```

Instead, use an explicit stack.


</details>

### **Recursive approach**

```javascript
function traverse(node, graph) {
  console.log(node);

  for (const child of graph.get(node) || []) {
    traverse(child, graph);
  }
}
```

### **Iterative DFS approach**

```javascript
function traverseIteratively(root, graph) {
  const stack = [root];

  while (stack.length > 0) {
    const node = stack.pop();

    console.log(node);

    const children = graph.get(node) || [];

    // Reverse to preserve original left-to-right order
    for (let i = children.length - 1; i >= 0; i--) {
      stack.push(children[i]);
    }
  }
}
```

**Why does this help?**

The recursive version uses the JavaScript call stack.

The iterative version manages its own stack using an array, avoiding recursive call-stack growth.

**Real-world scenario:** Rendering or processing a file system with thousands of nested folders.

**Senior interview point:** For very large datasets, consider processing in chunks or using a Web Worker if CPU-intensive work would block the browser's main thread.

## **6. How would you find the root node of a hierarchy?**

<details><summary>Show Answer</summary>


A root node is a node that appears as a parent but never appears as a child.

Given:

```javascript
const arr = [
  ["lion", "cat"],
  ["cat", "mammal"],
  ["dog", "mammal"],
  ["mammal", "animal"],
  ["fish", "animal"],
  ["shark", "fish"]
];
```

Children:

```plaintext
lion, cat, dog, mammal, fish, shark
```

Parents:

```plaintext
cat, mammal, mammal, animal, animal, fish
```

`animal` is the only node that appears as a parent but never as a child.


</details>

### **Implementation**

```javascript
function findRoots(arr) {
  const children = new Set();
  const parents = new Set();

  for (const [child, parent] of arr) {
    children.add(child);
    parents.add(parent);
  }

  return [...parents].filter(
    parent => !children.has(parent)
  );
}

console.log(findRoots(arr));
// ["animal"]
```

**Complexity:**

- Time: O(n)
- Space: O(n)

**Senior interview point:** A forest can have multiple roots. A cycle with no root may also exist, so finding roots alone does not prove that the input is a valid tree.

## **7. How would you find the Lowest Common Ancestor (LCA) of two nodes?**

<details><summary>Show Answer</summary>


The Lowest Common Ancestor is the deepest node that is an ancestor of both given nodes.

Consider:

```plaintext
          animal
          /    \
      mammal   fish
       /  \
     cat   dog
      |
     lion
```

Examples:

- LCA of `lion` and `cat` is `cat`.
- LCA of `lion` and `dog` is `mammal`.
- LCA of `lion` and `fish` is `animal`.


</details>

### **Implementation using parent mapping**

```javascript
function lowestCommonAncestor(parentMap, node1, node2) {
  const ancestors = new Set();

  let current = node1;

  // Store all ancestors of first node
  while (current !== undefined) {
    ancestors.add(current);
    current = parentMap.get(current);
  }

  // Find first common ancestor of second node
  current = node2;

  while (current !== undefined) {
    if (ancestors.has(current)) {
      return current;
    }

    current = parentMap.get(current);
  }

  return null;
}

const parentMap = new Map([
  ["lion", "cat"],
  ["cat", "mammal"],
  ["dog", "mammal"],
  ["mammal", "animal"],
  ["fish", "animal"],
  ["shark", "fish"]
]);

console.log(
  lowestCommonAncestor(parentMap, "lion", "dog")
);
// mammal
```

**Complexity:**

- Time: O(h), where h is the maximum height of the hierarchy.
- Space: O(h).

**Senior interview point:** This solution assumes a tree with one parent per node. For repeated LCA queries, binary lifting or an Euler tour with a range minimum query can improve query performance after preprocessing.

## **8. How would you return only leaf-node ancestry paths?**

<details><summary>Show Answer</summary>


A leaf node is a node that does not have any children.

Given:

```plaintext
animal
  |
mammal
 /    \
cat   dog
 |
lion
```

The leaf nodes are:

```plaintext
lion
dog
```

We should return only:

```javascript
[
  "animal -> mammal -> cat -> lion",
  "animal -> mammal -> dog"
]
```


</details>

### **Implementation using DFS**

```javascript
function leafPaths(arr) {
  const childrenMap = new Map();
  const children = new Set();

  for (const [child, parent] of arr) {
    if (!childrenMap.has(parent)) {
      childrenMap.set(parent, []);
    }

    childrenMap.get(parent).push(child);
    children.add(child);
  }

  const roots = [...childrenMap.keys()].filter(
    node => !children.has(node)
  );

  const result = [];

  function dfs(node, path) {
    const currentPath = [...path, node];
    const descendants = childrenMap.get(node) || [];

    if (descendants.length === 0) {
      result.push(currentPath.join(" -> "));
      return;
    }

    for (const child of descendants) {
      dfs(child, currentPath);
    }
  }

  for (const root of roots) {
    dfs(root, []);
  }

  return result;
}
```

**Complexity:** O(V + E + output size), assuming a valid tree or forest.

**Real-world scenario:** Displaying only the complete navigation paths to the deepest categories in an e-commerce application.

## **9. How would you construct a tree from unordered relationships?**

<details><summary>Show Answer</summary>


The input order does not matter if we build a parent-to-children mapping first.

Example:

```javascript
const arr = [
  ["lion", "cat"],
  ["shark", "fish"],
  ["cat", "mammal"],
  ["fish", "animal"],
  ["mammal", "animal"]
];
```


</details>

### **Step 1: Build parent-to-children mapping**

```javascript
const childrenMap = new Map();

for (const [child, parent] of arr) {
  if (!childrenMap.has(parent)) {
    childrenMap.set(parent, []);
  }

  childrenMap.get(parent).push(child);
}
```

Result:

```plaintext
animal -> [fish, mammal]
fish   -> [shark]
mammal -> [cat]
cat    -> [lion]
```

### **Step 2: Find roots**

```javascript
const childSet = new Set(arr.map(([child]) => child));

const roots = [...childrenMap.keys()].filter(
  parent => !childSet.has(parent)
);
```

### **Step 3: Build nested tree**

```javascript
function buildTree(arr) {
  const childrenMap = new Map();
  const childSet = new Set();

  for (const [child, parent] of arr) {
    if (!childrenMap.has(parent)) {
      childrenMap.set(parent, []);
    }

    childrenMap.get(parent).push(child);
    childSet.add(child);
  }

  const roots = [...childrenMap.keys()].filter(
    parent => !childSet.has(parent)
  );

  const build = node => {
    const result = {};

    for (const child of childrenMap.get(node) || []) {
      result[child] = build(child);
    }

    return result;
  };

  return roots.map(root => ({
    [root]: build(root)
  }));
}

console.log(JSON.stringify(buildTree(arr), null, 2));
```

This works regardless of input ordering.

**Senior interview point:** Constructing the adjacency list takes O(V + E). Traversing the tree takes O(V + E), excluding serialization and any additional output processing.

## **10. How would you optimize ancestry generation for 100,000 relationships?**

<details><summary>Show Answer</summary>


First, identify the performance bottleneck.

For 100,000 relationships, I would consider:

1. Use `Map` for parent lookups.
2. Build the relationship index only once.
3. Avoid repeatedly scanning the original array.
4. Avoid unnecessary array copying.
5. Use iterative traversal for deep hierarchies.
6. Cache ancestry paths if the hierarchy is queried repeatedly and is relatively stable.
7. Use a Worker for expensive processing that would block the UI.


</details>

### **Example: Cache ancestry paths**

```javascript
function createAncestryService(arr) {
  const parentMap = new Map();

  for (const [child, parent] of arr) {
    parentMap.set(child, parent);
  }

  const cache = new Map();

  function getPath(node) {
    if (cache.has(node)) {
      return cache.get(node);
    }

    const path = [];
    const visited = new Set();

    let current = node;

    while (parentMap.has(current)) {
      if (visited.has(current)) {
        throw new Error("Cycle detected");
      }

      visited.add(current);

      path.push(current);
      current = parentMap.get(current);
    }

    path.push(current);

    path.reverse();

    const result = path.join(" -> ");
    cache.set(node, result);

    return result;
  }

  return {
    getPath
  };
}
```

Usage:

```javascript
const service = createAncestryService(arr);

console.log(service.getPath("lion"));
console.log(service.getPath("dog"));
```

**Important optimization consideration:**

The total output itself can be O(n²) for a chain of n nodes. No algorithm can generate that complete output in less than the time required to produce it.

Caching helps when the same ancestry paths are requested repeatedly, but cache invalidation is necessary when relationships change.

**Senior interview point:** Don't optimize based only on input size. Consider output size, query frequency, update frequency, and memory usage.

## **11. How would you handle duplicate relationships?**

<details><summary>Show Answer</summary>


Duplicate relationships should not create duplicate children.

Example:

```javascript
const arr = [
  ["lion", "cat"],
  ["lion", "cat"],
  ["cat", "mammal"]
];
```

We can use a `Set` for each parent's children.

```javascript
function buildChildrenMap(arr) {
  const childrenMap = new Map();

  for (const [child, parent] of arr) {
    if (!childrenMap.has(parent)) {
      childrenMap.set(parent, new Set());
    }

    childrenMap.get(parent).add(child);
  }

  return childrenMap;
}
```

Result:

```plaintext
cat -> { lion }
mammal -> { cat }
```

The duplicate is automatically removed.

However, consider:

```javascript
const arr = [
  ["lion", "cat"],
  ["lion", "animal"]
];
```

This is not an exact duplicate. It is a conflicting parent relationship if the domain requires one parent per child.

We should validate it:

```javascript
function validateRelationships(arr) {
  const parentMap = new Map();

  for (const [child, parent] of arr) {
    if (
      parentMap.has(child) &&
      parentMap.get(child) !== parent
    ) {
      throw new Error(
        `${child} has multiple different parents`
      );
    }

    parentMap.set(child, parent);
  }

  return parentMap;
}
```

**Senior interview point:** Duplicate detection and multiple-parent validation are two different requirements.


</details>

## **12. How would you update a hierarchy when a parent changes?**

<details><summary>Show Answer</summary>


Suppose the current hierarchy is:

```plaintext
animal
  |
mammal
  |
cat
  |
lion
```

Now lion's parent changes from `cat` to `mammal`.

We update the parent mapping:

```javascript
const parentMap = new Map([
  ["lion", "cat"],
  ["cat", "mammal"],
  ["mammal", "animal"]
]);

parentMap.set("lion", "mammal");
```

The resulting hierarchy becomes:

```plaintext
animal
  |
mammal
 /    \
cat   lion
```


</details>

### **Production-quality update**

We should validate the new relationship before committing it.

```javascript
function updateParent(parentMap, child, newParent) {
  if (child === newParent) {
    throw new Error("A node cannot be its own parent");
  }

  // Check whether newParent is a descendant of child.
  let current = newParent;

  while (current !== undefined) {
    if (current === child) {
      throw new Error("Update would create a cycle");
    }

    current = parentMap.get(current);
  }

  parentMap.set(child, newParent);
}
```

Usage:

```javascript
updateParent(parentMap, "lion", "mammal");
```

**Real-world scenario:** An employee changes reporting manager.

**Senior interview point:** In a real system, also consider database transactions, authorization, audit history, cache invalidation, and concurrent updates.

## **13. How would you prevent infinite rendering in a recursive React component?**

<details><summary>Show Answer</summary>


A recursive React component is valid, but it must have a termination condition.

Example:

```javascript
function TreeNode({ node }) {
  return (
    <div>
      <p>{node.name}</p>

      {node.children?.length > 0 && (
        <div>
          {node.children.map(child => (
            <TreeNode
              key={child.id}
              node={child}
            />
          ))}
        </div>
      )}
    </div>
  );
}
```

The recursion stops when a node has no children.


</details>

### **What can cause infinite recursion?**

Consider this invalid data:

```javascript
const nodeA = { id: "A", name: "A", children: [] };
const nodeB = { id: "B", name: "B", children: [nodeA] };

nodeA.children.push(nodeB);
```

Now:

```plaintext
A -> B -> A -> B -> ...
```

The component can recurse indefinitely.

### **Protect against cycles**

```javascript
function TreeNode({ node, ancestors = new Set() }) {
  if (ancestors.has(node.id)) {
    return <p>Cycle detected</p>;
  }

  const nextAncestors = new Set(ancestors);
  nextAncestors.add(node.id);

  return (
    <div>
      <p>{node.name}</p>

      {node.children?.map(child => (
        <TreeNode
          key={child.id}
          node={child}
          ancestors={nextAncestors}
        />
      ))}
    </div>
  );
}
```

**Other important React considerations:**

- Do not update state unconditionally during rendering.
- Avoid effects that update state in a way that repeatedly triggers themselves.
- Use stable keys.
- Avoid rebuilding large tree structures on every render unnecessarily.
- Consider virtualization for very large trees.

**Interview takeaway:** Recursive component rendering and infinite rendering are different problems. A recursive component terminates when the data is finite and acyclic; infinite React re-rendering usually involves repeated state updates or effects.

## **14. How would you preserve node identity when rendering duplicate category names?**

<details><summary>Show Answer</summary>


Never use the category name as a unique identifier if duplicate names are possible.

Consider:

```javascript
const categories = [
  {
    id: 101,
    name: "Electronics"
  },
  {
    id: 102,
    name: "Electronics"
  }
];
```

Both names are identical, but the nodes represent different categories.

Incorrect:

```javascript
{categories.map(category => (
  <div key={category.name}>
    {category.name}
  </div>
))}
```

Correct:

```javascript
{categories.map(category => (
  <div key={category.id}>
    {category.name}
  </div>
))}
```

**Why does this matter?**

React uses keys to identify elements between renders.

For example, if a category is removed or reordered, stable IDs help React associate the correct component with the correct data.


</details>

### **What if the API does not provide IDs?**

Generate stable IDs during data normalization, or use a composite key based on stable identifiers from the source.

```javascript
const categories = [
  {
    parentId: 10,
    categoryId: 101,
    name: "Electronics"
  },
  {
    parentId: 20,
    categoryId: 102,
    name: "Electronics"
  }
];
```

```javascript
{categories.map(category => (
  <div key={`${category.parentId}-${category.categoryId}`}>
    {category.name}
  </div>
))}
```

Avoid using array indexes as keys when items can be reordered, inserted, or deleted.

**Senior interview point:** A React key is a reconciliation identity, not a display value.

## **15. How would you represent relationships where a node can have multiple parents?**

<details><summary>Show Answer</summary>


Use an adjacency list where each node stores its children, or where each child stores multiple parents.

For example:

```plaintext
       A       B
        \     /
          C
          |
          D
```

C has two parents: A and B.


</details>

### **Parent-to-children representation**

```javascript
const graph = new Map([
  ["A", ["C"]],
  ["B", ["C"]],
  ["C", ["D"]],
  ["D", []]
]);
```

### **Child-to-parents representation**

```javascript
const parentMap = new Map([
  ["C", ["A", "B"]],
  ["D", ["C"]]
]);
```

Both representations are valid. Choose based on the queries you need to perform.

| Requirement                    | Recommended representation |
| ------------------------------ | -------------------------- |
| Find children of a node        | Parent-to-children         |
| Find parents of a node         | Child-to-parents           |
| Find all ancestry paths        | Child-to-parents           |
| Traverse descendants           | Parent-to-children         |
| Support multiple relationships | Directed graph             |

### **Example: Find all ancestry paths**

```javascript
function getAllPaths(node, parentMap) {
  const parents = parentMap.get(node) || [];

  if (parents.length === 0) {
    return [[node]];
  }

  const paths = [];

  for (const parent of parents) {
    const parentPaths = getAllPaths(parent, parentMap);

    for (const path of parentPaths) {
      paths.push([...path, node]);
    }
  }

  return paths;
}

const parentMap = new Map([
  ["C", ["A", "B"]],
  ["D", ["C"]]
]);

console.log(getAllPaths("D", parentMap));
```

Output:

```javascript
[
  ["A", "C", "D"],
  ["B", "C", "D"]
]
```

This implementation assumes the graph is acyclic. Add cycle detection before using it with arbitrary graph data.

**Important:** The number of possible paths in a graph can grow exponentially. For large graphs, consider pagination, path limits, or returning a graph representation instead of enumerating every path.

# **Final interview revision sheet**

| No. | Topic                   | Key concept                           |
| --- | ----------------------- | ------------------------------------- |
| 1   | Map vs Object           | Key-value storage                     |
| 2   | Tree vs Graph           | Hierarchical vs general relationships |
| 3   | Cycle detection         | DFS + three states                    |
| 4   | Multiple parents        | Adjacency list                        |
| 5   | Stack overflow          | Iterative DFS                         |
| 6   | Root node               | Parent set minus child set            |
| 7   | Lowest Common Ancestor  | Ancestor lookup                       |
| 8   | Leaf paths              | DFS + no children                     |
| 9   | Unordered relationships | Build adjacency list first            |
| 10  | Performance             | Caching and output complexity         |
| 11  | Duplicates              | Set + validation                      |
| 12  | Parent updates          | Cycle validation                      |
| 13  | React recursion         | Termination condition                 |
| 14  | React identity          | Stable unique keys                    |
| 15  | Multiple parents        | Directed graph                        |

## **Five particularly important follow-up coding challenges**

For senior JavaScript interviews, I recommend practising these implementations without looking at the solutions:

1. Implement cycle detection for a directed graph.
2. Find the lowest common ancestor of two nodes.
3. Convert a flat array into a nested tree, regardless of input order.
4. Return all possible paths when a node has multiple parents.
5. Implement an iterative DFS and BFS traversal.

These five challenges cover a large part of the underlying graph and tree concepts tested in senior JavaScript interviews.

# **5 Advanced JavaScript Coding Challenges: Trees and Graphs**

These are important senior JavaScript interview problems. For each one, we'll cover:

- Problem statement
- Approach and logic
- JavaScript implementation
- Dry run
- Time and space complexity
- Real-world application

# **1. Implement cycle detection for a directed graph**

## **Problem statement**

Given a directed graph, determine whether it contains a cycle.

**Input:**

```javascript
const graph = new Map([
  ["A", ["B"]],
  ["B", ["C"]],
  ["C", ["D"]],
  ["D", ["A"]]
]);
```

<details><summary>Show Output</summary>


```javascript
true
```

Because the graph contains:

```plaintext
A -> B -> C -> D
^           |
|___________|
```


</details>

## **Approach: DFS with three states**

We maintain three states for every node:

| State | Meaning              |
| ----- | -------------------- |
| 0     | Not visited          |
| 1     | Currently visiting   |
| 2     | Completely processed |

**Main logic:**

- If we encounter an unvisited node, start DFS.
- Mark it as visiting.
- Explore its neighbors.
- If we encounter a visiting node, a cycle exists.
- Once all neighbors are processed, mark the node as processed.

## **Implementation**

```javascript
function hasCycle(graph) {
  const visited = new Map();

  function dfs(node) {
    const state = visited.get(node) || 0;

    // Node is currently in the DFS path
    if (state === 1) {
      return true;
    }

    // Node has already been completely processed
    if (state === 2) {
      return false;
    }

    // Mark as visiting
    visited.set(node, 1);

    for (const neighbor of graph.get(node) || []) {
      if (dfs(neighbor)) {
        return true;
      }
    }

    // Mark as completely processed
    visited.set(node, 2);

    return false;
  }

  // Check every component, including disconnected ones
  for (const node of graph.keys()) {
    if (dfs(node)) {
      return true;
    }
  }

  return false;
}

const graph = new Map([
  ["A", ["B"]],
  ["B", ["C"]],
  ["C", ["D"]],
  ["D", ["A"]]
]);

console.log(hasCycle(graph)); // true
```

## **Dry run**

```plaintext
A -> B -> C -> D -> A

Visit A: state = 1
Visit B: state = 1
Visit C: state = 1
Visit D: state = 1

D reaches A.

A is already in state 1.

Cycle detected!
```

Now consider an acyclic graph:

```javascript
const graph = new Map([
  ["A", ["B", "C"]],
  ["B", ["D"]],
  ["C", ["D"]],
  ["D", []]
]);

console.log(hasCycle(graph)); // false
```

Notice that D has two incoming paths. That does not make a cycle. This is why the distinction between visiting and completely processed is important.

**Complexity:**

- Time: O(V + E)
- Space: O(V), including the DFS recursion stack.

**Interview follow-up:** How would you implement cycle detection without recursion? You can use an explicit stack with entry/exit states or use Kahn's topological sorting algorithm.

# **2. Find the Lowest Common Ancestor of two nodes**

## **Problem statement**

Given a binary tree, find the lowest common ancestor of two nodes.

Consider:

```plaintext
             A
           /   \
          B     C
         / \   / \
        D   E F   G
       /
      H
```

Examples:

| Input nodes | LCA |
| ----------- | --- |
| H, E        | B   |
| H, F        | A   |
| D, H        | D   |
| F, G        | C   |

The Lowest Common Ancestor is the deepest node that is an ancestor of both nodes.

## **Approach**

For a binary tree:

1. If the current node is null, return null.
2. If the current node matches either target, return it.
3. Search the left subtree.
4. Search the right subtree.
5. If both searches return a node, the current node is the LCA.
6. Otherwise, return whichever side contains a target.

## **Implementation**

```javascript
function lowestCommonAncestor(root, p, q) {
  if (root === null) {
    return null;
  }

  if (root === p || root === q) {
    return root;
  }

  const left = lowestCommonAncestor(root.left, p, q);
  const right = lowestCommonAncestor(root.right, p, q);

  if (left && right) {
    return root;
  }

  return left || right;
}
```

### **Create a sample tree**

```javascript
const H = { value: "H", left: null, right: null };
const D = { value: "D", left: H, right: null };
const E = { value: "E", left: null, right: null };
const F = { value: "F", left: null, right: null };
const G = { value: "G", left: null, right: null };

const B = { value: "B", left: D, right: E };
const C = { value: "C", left: F, right: G };

const A = { value: "A", left: B, right: C };

console.log(
  lowestCommonAncestor(A, H, E).value
); // B

console.log(
  lowestCommonAncestor(A, H, F).value
); // A
```

### **Dry run: Find LCA of H and E**

```plaintext
              A
            /   \
           B     C
          / \
         D   E
        /
       H
```

- At A, search left and right.
- In the left subtree, B finds H and E.
- Both targets are found under B.
- Therefore, B is the LCA.
- The right subtree does not contain either target.

Result:

```plaintext
B
```

**Complexity:**

- Time: O(n), where n is the number of nodes.
- Space: O(h), where h is the tree height due to recursion.

**Important production consideration:** This implementation assumes both target nodes exist in the tree. If either node might be missing, add a validation step or return both a candidate and a found-node count.

### **Follow-up: LCA using a parent map**

For a general tree with one parent per node, we can use the parent mapping approach from the previous problem.

```javascript
function findLCA(parentMap, p, q) {
  const ancestors = new Set();

  let current = p;

  while (current !== undefined) {
    ancestors.add(current);
    current = parentMap.get(current);
  }

  current = q;

  while (current !== undefined) {
    if (ancestors.has(current)) {
      return current;
    }

    current = parentMap.get(current);
  }

  return null;
}
```

# **3. Convert a flat array into a nested tree regardless of input order**

## **Problem statement**

Convert a flat parent-child relationship array into a nested tree.

**Input:**

```javascript
const arr = [
  ["lion", "cat"],
  ["shark", "fish"],
  ["cat", "mammal"],
  ["fish", "animal"],
  ["mammal", "animal"],
  ["dog", "mammal"]
];
```

Remember:

```plaintext
[child, parent]
```

<details><summary>Show Expected Output</summary>


```json
[
  {
    "animal": {
      "fish": {
        "shark": {}
      },
      "mammal": {
        "cat": {
          "lion": {}
        },
        "dog": {}
      }
    }
  }
]
```


</details>

## **Approach**

We can solve this in three steps:

1. Build a parent-to-children mapping.
2. Identify root nodes.
3. Recursively construct the nested object.

## **Implementation**

```javascript
function buildTree(arr) {
  const childrenMap = new Map();
  const childSet = new Set();

  // Step 1: Build parent -> children mapping
  for (const [child, parent] of arr) {
    if (!childrenMap.has(parent)) {
      childrenMap.set(parent, []);
    }

    if (!childrenMap.has(child)) {
      childrenMap.set(child, []);
    }

    childrenMap.get(parent).push(child);
    childSet.add(child);
  }

  // Step 2: Identify root nodes
  const roots = [...childrenMap.keys()].filter(
    node => !childSet.has(node)
  );

  // Step 3: Build nested tree
  function buildChildren(node) {
    const result = {};

    for (const child of childrenMap.get(node) || []) {
      result[child] = buildChildren(child);
    }

    return result;
  }

  return roots.map(root => ({
    [root]: buildChildren(root)
  }));
}

const arr = [
  ["lion", "cat"],
  ["shark", "fish"],
  ["cat", "mammal"],
  ["fish", "animal"],
  ["mammal", "animal"],
  ["dog", "mammal"]
];

console.log(JSON.stringify(buildTree(arr), null, 2));
```

## **Dry run**

After building the mapping:

```plaintext
animal -> [fish, mammal]
fish   -> [shark]
mammal -> [cat, dog]
cat    -> [lion]
lion   -> []
shark  -> []
dog    -> []
```

Root identification:

```plaintext
All parents: animal, fish, mammal, cat

All children: lion, shark, cat, fish, mammal, dog

Root: animal
```

Then DFS constructs the tree.

**Complexity:**

- Build mapping: O(n)
- Find roots: O(n)
- Construct tree: O(n)
- Total: O(n), excluding JSON serialization.

**Important:** This implementation assumes one parent per child, no cycles, and no conflicting relationships. For untrusted API data, validate cycles and duplicate/conflicting parents before constructing the tree.

# **4. Return all possible paths when a node has multiple parents**

## **Problem statement**

A node can have more than one parent.

Input:

```javascript
const parentMap = new Map([
  ["C", ["A", "B"]],
  ["D", ["C"]],
  ["E", ["A", "B"]]
]);
```

Graph:

```plaintext
      A       B
       \     /
         C
         |
         D

      A       B
       \     /
         E
```

Find all possible ancestry paths for node D.

Expected output:

```javascript
[
  ["A", "C", "D"],
  ["B", "C", "D"]
]
```

## **Approach**

1. Start from the target node.
2. Find its parents.
3. Recursively find each parent's ancestry paths.
4. Append the current node to every returned path.
5. Return all possible paths.

## **Implementation with cycle detection**

```javascript
function getAllPaths(node, parentMap, visiting = new Set()) {
  if (visiting.has(node)) {
    throw new Error(`Cycle detected at ${node}`);
  }

  const parents = parentMap.get(node) || [];

  // No parents: this is a root
  if (parents.length === 0) {
    return [[node]];
  }

  // Copy the current recursion path
  const nextVisiting = new Set(visiting);
  nextVisiting.add(node);

  const result = [];

  for (const parent of parents) {
    const parentPaths = getAllPaths(
      parent,
      parentMap,
      nextVisiting
    );

    for (const path of parentPaths) {
      result.push([...path, node]);
    }
  }

  return result;
}

const parentMap = new Map([
  ["C", ["A", "B"]],
  ["D", ["C"]],
  ["E", ["A", "B"]]
]);

console.log(getAllPaths("D", parentMap));
```

Output:

```javascript
[
  ["A", "C", "D"],
  ["B", "C", "D"]
]
```

### **Dry run**

```plaintext
getAllPaths("D")
       |
       v
Parents = ["C"]
       |
       v
getAllPaths("C")
       |
       v
Parents = ["A", "B"]
       |
       +----------------+
       |                |
       v                v
 getAllPaths("A")  getAllPaths("B")
       |                |
       v                v
      [A]              [B]
       |                |
       v                v
    [A,C]             [B,C]
       |                |
       +-------+--------+
               |
               v
             [A,C,D]
             [B,C,D]
```

**Complexity:**

The complexity depends on the number of possible paths.

- Traversal: proportional to the graph explored.
- Output storage: O(P × L), where P is the number of paths and L is the average path length.
- Worst case: the number of paths can be exponential.

### **Senior-level optimization**

If the graph has many shared ancestors, use memoization to cache ancestry paths for each node.

However, remember:

- Memoization reduces repeated computation.
- It does not eliminate the cost of generating every output path.
- Cycles must still be detected.
- Cache invalidation is needed if relationships change.

# **5. Implement iterative DFS and BFS traversal**

This is a very common senior JavaScript interview question.

Given this graph:

```javascript
const graph = new Map([
  ["A", ["B", "C"]],
  ["B", ["D", "E"]],
  ["C", ["F"]],
  ["D", []],
  ["E", []],
  ["F", []]
]);
```

Graph structure:

```plaintext
          A
         / \
        B   C
       / \   \
      D   E   F
```

We need to implement:

- DFS: Depth-First Search.
- BFS: Breadth-First Search.

## **A. Iterative DFS**

DFS explores one branch as deeply as possible before backtracking.

Expected output:

```plaintext
A B D E C F
```

### **Implementation**

```javascript
function DFS(graph, start) {
  const visited = new Set();
  const stack = [start];
  const result = [];

  while (stack.length > 0) {
    const node = stack.pop();

    if (visited.has(node)) {
      continue;
    }

    visited.add(node);
    result.push(node);

    const neighbors = graph.get(node) || [];

    // Reverse to preserve left-to-right order
    for (let i = neighbors.length - 1; i >= 0; i--) {
      if (!visited.has(neighbors[i])) {
        stack.push(neighbors[i]);
      }
    }
  }

  return result;
}

console.log(DFS(graph, "A"));
// ["A", "B", "D", "E", "C", "F"]
```

### **Dry run**

| Step | Stack   | Visited          |
| ---- | ------- | ---------------- |
| 1    | A       | A                |
| 2    | C, B    | A, B             |
| 3    | C, E, D | A, B, D          |
| 4    | C, E    | A, B, D, E       |
| 5    | F       | A, B, D, E, C    |
| 6    | Empty   | A, B, D, E, C, F |

**Why reverse the neighbors?**

Because a stack follows LIFO (Last In, First Out).

If we push B and then C, C is processed first. Reversing the insertion order preserves the expected left-to-right traversal.

## **B. Iterative BFS**

BFS explores nodes level by level.

Expected output:

```plaintext
A B C D E F
```

### **Implementation**

```javascript
function BFS(graph, start) {
  const visited = new Set([start]);
  const queue = [start];
  const result = [];

  let head = 0;

  while (head < queue.length) {
    const node = queue[head++];

    result.push(node);

    for (const neighbor of graph.get(node) || []) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push(neighbor);
      }
    }
  }

  return result;
}

console.log(BFS(graph, "A"));
// ["A", "B", "C", "D", "E", "F"]
```

### **Dry run**

| Step | Queue   | Visited          |
| ---- | ------- | ---------------- |
| 1    | A       | A                |
| 2    | B, C    | A, B, C          |
| 3    | C, D, E | A, B, C, D, E    |
| 4    | D, E, F | A, B, C, D, E, F |
| 5    | E, F    | A, B, C, D, E, F |
| 6    | F       | A, B, C, D, E, F |
| 7    | Empty   | A, B, C, D, E, F |

**Why use **`head`** instead of **`shift()`**?**

`Array.shift()` moves the remaining elements to lower indexes and can require O(n) work.

Using a head pointer avoids repeatedly shifting the queue.

## **DFS vs BFS comparison**

| Feature        | DFS                                   | BFS                                  |
| -------------- | ------------------------------------- | ------------------------------------ |
| Full form      | Depth-First Search                    | Breadth-First Search                 |
| Data structure | Stack                                 | Queue                                |
| Traversal      | Deep first                            | Level by level                       |
| Shortest path  | Not guaranteed                        | Guaranteed for unweighted graphs     |
| Memory         | Depends on depth/frontier             | Can be large for wide graphs         |
| Common use     | Cycle detection, dependency traversal | Shortest path, level-order traversal |

Both iterative implementations have:

- Time complexity: O(V + E)
- Space complexity: O(V)

For disconnected graphs, start a traversal from each unvisited node to visit every component.

# **Final revision: Which algorithm should you use?**

| Interview requirement                     | Algorithm             |
| ----------------------------------------- | --------------------- |
| Detect circular dependency                | DFS with three states |
| Find common ancestor                      | LCA                   |
| Build hierarchy from unordered data       | Adjacency list + DFS  |
| Find every ancestry path                  | DFS + backtracking    |
| Traverse deeply nested data               | Iterative DFS         |
| Find shortest path in an unweighted graph | BFS                   |
| Find nodes level by level                 | BFS                   |
| Avoid repeated ancestry computation       | Memoization           |

## **Test yourself: Senior interview practice**

Try answering these five additional questions without looking at the solutions above.

**Knowledge check**

5/5 answered

**1. A graph contains 100,000 nodes and 300,000 edges. What is the time complexity of DFS?**

O(V × E)

O(V + E)

O(V²)

O(E²)

**Correct**

DFS visits each vertex and examines each edge a bounded number of times: O(V + E).

**2. Why does BFS find the shortest path in an unweighted graph?**

It uses recursion

It sorts the nodes

It explores nodes level by level

It visits the deepest node first

**Incorrect — It explores nodes level by level**

BFS discovers nodes in increasing number of edges from the start node.

**3. In directed cycle detection, why do we need a visiting state?**

To sort nodes

To detect a back edge to the current DFS path

To count all edges

To find leaf nodes

**Incorrect — To detect a back edge to the current DFS path**

An edge to a currently visiting node indicates a directed cycle.

**4. What is the main risk of generating all possible paths in a graph?**

Exponential path count

Map keys cannot be strings

DFS cannot use arrays

BFS always misses paths

**Incorrect — Exponential path count**

A directed acyclic graph can still contain exponentially many distinct paths.

**5. Why mark BFS nodes visited when adding them to the queue?**

To sort the queue

To prevent duplicate enqueues

To make the graph directed

To reduce the number of vertices

**Incorrect — To prevent duplicate enqueues**

Marking on enqueue prevents the same node being added repeatedly from different neighbors.

Check answers

## **Score: 1/5**

Try again

**My recommendation for interview preparation:** Practise implementing DFS, BFS, cycle detection, LCA, and tree construction from memory. Focus especially on explaining why the data structure is chosen, how edge cases are handled, and how complexity changes with the number of possible paths.
