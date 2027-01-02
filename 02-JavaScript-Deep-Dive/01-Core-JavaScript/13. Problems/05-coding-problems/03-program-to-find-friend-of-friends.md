Your improved implementation uses the correct graph-traversal idea: **DFS (Depth-First Search) + Set**.

However, there are a few important improvements worth making for a senior JavaScript interview.

## **1. Problem Statement**

Given a mapping of people to their direct friends, find all reachable friends of a starting person.

- Include direct and indirect friends.
- Avoid duplicates.
- Prevent infinite recursion when circular friendships exist.
- Do not include the starting person in the result.

## **2. Input**

```javascript
const friendshipGraph = {
  a: ["b", "c"],
  b: ["d", "g"],
  d: ["p", "q"],
  c: ["d", "e"],
  l: ["x", "y"],
};

findAllFriends(friendshipGraph, "a");
```

## **3. Output**

```javascript
["b", "d", "p", "q", "g", "c", "e"];
```

The exact order depends on the traversal strategy.

## **4. Your implementation: Important observation**

Your code works for the given example and handles cycles because it marks friends as visited before recursively visiting them.

However, consider this mapping:

```javascript
const friendshipGraph = {
  a: ["b"],
  b: ["a", "c"],
  c: ["d"],
};
```

Starting from `a`:

- Visit `b`.
- Visit `a`, but `a` is already in `seen`? No, because the initial person was never added.
- Add `a` to the result.
- Continue traversing.

Your implementation can therefore incorrectly include the starting person when a cycle leads back to it.

## **5. Improved optimized solution (DFS)**

```javascript
function findAllFriends(friendshipGraph, startingPerson) {
  const visitedPeople = new Set([startingPerson]);
  const reachableFriends = [];

  function exploreFriends(currentPerson) {
    const directFriends = friendshipGraph[currentPerson] ?? [];

    for (const friend of directFriends) {
      if (visitedPeople.has(friend)) continue;

      visitedPeople.add(friend);
      reachableFriends.push(friend);

      exploreFriends(friend);
    }
  }

  exploreFriends(startingPerson);

  return reachableFriends;
}
```

### **Dry run**

Input:

```javascript
const friendshipGraph = {
  a: ["b", "c"],
  b: ["d", "g"],
  d: ["p", "q"],
  c: ["d", "e"],
};
```

Starting person: `a`

| Step | Current person | Friend | Action         |
| ---- | -------------- | ------ | -------------- |
| 1    | a              | b      | Visit b        |
| 2    | b              | d      | Visit d        |
| 3    | d              | p      | Visit p        |
| 4    | d              | q      | Visit q        |
| 5    | b              | g      | Visit g        |
| 6    | a              | c      | Visit c        |
| 7    | c              | d      | Skip (visited) |
| 8    | c              | e      | Visit e        |

Result:

```javascript
["b", "d", "p", "q", "g", "c", "e"];
```

## **6. Alternative: BFS (Breadth-First Search)**

If you want friends grouped by their distance from the starting person, use BFS.

```javascript
function findAllFriendsBFS(friendshipGraph, startingPerson) {
  const visitedPeople = new Set([startingPerson]);
  const personQueue = [startingPerson];
  const reachableFriends = [];

  let queueIndex = 0;

  while (queueIndex < personQueue.length) {
    const currentPerson = personQueue[queueIndex++];

    for (const friend of friendshipGraph[currentPerson] ?? []) {
      if (visitedPeople.has(friend)) continue;

      visitedPeople.add(friend);
      reachableFriends.push(friend);
      personQueue.push(friend);
    }
  }

  return reachableFriends;
}
```

For the previous example:

```javascript
["b", "c", "d", "g", "e", "p", "q"];
```

## **7. DFS vs BFS**

| Feature             | DFS               | BFS                        |
| ------------------- | ----------------- | -------------------------- |
| Data structure      | Recursion / Stack | Queue                      |
| Traversal           | Deep first        | Level by level             |
| Shortest path       | Not guaranteed    | Yes, for unweighted graphs |
| Memory              | Depends on depth  | Depends on frontier size   |
| Circular references | Set               | Set                        |

## **8. Complexity**

Let:

- V = number of reachable people.
- E = number of friendship connections examined.

| Complexity | DFS      | BFS      |
| ---------- | -------- | -------- |
| Time       | O(V + E) | O(V + E) |
| Space      | O(V)     | O(V)     |

The recursive DFS can also use O(V) call-stack space in the worst case.

## **9. Senior-level interview follow-up questions**

1. How would you implement DFS without recursion?
2. How would you find the shortest friendship path between two people?
3. How would you find mutual friends between two people?
4. How would you find friends within exactly two degrees of separation?
5. How would you handle millions of users and friendship connections?
6. How would you detect cycles in a directed friendship graph?
7. How would you return the friendship path instead of just the friend list?

**My recommendation:** Use the improved DFS implementation for this problem. The most important correction is initializing `visitedPeople` with the starting person. This prevents cycles from adding the original person to the result.

# **Graph / Friendship Problems – 7 Interview Questions**

We'll use the same friendship graph for all seven problems.

## **Common input**

```javascript
const friendshipGraph = {
  a: ["b", "c"],
  b: ["a", "d", "g"],
  c: ["a", "d", "e"],
  d: ["b", "c", "p", "q"],
  e: ["c"],
  g: ["b"],
  p: ["d"],
  q: ["d"],
};
```

This is an **undirected graph**: if `a` is friends with `b`, then `b` is also friends with `a`.

## **1. How would you implement DFS without recursion?**

Use an explicit **stack** instead of the JavaScript call stack.

### **Solution: Iterative DFS**

```javascript
function findFriendsIterativeDFS(friendshipGraph, startingPerson) {
  const visitedPeople = new Set([startingPerson]);
  const reachableFriends = [];
  const personStack = [startingPerson];

  while (personStack.length > 0) {
    const currentPerson = personStack.pop();

    for (const friend of friendshipGraph[currentPerson] ?? []) {
      if (visitedPeople.has(friend)) continue;

      visitedPeople.add(friend);
      reachableFriends.push(friend);
      personStack.push(friend);
    }
  }

  return reachableFriends;
}

console.log(findFriendsIterativeDFS(friendshipGraph, "a"));
```

### **How it works**

1. Push the starting person onto the stack.
2. Pop one person.
3. Visit their unvisited friends.
4. Push those friends onto the stack.
5. Continue until the stack is empty.

**Important:** Mark nodes as visited when pushing them, not when popping them. This prevents duplicate stack entries.

Complexity:

- Time: O(V + E)
- Space: O(V)

Where V is the number of reachable people and E is the number of connections examined.

## **2. How would you find the shortest friendship path between two people?**

Use **BFS (Breadth-First Search)**.

BFS finds the shortest path in an unweighted graph because it explores nodes level by level.

### **Problem**

Find the shortest path from `a` to `q`.

### **Solution**

```javascript
function findShortestFriendshipPath(friendshipGraph, startPerson, targetPerson) {
  if (startPerson === targetPerson) return [startPerson];

  const visitedPeople = new Set([startPerson]);
  const personQueue = [startPerson];

  const parentByPerson = new Map();
  let queueIndex = 0;

  while (queueIndex < personQueue.length) {
    const currentPerson = personQueue[queueIndex++];

    for (const friend of friendshipGraph[currentPerson] ?? []) {
      if (visitedPeople.has(friend)) continue;

      visitedPeople.add(friend);
      parentByPerson.set(friend, currentPerson);

      if (friend === targetPerson) {
        const shortestPath = [];
        let pathPerson = targetPerson;

        while (pathPerson !== undefined) {
          shortestPath.push(pathPerson);
          pathPerson = parentByPerson.get(pathPerson);
        }

        return shortestPath.reverse();
      }

      personQueue.push(friend);
    }
  }

  return null;
}

console.log(findShortestFriendshipPath(friendshipGraph, "a", "q"));
```

Output:

```javascript
["a", "b", "d", "q"];
```

### **Why use a parent Map?**

Instead of storing the entire path in every queue entry, we store only the previous node.

For example:

```javascript
parentByPerson = new Map([
  ["b", "a"],
  ["d", "b"],
  ["q", "d"],
]);
```

We reconstruct the path by walking backward from the target.

Complexity:

- Time: O(V + E)
- Space: O(V)

## **3. How would you find mutual friends between two people?**

Mutual friends are the intersection of two people's direct friend lists.

### **Solution: Set**

```javascript
function findMutualFriends(friendshipGraph, firstPerson, secondPerson) {
  const firstPersonFriends = new Set(friendshipGraph[firstPerson] ?? []);
  const secondPersonFriends = friendshipGraph[secondPerson] ?? [];

  return secondPersonFriends.filter((friend) => firstPersonFriends.has(friend));
}

console.log(findMutualFriends(friendshipGraph, "b", "c"));
```

Output:

```javascript
["d"];
```

### **Explanation**

- Friends of `b`: `a`, `d`, `g`
- Friends of `c`: `a`, `d`, `e`
- Mutual friends: `a`, `d`

Correction: the output above should actually be:

```javascript
["a", "d"];
```

Complexity:

- Time: O(F1 + F2)
- Space: O(F1)

Where F1 and F2 are the numbers of direct friends.

## **4. How would you find friends within exactly two degrees of separation?**

Interpretation:

- 0 degrees: the starting person.
- 1 degree: direct friends.
- 2 degrees: friends of direct friends, excluding the starting person and direct friends.

### **Solution: BFS with levels**

```javascript
function findFriendsAtExactlyTwoDegrees(friendshipGraph, startingPerson) {
  const visitedPeople = new Set([startingPerson]);
  let currentLevelPeople = [startingPerson];

  for (let degreeLevel = 1; degreeLevel <= 2; degreeLevel++) {
    const nextLevelPeople = [];

    for (const person of currentLevelPeople) {
      for (const friend of friendshipGraph[person] ?? []) {
        if (visitedPeople.has(friend)) continue;

        visitedPeople.add(friend);
        nextLevelPeople.push(friend);
      }
    }

    currentLevelPeople = nextLevelPeople;
  }

  return currentLevelPeople;
}

console.log(findFriendsAtExactlyTwoDegrees(friendshipGraph, "a"));
```

Output:

```javascript
["d", "g", "e"];
```

### **Why does this work?**

0 degrees

**a**

1 degree

**b, c**

2 degrees

**d, g, e**

Complexity:

- Time: O(V + E) for the explored levels.
- Space: O(V).

## **5. How would you handle millions of users and friendship connections?**

For millions of users, the algorithm matters, but **data structures, storage, and query strategy** matter just as much.

### **A. Use an adjacency list**

Avoid an adjacency matrix.

```javascript
const friendshipAdjacencyList = new Map([
  ["a", new Set(["b", "c"])],
  ["b", new Set(["a", "d", "g"])],
  ["c", new Set(["a", "d", "e"])],
]);
```

Why?

| Structure        | Space complexity | Suitable for         |
| ---------------- | ---------------- | -------------------- |
| Adjacency matrix | O(V²)            | Small, dense graphs  |
| Adjacency list   | O(V + E)         | Large, sparse graphs |

Most social networks are sparse compared with a fully connected graph, so adjacency lists are generally more practical.

### **B. Use pagination and bounded traversal**

Don't load millions of users' connections into browser memory.

For example, retrieve a limited number of connections at a time:

```javascript
async function fetchUserFriends(userId, paginationCursor, pageLimit = 100) {
  // Illustrative API call
  return api.get(`/users/${userId}/friends`, {
    params: { cursor: paginationCursor, limit: pageLimit },
  });
}
```

### **C. Optimize shortest-path searches**

For large graphs, consider:

- **Bidirectional BFS:** Search from both the start and target, stopping when the searches meet. Often reduces the explored search area.
- **Caching:** Cache frequently requested friend lists or paths, with appropriate invalidation.
- **Database indexing:** Index user IDs and relationship IDs.
- **Graph databases:** Consider graph-oriented storage when relationship traversal is a core workload.
- **Background processing:** Run expensive graph queries asynchronously rather than blocking an HTTP request.

### **D. Production architecture**

**React application**

**API / Backend service**

**Graph storage**

Users and relationships

**Cache**

Frequently accessed data

**Background workers**

Large traversals and analytics

**Senior interview point:** Never assume a request to find all reachable users should traverse the entire network. Define a maximum depth, result limit, timeout, and authorization rules.

## **6. How would you detect cycles in a directed friendship graph?**

For a directed graph, use **DFS with three visitation states**.

- `0` = Unvisited
- `1` = Visiting (currently in recursion stack)
- `2` = Visited (fully processed)

A cycle exists when DFS encounters a node that is currently `Visiting`.

### **Solution**

```javascript
function hasDirectedCycle(friendshipGraph) {
  const visitationState = new Map();

  function detectCycleFromPerson(person) {
    visitationState.set(person, 1); // Visiting

    for (const connectedPerson of friendshipGraph[person] ?? []) {
      const connectedPersonState = visitationState.get(connectedPerson) ?? 0;

      if (connectedPersonState === 1) {
        return true; // Back edge: cycle found
      }

      if (connectedPersonState === 0 && detectCycleFromPerson(connectedPerson)) {
        return true;
      }
    }

    visitationState.set(person, 2); // Fully visited
    return false;
  }

  for (const person of Object.keys(friendshipGraph)) {
    if ((visitationState.get(person) ?? 0) === 0 && detectCycleFromPerson(person)) {
      return true;
    }
  }

  return false;
}
```

### **Example 1: Cycle exists**

```javascript
const cyclicFriendshipGraph = {
  a: ["b"],
  b: ["c"],
  c: ["a"],
};

console.log(hasDirectedCycle(cyclicFriendshipGraph)); // true
```

Graph:

```plaintext
a → b → c
↑       |
└───────┘
```

### **Example 2: No cycle**

```javascript
const acyclicFriendshipGraph = {
  a: ["b", "c"],
  b: ["d"],
  c: ["d"],
  d: [],
};

console.log(hasDirectedCycle(acyclicFriendshipGraph)); // false
```

### **Why three states?**

A simple `visitedPeople` Set is not enough to distinguish between:

- A node currently being explored.
- A node explored completely.

Only an edge to a currently active node indicates a directed cycle.

**Complexity:**

- Time: O(V + E)
- Space: O(V), including the recursion stack.

For very deep graphs, use iterative DFS or Kahn's topological-sort algorithm to avoid call-stack overflow.

**Important distinction:** In an undirected friendship graph, the edge back to the parent is normal, not a cycle. Undirected cycle detection must ignore the parent edge.

## **7. How would you return the friendship path instead of just the friend list?**

There are two common interpretations:

1. Return any valid path between two people.
2. Return the shortest path between two people.

BFS is preferable when you need the shortest path in an unweighted graph.

### **Solution A: DFS – Return any valid path**

```javascript
function findFriendshipPathDFS(friendshipGraph, startPerson, targetPerson) {
  const visitedPeople = new Set();
  const currentPath = [];

  function explorePath(currentPerson) {
    visitedPeople.add(currentPerson);
    currentPath.push(currentPerson);

    if (currentPerson === targetPerson) {
      return true;
    }

    for (const friend of friendshipGraph[currentPerson] ?? []) {
      if (visitedPeople.has(friend)) continue;

      if (explorePath(friend)) {
        return true;
      }
    }

    currentPath.pop(); // Backtrack
    return false;
  }

  return explorePath(startPerson) ? currentPath : null;
}

console.log(findFriendshipPathDFS(friendshipGraph, "a", "q"));
```

Possible output:

```javascript
["a", "b", "d", "q"];
```

### **How backtracking works**

- Add the current person to the path.
- Explore their friends.
- If a route fails, remove that person with `currentPath.pop()`.
- If the target is found, preserve the successful path.

### **Solution B: BFS – Return the shortest path**

This is the same parent-map technique from Question 2.

```javascript
function findShortestPath(friendshipGraph, startPerson, targetPerson) {
  const personQueue = [startPerson];
  const visitedPeople = new Set([startPerson]);
  const parentByPerson = new Map();

  let queueIndex = 0;

  while (queueIndex < personQueue.length) {
    const currentPerson = personQueue[queueIndex++];

    if (currentPerson === targetPerson) {
      const shortestPath = [];

      for (
        let pathPerson = targetPerson;
        pathPerson !== undefined;
        pathPerson = parentByPerson.get(pathPerson)
      ) {
        shortestPath.push(pathPerson);
      }

      return shortestPath.reverse();
    }

    for (const friend of friendshipGraph[currentPerson] ?? []) {
      if (visitedPeople.has(friend)) continue;

      visitedPeople.add(friend);
      parentByPerson.set(friend, currentPerson);
      personQueue.push(friend);
    }
  }

  return null;
}

console.log(findShortestPath(friendshipGraph, "a", "q"));
```

Output:

```javascript
["a", "b", "d", "q"];
```

Complexity:

| Approach | Time     | Space | Guarantee      |
| -------- | -------- | ----- | -------------- |
| DFS      | O(V + E) | O(V)  | Any valid path |
| BFS      | O(V + E) | O(V)  | Shortest path  |

## **Final interview revision**

| Question                    | Best algorithm / technique                   |
| --------------------------- | -------------------------------------------- |
| 1. DFS without recursion    | Stack                                        |
| 2. Shortest friendship path | BFS + parent Map                             |
| 3. Mutual friends           | Set intersection                             |
| 4. Exactly two degrees      | BFS + level tracking                         |
| 5. Millions of users        | Adjacency list + bounded traversal + caching |
| 6. Directed cycle detection | DFS + three states                           |
| 7. Return friendship path   | DFS with backtracking or BFS                 |

### **Important follow-up concepts**

Make sure you understand these distinctions:

- **DFS vs BFS:** DFS explores deeply; BFS explores level by level.
- **Visited Set vs parent Map:** Visited prevents repeated exploration; parent reconstructs paths.
- **Directed vs undirected cycles:** Their detection rules differ.
- **Any path vs shortest path:** DFS can find any path; BFS finds the shortest path in an unweighted graph.
- **Graph traversal vs production graph querying:** An O(V + E) algorithm can still be impractical if V and E are enormous.

These seven questions cover the core graph concepts frequently tested in JavaScript DSA interviews.
