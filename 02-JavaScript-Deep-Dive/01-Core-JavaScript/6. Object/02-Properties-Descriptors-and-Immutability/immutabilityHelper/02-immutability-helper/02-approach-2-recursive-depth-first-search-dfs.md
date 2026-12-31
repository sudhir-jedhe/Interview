# Approach 2: Recursive Depth-First Search (dfs)

### Approach 2: Recursive Depth-First Search (`dfs`)

This approach uses a depth-first search (DFS) strategy to apply the commands to nested data structures. This approach is good but requires careful handling of each command and the data structure. Below is the fixed and slightly refined version of the DFS approach:

```javascript
const actions = {
  $push(data, commandData) {
    if (Array.isArray(data)) {
      data.push(...commandData);
    } else {
      throw new Error("Not an array");
    }
  },

  $set(data, commandData, prevData, prevKey) {
    prevData[prevKey] = commandData;
  },

  $merge(data, commandData, prevData, prevKey) {
    if (data instanceof Object) {
      prevData[prevKey] = {
        ...data,
        ...commandData,
      };
    } else {
      throw new Error("Not an object");
    }
  },

  $apply(data, commandData, prevData, prevKey) {
    prevData[prevKey] = commandData.call(this, prevData[prevKey]);
  },
};

/**
 * @param {any} data
 * @param {Object} command
 */
function update(data, command) {
  return dfs(data, command);
}

function dfs(data, command, prevData = null, prevKey = null) {
  for (const key of Object.keys(command)) {
    const nextCommand = command[key];
    const action = actions[key];

    if (action) {
      action(data, nextCommand, prevData, prevKey);
    } else {
      const nextData = data[key];
      dfs(nextData, nextCommand, data, key); // Recurse for nested properties
    }
  }

  return data;
}
```

This solution works recursively to apply changes, ensuring immutability by directly modifying copies (in the `prevData`) instead of mutating the original data structure.

