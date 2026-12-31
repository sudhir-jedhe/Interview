# Approach 1: Brute Force with lastRequest Array

### Approach 1: Brute Force with `lastRequest` Array

In this approach, we keep track of the last request time for each server and count how many servers did not receive any requests in the given time interval.

#### Code

```javascript
function countZeroRequestServers(n, logs, x, queries) {
    const lastRequest = new Array(n).fill(-1); // Track last request time for each server
    const arr = [];
    
    // Process logs to update lastRequest array
    for (const [server_id, time] of logs) {
        lastRequest[server_id - 1] = Math.max(lastRequest[server_id - 1], time);
    }
    
    // Process each query
    for (const query of queries) {
        const startTime = query - x;
        let count = 0;
        
        // Count servers with no requests during [startTime, query]
        for (let time of lastRequest) {
            if (time === -1 || time < startTime) {
                count++;
            }
        }
        
        arr.push(count);
    }
    
    return arr;
}

// Example usage:
console.log(countZeroRequestServers(3, [[1,3],[2,6],[1,5]], 5, [10,11])); // Output: [1,2]
console.log(countZeroRequestServers(3, [[2,4],[2,1],[1,2],[3,1]], 2, [3,4])); // Output: [0,1]
```

### Explanation of Code

1. **`lastRequest` Array**: This array stores the latest request time for each server (`-1` indicates no requests received).
2. **Processing Logs**: For each log entry `[server_id, time]`, update the corresponding server’s last request time.
3. **Processing Queries**: For each query:
   - Calculate the `startTime` as `query - x`.
   - Count how many servers have not received any requests during the interval `[startTime, query]` (i.e., their last request time is either `-1` or before `startTime`).

4. **Time Complexity**:
   - Processing logs: **O(m)** where `m` is the number of logs.
   - Processing each query: **O(n)** for each query, where `n` is the number of servers.
   - Overall time complexity: **O(m + q * n)**, where `q` is the number of queries.

---

