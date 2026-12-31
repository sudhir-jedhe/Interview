# Implement Topological Sort (Directed Acyclic Graph)

### 288. Implement Topological Sort (Directed Acyclic Graph)

Determines a valid linear execution order for dependencies, detecting cycles if present.

```javascript
function topologicalSort(numNodes, edges) {
  const inDegree = new Array(numNodes).fill(0);
  const graph = new Map();

  for (let i = 0; i < numNodes; i++) {
    graph.set(i, []);
  }

  for (const [from, to] of edges) {
    graph.get(from).push(to);
    inDegree[to]++;
  }

  const queue = [];
  for (let i = 0; i < numNodes; i++) {
    if (inDegree[i] === 0) queue.push(i);
  }

  const order = [];
  while (queue.length > 0) {
    const node = queue.shift();
    order.push(node);

    for (const neighbor of graph.get(node)) {
      inDegree[neighbor]--;
      if (inDegree[neighbor] === 0) {
        queue.push(neighbor);
      }
    }
  }

  return order.length === numNodes ? order : []; // Empty array if cycle detected
}

```

---

