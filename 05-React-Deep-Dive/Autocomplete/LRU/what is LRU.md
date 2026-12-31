***what is LRU.md***

# LRU Cache (Least Recently Used Cache)

An **LRU Cache** is a caching mechanism that removes the **least recently accessed item** when the cache reaches its maximum capacity. This helps keep frequently used data readily available while discarding stale data. [[geeksforgeeks.org]](https://www.geeksforgeeks.org/system-design/lru-cache-implementation/), [[leetcode.com]](https://leetcode.com/problems/lru-cache/)

## Why Do We Need It?

Caches have limited memory.

When the cache is full and a new item needs to be added:

- Keep recently used items.
- Remove the least recently used item.

Common use cases:

- Browser caching
- Database query caching
- API response caching
- Redis local caches
- React data caching (React Query, RTK Query) [[geeksforgeeks.org]](https://www.geeksforgeeks.org/system-design/lru-cache-implementation/), [[baeldung.com]](https://www.baeldung.com/java-lru-cache)

---

## Example

Capacity = 3

put(1, A)  -> [1]

put(2, B)  -> [2,1]

put(3, C)  -> [3,2,1]

get(1)     -> [1,3,2]   // 1 becomes most recently used

put(4, D)  -> [4,1,3]

             2 evicted (Least Recently Used)

---

## Interview Requirements

Implement:

get(key)  -> O(1)

put(key, value) -> O(1)

To achieve **O(1)** time complexity:

| Data Structure     | Purpose              |
| ------------------ | -------------------- |
| HashMap            | Fast key lookup      |
| Doubly Linked List | Maintain usage order |

This is the standard approach used in interviews. [[leetcode.com]](https://leetcode.com/problems/lru-cache/), [[geeksforgeeks.org]](https://www.geeksforgeeks.org/dsa/design-a-data-structure-for-lru-cache/)

---

# Visual Representation

HEAD (MRU)

|

v

[4] <-> [1] <-> [3]

^

|

TAIL (LRU)

- Head = Most Recently Used (MRU)
- Tail = Least Recently Used (LRU)

---

# Complete JavaScript Implementation

class Node {

  constructor(key, value) {

    this.key = key;

    this.value = value;

    this.prev = null;

    this.next = null;

  }

}

class LRUCache {

  constructor(capacity) {

    this.capacity = capacity;

    this.cache = new Map();

    this.head = new Node(0, 0);

    this.tail = new Node(0, 0);

    this.head.next = this.tail;

    this.tail.prev = this.head;

  }

  remove(node) {

    node.prev.next = node.next;

    node.next.prev = node.prev;

  }

  insert(node) {

    node.next = this.head.next;

    node.prev = this.head;

    this.head.next.prev = node;

    this.head.next = node;

  }

  get(key) {

    if (!this.cache.has(key)) {

      return -1;

    }

    const node = this.cache.get(key);

    this.remove(node);

    this.insert(node);

    return node.value;

  }

  put(key, value) {

    if (this.cache.has(key)) {

      const oldNode = this.cache.get(key);

      this.remove(oldNode);

    }

    const newNode = new Node(key, value);

    this.insert(newNode);

    this.cache.set(key, newNode);

    if (this.cache.size > this.capacity) {

      const lru = this.tail.prev;

      this.remove(lru);

      this.cache.delete(lru.key);

    }

  }

}

---

# Dry Run

const cache = new LRUCache(2);

cache.put(1, 1);

cache.put(2, 2);

console.log(cache.get(1));

// 1

cache.put(3, 3);

// Evicts key 2

console.log(cache.get(2));

// -1

cache.put(4, 4);

// Evicts key 1

console.log(cache.get(1));

// -1

console.log(cache.get(3));

// 3

console.log(cache.get(4));

// 4

Output:

1

-1

-1

3

4

---

# Complexity Analysis

| Operation | Time        |
| --------- | ----------- |
| get()     | O(1)        |
| put()     | O(1)        |
| Space     | O(capacity) |

---

# Senior React/System Design Interview Follow-up

**Q: Why not use only a Map?**

You can:

const cache = new Map();

`

Delete and reinsert keys to maintain order.

However:

- Eviction logic becomes less flexible.
- Harder to extend for LFU/TTL caches.
- Large-scale systems generally combine a HashMap + Doubly Linked List.

---

# Common Interview Questions

### 1\. LRU vs LFU

| LRU                        | LFU                                            |
| -------------------------- | ---------------------------------------------- |
| Evicts least recently used | Evicts least frequently used                   |
| Simpler                    | More complex                                   |
| O(1) implementation        | Usually O(log n) or O(1) with extra structures |

---

### 2\. LRU + TTL

Many production caches add:

{

  value,

  expiryTime

}

If expired:

cache.delete(key);

Examples:

- Redis
- React Query
- CDN caches

---

### 3\. Where is LRU used in React?

- React Query cache
- RTK Query cache
- Image caching
- API response caching
- Memoization libraries

The core idea remains the same: **keep recently used data and evict stale data**. [[npmjs.com]](https://www.npmjs.com/package/lru-cache), [[geeksforgeeks.org]](https://www.geeksforgeeks.org/system-design/lru-cache-implementation/)

Enterprise references found related to LRU cache libraries and implementations include [README.md](https://persistentsystems.sharepoint.com/sites/POC94/Shared%20Documents/Source/node_modules/yocto-queue/readme.md?web=1&EntityRepresentationId=0fde46b6-ab3f-4dcc-b1a8-f30e6091056b), [package.json](https://persistentsystems.sharepoint.com/sites/POC94/Shared%20Documents/Source/node_modules/simple-lru-cache/package.json?web=1&EntityRepresentationId=b31c93d8-4d69-4b84-abbb-4951fa85a294), and several [lru-cache](https://persistentsystems.sharepoint.com/sites/POC94/Shared%20Documents/Source/node_modules/lru-cache?web=1&EntityRepresentationId=b8866903-2b1d-4e3f-99cb-73b8d5b1294d) examples in your organisation's code repositories. [[persistent...epoint.com]](https://persistentsystems.sharepoint.com/sites/PersistentLearningandDevelopment/Propeller%20Program/Batch%2024/Group-3/llm-gateway-Code/frontend/node_modules/lru-cache/README.md?web=1), [[persistent...epoint.com]](https://persistentsystems.sharepoint.com/sites/PersistentLearningandDevelopment/Propeller%20Program/Batch%2024/Group-3/llm-gateway-Code/frontend/node_modules/lru-cache/package.json?web=1), [[lru-cache | SharePoint]](https://persistentsystems.sharepoint.com/sites/PersistentLearningandDevelopment/Propeller%20Program/Batch%2024/Group-3/llm-gateway-Code/frontend/node_modules/lru-cache?web=1)

## LRU Cache Use Cases in React

An **LRU (Least Recently Used) cache** is useful when you want to keep frequently accessed data in memory while automatically removing older, unused data to control memory usage. [[npmjs.com]](https://www.npmjs.com/package/lru-cache), [[bing.com]](https://bing.com/search?q=LRU+cache+React)

### 1\. API Response Caching ⭐ Most Common

Avoid repeated API calls for the same data.

User -> Profile Page

      -> Fetch User 123

Next Visit

      -> Read from LRU Cache

      -> No API Call

**Used in:**

- React Query
- RTK Query
- SWR-like caching strategies

Benefits:

- Faster UI
- Reduced network traffic
- Better user experience [[bing.com]](https://bing.com/search?q=LRU+cache+React), [[npmjs.com]](https://www.npmjs.com/package/lru-cache)

---

### 2\. Search Auto-Complete

Cache recent search results.

Search: "react"

API called once.

Search again:

"react"

Result returned from cache.

Benefits:

- Instant suggestions
- Less backend load

---

### 3\. Infinite Scroll / Virtualized Lists

Large tables and grids often re-render the same items.

Examples:

- Data Grid
- Handsontable
- AG Grid
- Infinite feeds

LRU stores recently rendered components and evicts off-screen items. [[github.com]](https://github.com/zekedroid/react-lru), [[bing.com]](https://bing.com/search?q=LRU+cache+React)

Benefits:

- Reduced remounting
- Better scroll performance
- Lower memory consumption

---

### 4\. Image Caching

Store recently viewed images.

User opens:

Image A

Image B

Image C

Back to Image A

Loaded from cache

instead of network.

Benefits:

- Faster image rendering
- Improved mobile performance [[codezup.com]](https://codezup.com/react-lru-cache-image-loading-performance/)

---

### 5\. Recently Visited Pages

Store recent routes.

/dashboard

/users

/settings

/reports

When cache is full:

Least visited route removed.

Benefits:

- Quick navigation history
- Faster route restoration [[medium.com]](https://medium.com/@avhishekydv/recently-visited-pages-implementation-using-lru-cache-4eff7eabae65)

---

### 6\. MFE (Micro Frontend) Shared Data Cache

Since you work with Micro Frontends, LRU is commonly used to cache:

- User profile
- Feature flags
- Permissions
- Configuration data

Shell App

   ↓

LRU Cache

   ↓

MFE1

MFE2

MFE3

Benefits:

- Prevents duplicate API calls
- Faster MFE startup

---

### 7\. Expensive Computation Caching

Cache calculated values.

calculatePermissions(user);

calculatePrice(data);

buildMenuTree(items);

``

Store results in LRU:

cache.get(userId);

Benefits:

- Avoids recalculation
- Faster renders

---

### 8\. Offline-First Applications

Cache:

- Last viewed data
- Dashboard widgets
- User preferences

Benefits:

- Better resilience during network issues

---

## React Interview Answer (1 Minute)

> "In React, LRU cache is commonly used for API response caching, search suggestions, image caching, infinite scrolling, route history, and Micro Frontend shared data. It keeps recently used data in memory and automatically removes stale entries when capacity is reached. This improves performance, reduces network requests, and prevents unbounded memory growth." [[bing.com]](https://bing.com/search?q=LRU+cache+React), [[npmjs.com]](https://www.npmjs.com/package/lru-cache), [[github.com]](https://github.com/zekedroid/react-lru)

### Senior-Level Insight

For enterprise React applications, LRU caching is typically combined with:

- **TTL (Time To Live)**
- **React Query**
- **RTK Query**
- **IndexedDB**
- **Service Workers**

This provides both **fast access** and **automatic cache expiry**, avoiding stale data while keeping memory usage under control. [[npmjs.com]](https://www.npmjs.com/package/lru-cache), [[persistent...epoint.com]](https://persistentsystems.sharepoint.com/sites/PersistentLearningandDevelopment/Propeller%20Program/P_Batch%2025/Propeller_Technothon_Files/Problem_Statement_4_LLM_Gateway/LLM_Gateway_Implementation_Guide.md?web=1)

# LRU Cache in React Query (TanStack Query)

**Important:** React Query does **not use a true LRU cache internally**. It uses an **in-memory query cache** with:

- `staleTime` (freshness)
- `gcTime` / `cacheTime` (garbage collection)
- Query invalidation
- Background refetching

Cached queries are removed when they become inactive and exceed their configured cache lifetime. [[tanstack.com]](https://tanstack.com/query/v4/docs/framework/react/guides/caching), [[bing.com]](https://bing.com/search?q=React+Query+cache+LRU+caching)

If you need **strict LRU eviction**, you typically add an LRU layer on top of React Query or use a custom QueryCache strategy. [[medium.com]](https://medium.com/@japeshsinghal/hooked-on-caching-building-a-smarter-usequery-hook-with-lru-superpowers-920bf040e51e), [[stackoverflow.com]](https://stackoverflow.com/questions/75783266/wheres-cache-in-react-querytanstack-where-do-they-actually-cache-the-data)

---

# 1\. Implementing LRU Cache with React Query

## Option 1: React Query Native Cache (Recommended)

Most enterprise apps don't need a true LRU.

import { useQuery } from "@tanstack/react-query";

function useUsers() {

  return useQuery({

    queryKey: ["users"],

    queryFn: fetchUsers,

    staleTime: 5 *60* 1000,

    gcTime: 30 *60* 1000,

  });

}

Behavior:

Fresh Data

    ↓

Served From Cache

    ↓

Stale

    ↓

Background Refetch

    ↓

Unused

    ↓

Garbage Collection

This is usually sufficient for:

- Dashboards
- CRUD apps
- Internal portals
- Micro Frontends

[[tanstack.com]](https://tanstack.com/query/v4/docs/framework/react/guides/caching), [[bing.com]](https://bing.com/search?q=React+Query+cache+LRU+caching)

---

## Option 2: Add a Real LRU Layer

Useful when:

- Thousands of dynamically generated query keys
- Search applications
- Product catalogues
- Memory-sensitive dashboards

import { LRUCache } from "lru-cache";

export const apiCache = new LRUCache({

  max: 100,

  ttl: 1000 *60* 5,

});

``

Query Function:

const fetchUser = async (id) => {

  const key = `user-${id}`;

  const cached = apiCache.get(key);

  if (cached) {

    return cached;

  }

  const response = await fetch(`/api/users/${id}`);

  const data = await response.json();

  apiCache.set(key, data);

  return data;

};

``

React Query:

useQuery({

  queryKey: ["user", id],

  queryFn: () => fetchUser(id),

});

Now:

React Query

          +

LRU Cache

Benefits:

- Query management from React Query
- O(1) eviction from LRU
- Memory remains bounded

[[medium.com]](https://medium.com/@japeshsinghal/hooked-on-caching-building-a-smarter-usequery-hook-with-lru-superpowers-920bf040e51e), [[bing.com]](https://bing.com/search?q=React+Query+cache+LRU+caching)

---

# React Caching Strategy Comparison

| Strategy                | Memory Control         | Persistence         | Best For               |
| ----------------------- | ---------------------- | ------------------- | ---------------------- |
| React Query Cache       | Medium                 | Memory              | API data               |
| LRU Cache               | Excellent              | Memory              | Search, dynamic data   |
| Memoization (`useMemo`) | Limited                | Component lifecycle | Expensive calculations |
| Local Storage           | Manual                 | Browser persistent  | Preferences            |
| Session Storage         | Manual                 | Session             | Temporary state        |
| IndexedDB               | Excellent              | Persistent          | Offline apps           |
| Service Worker Cache    | Excellent              | Persistent          | Assets, APIs           |
| SWR Cache               | Similar to React Query | Memory              | Revalidation workflows |

Based on available React Query documentation and cache lifecycle examples. [[tanstack.com]](https://tanstack.com/query/v4/docs/framework/react/guides/caching), [[bing.com]](https://bing.com/search?q=React+Query+cache+LRU+caching)

---

# React Query vs LRU Cache

| Feature                      | React Query | LRU |
| ---------------------------- | ----------- | --- |
| Automatic Refetch            | ✅           | ❌   |
| Query Invalidation           | ✅           | ❌   |
| Mutation Support             | ✅           | ❌   |
| Background Sync              | ✅           | ❌   |
| Memory Bound Control         | Limited     | ✅   |
| Least Recently Used Eviction | ❌           | ✅   |
| TTL Support                  | ✅           | ✅   |
| API Management               | ✅           | ❌   |

### Interview Answer

> React Query focuses on server-state management and freshness, while LRU focuses on memory optimisation. React Query decides when data becomes stale, whereas LRU decides which data to evict when memory limits are exceeded.

---

# Best Practices for LRU Cache in React Apps

## 1\. Always Set Maximum Capacity

❌ Bad

new LRUCache();

✅ Good

new LRUCache({

  max: 500,

});

``

Prevents memory leaks. [[bing.com]](https://bing.com/search?q=React+Query+cache+LRU+caching)

---

## 2\. Combine LRU + TTL

new LRUCache({

  max: 500,

  ttl: 1000 *60* 5,

});

Eviction occurs based on:

- Age
- Memory pressure

This avoids stale data. [[bing.com]](https://bing.com/search?q=React+Query+cache+LRU+caching), [[LLM_Gatewa...rm_group_3 | PowerPoint]](https://persistentsystems.sharepoint.com/sites/PersistentLearningandDevelopment/_layouts/15/Doc.aspx?sourcedoc=%7B724E2C6A-9DE4-43BF-959D-12C20AC5129B%7D&file=LLM_Gateway_Platform_group_3.pptx&action=edit&mobileredirect=true&DefaultItemOpen=1)

---

## 3\. Use LRU Only for Expensive Data

Good candidates:

✅ Search results

✅ Product details

✅ User profiles

✅ Permissions

✅ Feature flags

Avoid caching:

❌ Frequently changing data

❌ Real-time trading data

❌ Live notifications

---

## 4\. Keep Query Keys Stable

["user", userId]

["products", categoryId]

Avoid:

[Math.random()]

Stable keys improve hit rates. [[tanstack.com]](https://tanstack.com/query/v4/docs/framework/react/guides/caching), [[Animesh Sh...Evaluation | PDF]](https://persistentsystems.sharepoint.com/sites/PersistentLearningandDevelopment/ResponsiveAssets/SLF/SLF%20AI-interview%20reports/Masterclass%203/React/Animesh%20Shrivastav_00002884_AI_Inteview_Evaluation.pdf?web=1)

---

## 5\. Invalidate After Mutations

queryClient.invalidateQueries({

  queryKey: ["users"],

});

Otherwise LRU may return outdated data. [[Animesh Sh...Evaluation | PDF]](https://persistentsystems.sharepoint.com/sites/PersistentLearningandDevelopment/ResponsiveAssets/SLF/SLF%20AI-interview%20reports/Masterclass%203/React/Animesh%20Shrivastav_00002884_AI_Inteview_Evaluation.pdf?web=1), [[stackoverflow.com]](https://stackoverflow.com/questions/75783266/wheres-cache-in-react-querytanstack-where-do-they-actually-cache-the-data)

---

## 6\. Monitor Cache Hit Rate

Track:

Hits

Misses

Evictions

Memory Usage

A low hit rate usually means cache size is too small.

---

## 7\. Use Shared Cache in Micro Frontends

Since you're working with MFEs, a common pattern is:

Shell

  ↓

Shared LRU Cache

  ↓

MFE A

MFE B

MFE C

Useful for:

- Feature flags
- User profile
- Configuration
- Permissions

This prevents duplicate API calls across MFEs.

---

# Senior/Staff Interview Insight

For large React applications:

React Query

      ↓

LRU Cache

      ↓

IndexedDB

      ↓

Network

This creates a **multi-level cache hierarchy**:

- L1 → React Query memory cache
- L2 → LRU cache
- L3 → IndexedDB/local persistence
- L4 → Server API

Benefits:

- Faster renders
- Reduced API traffic
- Controlled memory usage
- Better offline support

React Query handles **freshness**, while LRU handles **memory pressure and eviction**. That's the key distinction interviewers typically look for. [[tanstack.com]](https://tanstack.com/query/v4/docs/framework/react/guides/caching), [[bing.com]](https://bing.com/search?q=React+Query+cache+LRU+caching), [[stackoverflow.com]](https://stackoverflow.com/questions/75783266/wheres-cache-in-react-querytanstack-where-do-they-actually-cache-the-data)

*******************

Let's use your LRU document for **senior React developer interview preparation**, with real-world scenarios and practical coding questions.

We'll go step by step. I'll ask one question at a time. You answer, and I'll:

1. Evaluate your answer out of 10.
2. Explain what is missing.
3. Provide an improved senior-level interview answer.
4. Give you the next challenging scenario.

## **Question 1: LRU Cache in a React application**

**Scenario: Banking application – Customer search**

You are developing a banking application with a customer search feature.

- Users frequently search for the same customers.
- Every search triggers a backend API request.
- The application has thousands of possible customer records.
- You want to avoid repeated API calls.
- Browser memory must remain controlled.
- Search results should expire after 5 minutes.

**Questions:**

1. How would you implement an LRU cache in React?
2. Why would you use `Map` + Doubly Linked List?
3. How would you implement TTL?
4. How would you prevent stale search results?
5. Would you use React Query, a custom LRU cache, or both?

**Your turn:** Explain your architecture and implementation approach as if you're answering a senior React interview.

# **Senior React Interview Answer: LRU Cache with TTL**

**Scenario: Banking application – Customer search**

My approach would be to implement a reusable LRU cache with TTL at the service layer, rather than maintaining caching logic inside individual React components.

The architecture would combine:

- LRU cache for memory management.
- TTL for cache expiration.
- AbortController for request cancellation.
- Request deduplication for simultaneous searches.
- React Query for server-state management.

## **1. How would you implement an LRU cache in React?**

I would create a reusable LRU cache utility using JavaScript's `Map`.

For example, assume the maximum cache capacity is 100 customer searches.

```javascript
class LRUCache {
  constructor(capacity = 100, ttl = 5 * 60 * 1000) {
    this.capacity = capacity;
    this.ttl = ttl;
    this.cache = new Map();
  }

  get(key) {
    if (!this.cache.has(key)) {
      return null;
    }

    const entry = this.cache.get(key);

    // Check expiration
    if (Date.now() > entry.expiry) {
      this.cache.delete(key);
      return null;
    }

    // Move recently accessed item to the end
    this.cache.delete(key);
    this.cache.set(key, entry);

    return entry.value;
  }

  put(key, value) {
    // Remove existing entry
    if (this.cache.has(key)) {
      this.cache.delete(key);
    }

    // Remove least recently used item
    if (this.cache.size >= this.capacity) {
      const oldestKey = this.cache.keys().next().value;
      this.cache.delete(oldestKey);
    }

    this.cache.set(key, {
      value,
      expiry: Date.now() + this.ttl
    });
  }
}
```

Usage:

```javascript
const customerCache = new LRUCache(100);

customerCache.put("customer-101", {
  id: "customer-101",
  name: "Customer A"
});

const customer = customerCache.get("customer-101");
```

**Important:** This implementation uses JavaScript `Map` insertion order to achieve LRU behavior. A separate doubly linked list is not required for this version.

## **2. Why Map + Doubly Linked List?**

A `Map` provides O(1) average lookup, while a doubly linked list provides O(1) insertion, deletion and movement of nodes.

[When Memory is Limited: The Story of LRU vs LFU Cache | by Patilpriti | Mar, 2026 | Medium](https://images.openai.com/static-rsc-4/OMwdiWozCz1O48I2FPYvfJLid_dmXChAEVrWf7sUyvOKkethBC5U2qcNUCRnxGujam-754pvIUuUjUBfbpvD07QCtPCd8_GpRlYpJZoJoO4IBWpBevoGqXJsEuS17EdHSoQxXYAhp8INC1G0INJnFDZbPIvvgYK5q5wl5El3D4o?purpose=inline)

[medium.com](https://medium.com/%40patilpriti1930/when-memory-is-limited-the-story-of-lru-vs-lfu-cache-a9a526cc4f7d?utm_source=chatgpt.com)

| Operation                  | Complexity |
| -------------------------- | ---------- |
| Get item                   | O(1)       |
| Insert item                | O(1)       |
| Delete item                | O(1)       |
| Move item to recently used | O(1)       |
| Evict least recently used  | O(1)       |

How it works:

1. Map stores key → linked-list node.
2. Head represents most recently used.
3. Tail represents least recently used.
4. On `get()`, move the node to the head.
5. On `put()`, insert at the head.
6. If capacity exceeds the limit, remove the tail.

**Senior-level point:** A `Map` alone can implement LRU efficiently in JavaScript because it preserves insertion order. A custom doubly linked list is useful when you need explicit node operations or more control over the implementation.

## **3. How would you implement TTL?**

TTL means Time To Live.

Each cache entry stores an expiration timestamp.

```javascript
{
  value: customerData,
  expiry: Date.now() + 5 * 60 * 1000
}
```

When retrieving data:

```javascript
if (Date.now() > entry.expiry) {
  cache.delete(key);
  return null;
}
```

There are two important expiration strategies:

- **Lazy expiration:** Remove expired data when someone accesses it.
- **Active expiration:** Periodically scan and remove expired entries.

For a banking application, I would use lazy expiration plus periodic cleanup if the cache has many entries.

Also, TTL does not guarantee that data is current. It only limits how long a cached entry can be reused.

## **4. How would you prevent stale search results?**

Consider this scenario:

A user types:

```plaintext
R → Re → Rea → React
```

Four API requests are triggered.

The response for `Re` might arrive after the response for `React`.

This could display incorrect results.

I would use three mechanisms:

**A. Debouncing**

Wait approximately 300 ms after the user stops typing before sending the request.

**B. AbortController**

Cancel the previous request when a new search begins.

**C. Request identity**

Only allow the latest request to update the UI.

Example:

```javascript
import { useEffect, useState } from "react";
import axios from "axios";

function CustomerSearch() {
  const [search, setSearch] = useState("");
  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    if (!search.trim()) {
      setCustomers([]);
      return;
    }

    const controller = new AbortController();
    let active = true;

    const timer = setTimeout(async () => {
      try {
        const response = await axios.get(
          "/api/customers",
          {
            params: { search },
            signal: controller.signal
          }
        );

        if (active) {
          setCustomers(response.data);
        }
      } catch (error) {
        if (!axios.isCancel(error)) {
          console.error(error);
        }
      }
    }, 300);

    return () => {
      active = false;
      clearTimeout(timer);
      controller.abort();
    };
  }, [search]);

  return (
    <div>
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search customers"
      />

      {customers.map(customer => (
        <div key={customer.id}>
          {customer.name}
        </div>
      ))}
    </div>
  );
}
```

The `active` flag prevents a stale response from updating state even if cancellation is too late to stop the response.

**Banking-specific consideration:** Customer search results may contain sensitive information. Cache only the minimum required data, scope cache keys by user and tenant, and clear relevant caches on logout or permission changes.

## **5. React Query, custom LRU, or both?**

My preferred solution would be **React Query (TanStack Query) for server-state management**, with a custom LRU cache only when there is a specific additional caching requirement.

| Feature               | Custom LRU            | React Query          |
| --------------------- | --------------------- | -------------------- |
| Cache capacity        | Custom implementation | Query cache policies |
| TTL / expiration      | Custom                | staleTime, gcTime    |
| Request deduplication | Custom                | Built in             |
| Request cancellation  | Custom integration    | Query signal         |
| Background refetch    | Custom                | Built in             |
| Retry management      | Custom                | Built in             |
| Cache invalidation    | Custom                | Built in             |

Example:

```javascript
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

function useCustomers(search) {
  return useQuery({
    queryKey: ["customers", search],
    queryFn: async ({ signal }) => {
      const response = await axios.get(
        "/api/customers",
        {
          params: { search },
          signal
        }
      );

      return response.data;
    },
    enabled: search.trim().length >= 2,
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000
  });
}
```

Here:

- `staleTime` controls how long data is considered fresh.
- `gcTime` controls how long inactive queries remain in memory.
- `queryKey` separates search results.
- `signal` supports cancellation.
- React Query deduplicates matching in-flight queries.

**Important distinction:** `gcTime` is not a strict LRU capacity limit. React Query does not guarantee that its cache contains at most 100 entries.

For sensitive banking data, also invalidate or remove cached queries when permissions change, the user logs out, or the tenant changes.

## **Final senior-level interview answer**

"I would implement caching at the API service layer rather than inside individual React components. For a custom cache, I would use Map with insertion ordering or Map plus a doubly linked list to achieve O(1) lookup and eviction. Each entry would contain an expiration timestamp for TTL. I would prevent stale search responses through debouncing, AbortController and request identity checks.

For production applications, I would generally prefer TanStack Query because it provides request deduplication, caching, retries, invalidation and background refetching. If strict memory capacity or specialized eviction is required, I would introduce a custom LRU layer alongside it, while avoiding duplicate caching responsibilities."

## **Next senior-level challenge**

**Scenario: Cache invalidation after customer data changes**

Three components display the same customer information:

- Customer Profile
- Customer Search Results
- Customer Dashboard

A user updates the customer's mobile number.

The backend successfully updates MongoDB, but all three components continue displaying the old cached data.

**How would you design cache invalidation so that all three components receive consistent data without unnecessarily refetching every API?**

# **Senior React Interview Answer: Cache Invalidation and Data Synchronization**

For this scenario, I would use **centralized server-state management with TanStack Query** rather than maintaining separate API caches inside each component.

The key principle is:

**One customer, one source of truth, multiple components consuming the same cached data.**

## **1. Understand the problem**

Suppose customer `C101` has this information:

```javascript
{
  id: "C101",
  name: "Customer A",
  mobile: "9876543210"
}
```

Three components consume this customer:

- Customer Profile
- Customer Search Results
- Customer Dashboard

The user updates the mobile number to `9999999999`.

MongoDB is updated successfully, but React Query still has old data.

We need to synchronize all relevant cached queries.

## **2. Design centralized query keys**

First, I would define consistent query keys.

```javascript
export const customerKeys = {
  all: ["customers"],

  lists: () => [...customerKeys.all, "list"],

  list: (filters) => [
    ...customerKeys.lists(),
    filters
  ],

  details: () => [
    ...customerKeys.all,
    "detail"
  ],

  detail: (id) => [
    ...customerKeys.details(),
    id
  ],

  dashboard: () => [
    ...customerKeys.all,
    "dashboard"
  ]
};
```

This creates a predictable cache structure.

Example:

| Component        | Query key                                    |
| ---------------- | -------------------------------------------- |
| Customer Profile | `["customers","detail","C101"]`              |
| Customer Search  | `["customers","list",{search:"Customer A"}]` |
| Dashboard        | `["customers","dashboard"]`                  |

## **3. Update the customer using useMutation**

When the backend confirms the update, I would:

1. Update the customer detail cache immediately.
2. Invalidate customer search queries because the customer may appear in multiple search results.
3. Invalidate the dashboard only if its displayed data depends on the changed mobile number.

```javascript
import {
  useMutation,
  useQueryClient
} from "@tanstack/react-query";

function useUpdateCustomer() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, mobile }) => {
      const response = await api.put(
        `/customers/${id}`,
        { mobile }
      );

      return response.data;
    },

    onSuccess: (updatedCustomer) => {

      // Update profile cache immediately
      queryClient.setQueryData(
        customerKeys.detail(updatedCustomer.id),
        updatedCustomer
      );

      // Refresh search results
      queryClient.invalidateQueries({
        queryKey: customerKeys.lists()
      });

      // Refresh dashboard only if it depends
      // on the changed customer information
      queryClient.invalidateQueries({
        queryKey: customerKeys.dashboard()
      });
    }
  });
}
```

This avoids refetching unrelated APIs.

**Important:** The example assumes the API returns the complete updated customer object. If it returns only the changed mobile number, merge the confirmed fields into the existing cached object rather than replacing the entire object.

## **4. How do all three components receive updated data?**

Each component uses the same query key for the same customer.

**Customer Profile**

```javascript
function CustomerProfile({ id }) {
  const { data } = useQuery({
    queryKey: customerKeys.detail(id),
    queryFn: ({ signal }) =>
      getCustomer(id, signal)
  });

  return <div>{data?.mobile}</div>;
}
```

**Customer Search Results**

```javascript
function CustomerSearch({ filters }) {
  const { data } = useQuery({
    queryKey: customerKeys.list(filters),
    queryFn: ({ signal }) =>
      searchCustomers(filters, signal)
  });

  return (
    <div>
      {data?.map(customer => (
        <div key={customer.id}>
          {customer.name}: {customer.mobile}
        </div>
      ))}
    </div>
  );
}
```

**Customer Dashboard**

```javascript
function CustomerDashboard() {
  const { data } = useQuery({
    queryKey: customerKeys.dashboard(),
    queryFn: getDashboard
  });

  return <div>{data?.customerMobile}</div>;
}
```

When the mutation updates or invalidates matching queries, all active components observing those queries receive the corresponding updates.

## **5. setQueryData vs invalidateQueries**

This is an important senior-level interview question.

| Feature     | setQueryData           | invalidateQueries                         |
| ----------- | ---------------------- | ----------------------------------------- |
| Purpose     | Direct cache update    | Mark cache stale                          |
| API request | No automatic request   | Active matching queries generally refetch |
| Speed       | Immediate              | Depends on refetch                        |
| Best use    | Known updated response | Data requiring server recalculation       |

My strategy:

- Use `setQueryData` when the server returns the complete updated entity.
- Use `invalidateQueries` when related data may have changed or requires server recalculation.
- Avoid invalidating every query unnecessarily.

## **6. What if the same customer exists in 100 search queries?**

Suppose the customer appears in:

```plaintext
Search: Customer
Search: Customer A
Search: C101
Search: Pune
```

Updating only the detail cache will not automatically update these independent search-result caches.

There are two approaches:

**Approach A: Invalidate search queries**

```javascript
queryClient.invalidateQueries({
  queryKey: customerKeys.lists()
});
```

This is the simpler and safer solution.

**Approach B: Update matching cached search results**

```javascript
queryClient.setQueriesData(
  { queryKey: customerKeys.lists() },
  (oldData) => {
    if (!Array.isArray(oldData)) return oldData;

    return oldData.map(customer =>
      customer.id === updatedCustomer.id
        ? { ...customer, ...updatedCustomer }
        : customer
    );
  }
);
```

This avoids refetching every search result.

However, if updating a customer's information changes search membership, sorting, pagination, or filtering, invalidation is safer.

For example, if the search is based on mobile number, the old search result may no longer be valid.

## **7. What about multiple browser tabs?**

For multiple tabs, I would consider:

- TanStack Query's broadcast support through its broadcast-query-client integration.
- BroadcastChannel for notifying other tabs about customer updates.
- WebSockets or Server-Sent Events for updates originating from other users or backend services.
- Server-side version numbers to detect stale data.

Never broadcast sensitive customer information unnecessarily. Broadcast an invalidation event or entity ID and let each tab fetch authorized data.

## **8. Enterprise banking considerations**

For a banking application, I would additionally consider:

1. **Versioning:** Maintain a customer `version` or `updatedAt` field.
2. **Authorization:** Invalidate sensitive data when permissions change.
3. **Multi-tenancy:** Include tenant and user scope in cache keys where required.
4. **Concurrency:** Prevent an older API response from overwriting a newer version.
5. **Audit:** Record customer information changes on the backend.
6. **Consistency:** Treat the backend as the authoritative source of truth.

For example, if the cached customer has version 4 and the update response has version 5, an older response with version 3 should not overwrite version 5.

## **Architecture overview**

**Customer Update Mutation**

PUT /customers/C101

**Backend updates MongoDB**

Returns updated customer and version

**TanStack Query Cache**

setQueryData + targeted invalidation

**Profile**

Updated

**Search**

Updated

**Dashboard**

Updated

## **Interview-ready conclusion**

"I would centralize customer server-state using TanStack Query and maintain consistent query-key conventions. After a successful mutation, I would update the customer detail cache using setQueryData and selectively invalidate related search or dashboard queries. For large applications, I would use entity versioning to prevent stale responses from overwriting newer data. For cross-tab or cross-user synchronization, I would use BroadcastChannel or WebSockets. This provides consistent UI data without unnecessary API calls."

## **Next senior-level challenge**

**Scenario: Concurrent customer updates**

Two employees open the same customer profile.

- Employee A changes the mobile number.
- Employee B changes the customer's address.
- Both submit their updates almost simultaneously.
- Employee A's update succeeds.
- Employee B's update accidentally overwrites Employee A's change because the backend receives an older customer object.

**How would you prevent lost updates using optimistic concurrency control, version numbers, ETags, and React Query?**

# **Senior React + Node.js Interview: Preventing Lost Updates**

The correct solution is **Optimistic Concurrency Control (OCC)** using a version number or HTTP ETag with conditional updates.

The key principle is:

**Never allow an employee to overwrite customer data using an outdated version of the record.**

## **1. Understand the problem**

Initially, MongoDB contains:

```json
{
  "id": "C101",
  "name": "Customer A",
  "mobile": "9876543210",
  "address": "Pune",
  "version": 5
}
```

Both employees fetch version 5.

| Employee | Operation      | Version |
| -------- | -------------- | ------- |
| A        | Change mobile  | 5       |
| B        | Change address | 5       |

Employee A updates the mobile number successfully.

Database becomes:

```json
{
  "id": "C101",
  "name": "Customer A",
  "mobile": "9999999999",
  "address": "Pune",
  "version": 6
}
```

Employee B submits an update based on version 5.

If the backend blindly replaces the complete customer object, Employee A's mobile update can be lost.

We need to reject Employee B's stale update or safely merge independent field changes.

## **2. Implement optimistic concurrency control in MongoDB**

I would maintain a version number for every customer record.

Mongoose provides a built-in version key called `__v`.

For explicit control, we can use a field named `version`.

```javascript
const customerSchema = new mongoose.Schema({
  name: String,
  mobile: String,
  address: String,
  version: {
    type: Number,
    default: 1
  }
});
```

The important part is the conditional database update.

```javascript
async function updateCustomer(req, res) {
  const { id } = req.params;
  const { mobile, address, version } = req.body;

  const updatedCustomer = await Customer.findOneAndUpdate(
    {
      _id: id,
      version: version
    },
    {
      $set: {
        ...(mobile !== undefined && { mobile }),
        ...(address !== undefined && { address })
      },
      $inc: {
        version: 1
      }
    },
    {
      new: true,
      runValidators: true
    }
  );

  if (!updatedCustomer) {
    return res.status(409).json({
      code: "VERSION_CONFLICT",
      message: "Customer data was modified by another user."
    });
  }

  return res.status(200).json({
    message: "Customer updated successfully",
    data: updatedCustomer
  });
}
```

### **How does this work?**

The database executes an atomic conditional update:

```javascript
{
  _id: "C101",
  version: 5
}
```

Only one update can match version 5 successfully.

After Employee A updates the record, the version becomes 6.

Employee B's version 5 update no longer matches.

Lost update prevented

**Important:** Use field-level PATCH updates rather than replacing the entire customer document. This example also assumes every writer increments the version and that the API validates the employee's permission to update each field.

## **3. How would you handle this using HTTP ETags?**

Instead of sending the version in the request body, we can use HTTP conditional requests.

When the frontend fetches a customer:

```http
GET /api/customers/C101
```

Backend response:

```http
HTTP/1.1 200 OK
ETag: "customer-C101-v5"
```

```json
{
  "id": "C101",
  "name": "Customer A",
  "mobile": "9876543210",
  "address": "Pune"
}
```

When Employee A updates the mobile number:

```http
PATCH /api/customers/C101
If-Match: "customer-C101-v5"
Content-Type: application/json
```

```json
{
  "mobile": "9999999999"
}
```

Backend verifies the ETag and updates the record.

It returns:

```http
HTTP/1.1 200 OK
ETag: "customer-C101-v6"
```

Employee B still has version 5 and submits:

```http
If-Match: "customer-C101-v5"
```

The backend responds:

```http
HTTP/1.1 412 Precondition Failed
```

```json
{
  "code": "VERSION_CONFLICT",
  "message": "This customer record has changed. Please refresh and review the latest data."
}
```

### **Version number vs ETag**

| Version number                        | ETag                           |
| ------------------------------------- | ------------------------------ |
| Application-level concurrency control | HTTP-level conditional request |
| Usually sent in request body          | Sent through `If-Match`        |
| Backend compares versions             | Backend compares entity tags   |
| Can be used by any client             | Standard HTTP mechanism        |

Both approaches solve the same problem when implemented correctly.

For this banking application, I would prefer ETags with `If-Match` because they provide a standard HTTP contract.

**Important:** The ETag must be generated from a reliable record version or representation validator. The backend must still perform an atomic conditional database update. Merely comparing an ETag in application memory is not sufficient.

## **4. How would you handle conflicts in React Query?**

When the backend returns `412` or `409`, I would:

1. Stop the mutation.
2. Fetch the latest customer record.
3. Update the React Query cache.
4. Preserve the employee's unsaved changes separately.
5. Show a conflict message.
6. Allow the employee to review and resubmit.

Example:

```javascript
import {
  useMutation,
  useQueryClient
} from "@tanstack/react-query";

function useUpdateCustomer(id) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ changes, etag }) => {
      const response = await api.patch(
        `/customers/${id}`,
        changes,
        {
          headers: {
            "If-Match": etag
          }
        }
      );

      return {
        customer: response.data,
        etag: response.headers.etag
      };
    },

    onSuccess: ({ customer, etag }) => {
      queryClient.setQueryData(
        customerKeys.detail(id),
        { ...customer, etag }
      );

      queryClient.invalidateQueries({
        queryKey: customerKeys.lists()
      });
    },

    onError: async (error) => {
      if (
        error.response?.status === 412 ||
        error.response?.status === 409
      ) {
        await queryClient.invalidateQueries({
          queryKey: customerKeys.detail(id)
        });
      }
    }
  });
}
```

The query function must also return the ETag:

```javascript
async function getCustomer(id, signal) {
  const response = await api.get(
    `/customers/${id}`,
    { signal }
  );

  return {
    ...response.data,
    etag: response.headers.etag
  };
}
```

The backend must expose the `ETag` response header to browser JavaScript when using cross-origin requests:

```http
Access-Control-Expose-Headers: ETag
```

### **Important: Don't automatically retry a concurrency conflict**

A normal network failure might be retried.

A version conflict is different. It means the business data has changed.

Blindly retrying with the latest ETag could silently overwrite another employee's changes.

The employee should review the latest values before resubmitting.

## **5. What about optimistic UI updates?**

We can use React Query's `onMutate` to update the UI before the backend responds.

However, we must preserve the previous cache value so we can roll back if the update fails.

```javascript
const mutation = useMutation({
  mutationFn: updateCustomer,

  onMutate: async ({ id, changes }) => {
    const key = customerKeys.detail(id);

    await queryClient.cancelQueries({
      queryKey: key
    });

    const previousCustomer =
      queryClient.getQueryData(key);

    queryClient.setQueryData(key, old => ({
      ...old,
      ...changes
    }));

    return { previousCustomer, key };
  },

  onError: (error, variables, context) => {
    if (context?.previousCustomer) {
      queryClient.setQueryData(
        context.key,
        context.previousCustomer
      );
    }
  },

  onSettled: (data, error, variables) => {
    queryClient.invalidateQueries({
      queryKey: customerKeys.detail(variables.id)
    });
  }
});
```

This is useful for responsive UI, but the optimistic update is not proof that the backend accepted the change.

For sensitive banking information, I would also show a pending state until the server confirms success.

## **6. Can we automatically merge Employee B's update?**

This is an important senior-level design consideration.

Employee A changes:

```javascript
{ mobile: "9999999999" }
```

Employee B changes:

```javascript
{ address: "Mumbai" }
```

These are different fields.

After Employee B receives a conflict, the application fetches the latest customer:

```javascript
{
  mobile: "9999999999",
  address: "Pune",
  version: 6
}
```

It can safely reapply Employee B's intended address change:

```javascript
{
  address: "Mumbai",
  version: 6
}
```

Then submit using version 6.

However, automatic merging should happen only when:

- The changes affect independent fields.
- Business validation still passes.
- The employee has permission to update those fields.
- No related business rule has changed.

If both employees change the mobile number, the application should show a conflict and request an explicit decision.

**For banking applications, I would prefer controlled conflict resolution over blindly merging changes.**

## **7. Complete architecture**

**Employee A**

Customer v5

Update mobile

**Employee B**

Customer v5

Update address

**Node.js API + MongoDB**

Atomic conditional update using version / If-Match

Employee A

**Update succeeds**

Version 5 → 6

Employee B

**Conflict detected**

412 Precondition Failed

**React Query refetches latest data**

Employee B reviews and safely reapplies changes

## **Final senior-level interview answer**

"I would implement optimistic concurrency control using a version number or ETag. Every customer update would include the version that the employee originally fetched. The backend would perform an atomic conditional update, matching both customer ID and version, and increment the version on success.

If another employee has already updated the record, the backend returns HTTP 412 or 409. React Query then refreshes the latest data, preserves the user's pending changes, and provides a conflict-resolution workflow.

I would use optimistic UI updates only for responsiveness, with rollback on failure. For independent field changes, I may support controlled merging after validating the latest record. This prevents lost updates and ensures data consistency across multiple users."

## **Next senior-level challenge**

**Scenario: Optimistic update succeeds in the UI but fails in the backend**

A banking employee changes a customer's address.

1. React Query immediately updates the UI.
2. The API request is sent.
3. The backend rejects the update because the employee's permission was revoked.
4. Meanwhile, another component has already consumed the optimistic data.
5. The UI now displays information that was never saved.

**How would you design rollback, cache consistency, permission revalidation, and error handling across all components?**

# **Senior React Interview: Optimistic Update Failure and Cache Consistency**

For this scenario, I would design a **centralized optimistic mutation workflow with rollback, cache reconciliation, and permission revalidation**.

The most important principle is:

**Optimistic UI is temporary. The backend remains the source of truth.**

We must ensure that if the backend rejects an update, every component returns to a consistent state.

## **1. Understand the problem**

Suppose the customer currently has:

```javascript
{
  id: "C101",
  name: "Customer A",
  address: "Pune"
}
```

Employee changes the address to Mumbai.

The React application immediately displays:

```javascript
{
  id: "C101",
  name: "Customer A",
  address: "Mumbai"
}
```

But the backend responds:

```http
403 Forbidden
```

```json
{
  "code": "PERMISSION_REVOKED",
  "message": "You no longer have permission to update this customer."
}
```

Now three components might show different versions of the customer.

| Component          | Displayed address |
| ------------------ | ----------------- |
| Customer Profile   | Mumbai            |
| Customer Dashboard | Mumbai            |
| Customer Search    | Mumbai            |

But MongoDB still contains Pune.

This is a cache consistency problem.

## **2. Centralize optimistic updates**

I would use TanStack Query and a shared query key.

```javascript
export const customerKeys = {
  all: ["customers"],

  lists: () => ["customers", "list"],

  detail: (id) => ["customers", "detail", id],

  dashboard: () => ["customers", "dashboard"]
};
```

Every component should consume the same customer detail cache where appropriate.

This prevents each component from maintaining its own independent copy of customer information.

## **3. Implement optimistic update with rollback**

This is the most important part.

```javascript
import { useMutation, useQueryClient } from "@tanstack/react-query";

function useUpdateCustomer(id) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (changes) => {
      const response = await api.patch(
        `/customers/${id}`,
        changes
      );

      return response.data;
    },

    onMutate: async (changes) => {
      const queryKey = customerKeys.detail(id);

      // Cancel ongoing fetches
      await queryClient.cancelQueries({
        queryKey
      });

      // Save previous data
      const previousCustomer =
        queryClient.getQueryData(queryKey);

      // Optimistically update cache
      queryClient.setQueryData(
        queryKey,
        old => ({
          ...old,
          ...changes
        })
      );

      return {
        previousCustomer,
        queryKey
      };
    },

    onError: (error, variables, context) => {
      // Roll back failed optimistic update
      if (context?.previousCustomer) {
        queryClient.setQueryData(
          context.queryKey,
          context.previousCustomer
        );
      }
    },

    onSuccess: (updatedCustomer) => {
      // Replace optimistic data with server data
      queryClient.setQueryData(
        customerKeys.detail(id),
        updatedCustomer
      );
    },

    onSettled: () => {
      // Reconcile related server state
      queryClient.invalidateQueries({
        queryKey: customerKeys.all
      });
    }
  });
}
```

### **What happens?**

1. Save the previous customer data.
2. Immediately update the cache with the new address.
3. Send the API request.
4. If successful, replace optimistic data with the backend response.
5. If rejected, restore the previous data.
6. Refetch relevant queries to reconcile the UI.

**Important limitation:** This simple rollback assumes only one mutation is changing that cache entry at a time. With concurrent mutations, restoring an old snapshot can accidentally erase another successful update.

For that reason, production systems need a more careful strategy.

## **4. How do we keep all components consistent?**

Consider three components:

- Customer Profile
- Customer Dashboard
- Customer Search

There are two types of cached data.

**A. Customer detail cache**

```javascript
["customers", "detail", "C101"]
```

**B. Customer list cache**

```javascript
["customers", "list", { search: "Customer" }]
```

If we only roll back the detail cache, search results might continue displaying the optimistic address.

Therefore, I would handle the cache according to its data structure.

```javascript
onError: (error, changes, context) => {
  if (context?.previousCustomer) {
    queryClient.setQueryData(
      customerKeys.detail(id),
      context.previousCustomer
    );
  }

  queryClient.invalidateQueries({
    queryKey: customerKeys.lists()
  });

  queryClient.invalidateQueries({
    queryKey: customerKeys.dashboard()
  });
}
```

For a small number of cached views, we could also update and snapshot each affected cache entry. For larger applications, targeted invalidation is often safer.

## **5. What happens when permission is revoked?**

This is where the scenario becomes a senior-level security problem.

A `403 PERMISSION_REVOKED` response should trigger more than a cache rollback.

I would implement a centralized Axios response interceptor or API error handler.

```javascript
api.interceptors.response.use(
  response => response,

  async error => {
    const code = error.response?.data?.code;

    if (code === "PERMISSION_REVOKED") {
      window.dispatchEvent(
        new CustomEvent("authorization-changed")
      );
    }

    return Promise.reject(error);
  }
);
```

An authorization context can listen for the event:

```javascript
useEffect(() => {
  const handleAuthorizationChange = async () => {
    // Fetch current user permissions
    await refreshCurrentUser();
  };

  window.addEventListener(
    "authorization-changed",
    handleAuthorizationChange
  );

  return () => {
    window.removeEventListener(
      "authorization-changed",
      handleAuthorizationChange
    );
  };
}, []);
```

After permission revalidation:

- Remove edit buttons if permission is revoked.
- Keep read-only access if the employee still has read permission.
- Remove sensitive cached data if read permission was also revoked.
- Cancel unauthorized in-flight operations where possible.
- Do not automatically log the employee out unless authentication itself is invalid.

**Important:** The frontend permission check improves UX. The backend must enforce authorization on every protected operation.

## **6. How would you handle multiple simultaneous optimistic mutations?**

Consider this situation:

1. Mutation A changes the address.
2. Mutation B changes the mobile number.
3. Mutation A fails.
4. Mutation B succeeds.

If mutation A restores an old full-object snapshot, it might accidentally erase mutation B's successful mobile update.

This is a classic optimistic rollback problem.

I would use one of these strategies:

| Strategy                     | When to use                         |
| ---------------------------- | ----------------------------------- |
| Serialize mutations          | Same entity has frequent updates    |
| Field-level rollback         | Mutations affect independent fields |
| Version-based reconciliation | Concurrent users update same entity |
| Refetch authoritative data   | Complex or uncertain conflicts      |

For a banking application, I would prefer serializing updates to the same customer record when practical, combined with server-side optimistic concurrency control.

An alternative is to maintain a base server snapshot and a separate list of pending changes, then recompute the displayed value as pending mutations succeed or fail.

This avoids blindly restoring an old full-object snapshot.

## **7. What if the API request times out?**

An especially important banking consideration:

A timeout does not prove the backend rejected the update.

The server may have committed the update but the response was lost.

Therefore:

- Do not immediately assume failure.
- Mark the mutation outcome as unknown.
- Fetch the authoritative customer record.
- Compare its version and values with the intended update.
- Reconcile the UI based on the server response.

For sensitive operations, use an idempotency key when retrying a logical operation.

For example:

```http
PATCH /api/customers/C101
Idempotency-Key: customer-update-abc123
```

The backend must persist and enforce idempotency for this key. A header alone does not provide idempotency.

## **8. Final architecture**

**User updates customer address**

**React Query optimistic update**

Save previous snapshot and update shared cache

**Backend authorization and database update**

Success

**Commit**

Replace optimistic cache with server response

Failure

**Rollback**

Restore or reconcile authoritative data

**Permission revalidation + targeted cache reconciliation**

Profile

Dashboard

Search

## **Interview-ready conclusion**

"I would implement optimistic updates using React Query's onMutate, onError, onSuccess and onSettled lifecycle callbacks. I would preserve the previous cache state and roll it back on a definitive backend rejection. Because multiple components consume shared customer data, I would centralize query keys and reconcile all affected caches.

For concurrent mutations, I would avoid blindly restoring full-object snapshots and instead use serialized updates, field-level rollback or authoritative refetching. If the backend returns a permission-revoked error, I would refresh authorization context and remove unauthorized UI capabilities. If a request times out, I would reconcile with the backend rather than assuming it failed.

Ultimately, the backend remains the source of truth, and frontend optimistic updates are only a temporary presentation strategy."

##

**Next challenge: Senior distributed systems + React**

**Scenario: Permission revoked while an optimistic update is in progress**

- Employee A starts updating a customer's address.
- React Query applies an optimistic update.
- Backend authorization succeeds.
- Administrator revokes Employee A's permission.
- Another service updates the same customer record.
- Employee A's API response arrives late and contains an older customer version.

**How would you prevent the late response from overwriting newer data in React Query?**

Consider:

- Version-based cache reconciliation.
- Request sequencing.
- Mutation cancellation.
- Authorization versioning.
- Backend concurrency control.
- WebSocket permission-change notifications.

# **Senior React + Distributed Systems: Preventing Stale Mutation Responses**

The correct approach is to combine **server-side optimistic concurrency control, version-aware cache updates, request sequencing, and authorization revalidation**.

The most important principle:

**A late API response must never overwrite a newer version of customer data, even if the late request originally succeeded.**

## **1. Understand the scenario**

Assume the customer record initially has version 10.

```json
{
  "id": "C101",
  "address": "Pune",
  "mobile": "9876543210",
  "version": 10
}
```

Consider this sequence:

| Step | Event                                         | Version |
| ---- | --------------------------------------------- | ------- |
| 1    | Employee A starts updating address            | 10      |
| 2    | React Query optimistically updates address    | 10      |
| 3    | Backend accepts Employee A's update           | 11      |
| 4    | Administrator revokes Employee A's permission | 11      |
| 5    | Another service updates mobile number         | 12      |
| 6    | Employee A's delayed response arrives         | 11      |

If React Query blindly executes:

```javascript
queryClient.setQueryData(
  customerKeys.detail("C101"),
  response.data
);
```

It replaces version 12 with version 11.

This creates stale data.

## **2. Version-based cache reconciliation**

My first defense would be to compare the incoming version with the currently cached version.

Only accept an incoming response if its version is newer than or equal to the cached version.

```javascript
function updateCustomerCache(queryClient, id, incoming) {
  queryClient.setQueryData(
    customerKeys.detail(id),
    current => {
      if (!current) {
        return incoming;
      }

      if (incoming.version < current.version) {
        return current;
      }

      return incoming;
    }
  );
}
```

Example:

**Current cache**

Version 12

**Incoming API response**

Version 11

**Reject stale response**

Keep version 12. Do not replace it with version 11.

This is a simple but powerful technique.

However, this assumes every customer update increments a monotonically increasing version and the response contains the complete customer representation for that version.

## **3. Request sequencing**

Version comparison protects the cache from older server versions.

Request sequencing provides an additional frontend protection.

For example:

```javascript
const requestSequence = new Map();

function nextRequestId(key) {
  const next = (requestSequence.get(key) || 0) + 1;

  requestSequence.set(key, next);

  return next;
}

function isLatestRequest(key, requestId) {
  return requestSequence.get(key) === requestId;
}
```

Usage:

```javascript
const key = `customer-C101`;

const requestId = nextRequestId(key);

const response = await updateCustomer();

if (isLatestRequest(key, requestId)) {
  updateCustomerCache(
    queryClient,
    "C101",
    response
  );
}
```

**Important distinction:**

Request sequencing prevents an older frontend request from applying after a newer frontend request.

It does not establish which database update is actually newer.

The backend version remains authoritative.

For that reason, I would use request sequencing as an additional safeguard, not as the primary concurrency mechanism.

## **4. Mutation cancellation**

When a permission change occurs, we should cancel unnecessary in-flight frontend requests.

With TanStack Query:

```javascript
await queryClient.cancelQueries({
  queryKey: customerKeys.detail("C101")
});
```

For Axios, use AbortController:

```javascript
const controller = new AbortController();

await api.patch(
  "/customers/C101",
  changes,
  {
    signal: controller.signal
  }
);

// When cancellation is required:
controller.abort();
```

But there is an important distributed-systems limitation:

**Cancelling an HTTP request does not guarantee that the backend transaction was cancelled.**

The backend may already have committed the update.

Therefore, cancellation protects frontend resources and prevents unnecessary UI work. It does not reverse a committed database transaction.

Also, cancelling a query does not automatically cancel a mutation. Mutation cancellation needs an explicit application-level design.

## **5. Authorization versioning**

Now consider permission revocation.

The backend maintains:

```json
{
  "userId": "EMP101",
  "authorizationVersion": 8,
  "permissions": [
    "customer:read",
    "customer:update"
  ]
}
```

Employee A's access token contains:

```json
{
  "sub": "EMP101",
  "authorizationVersion": 8
}
```

An administrator revokes the update permission.

The backend increments:

```json
{
  "authorizationVersion": 9,
  "permissions": [
    "customer:read"
  ]
}
```

The old token still contains version 8.

For subsequent protected operations, the backend verifies the current authorization version and permissions.

If the versions do not match, it rejects the request or requires authorization-context refresh.

**Important:** The authorization version must be checked against sufficiently fresh authoritative state. A stale Redis cache or delayed notification alone cannot guarantee immediate revocation.

Also, Employee A's already committed update should not be undone merely because permission was revoked afterward.

Authorization and transaction completion are separate concerns.

## **6. Backend concurrency control**

This is the most important protection.

React Query cannot guarantee database consistency.

The backend must enforce optimistic concurrency.

Example:

```javascript
const updatedCustomer = await Customer.findOneAndUpdate(
  {
    _id: customerId,
    version: expectedVersion
  },
  {
    $set: {
      address: newAddress
    },
    $inc: {
      version: 1
    }
  },
  {
    new: true,
    runValidators: true
  }
);

if (!updatedCustomer) {
  return res.status(412).json({
    code: "VERSION_CONFLICT",
    message: "Customer record has changed."
  });
}
```

If another service already updated version 11 to version 12, Employee A's version 10 update cannot silently overwrite version 12.

Every service modifying the customer must follow the same versioning contract.

For sensitive operations, permission validation and the update's authorization acceptance point must also be coordinated. A normal permission check at request start does not guarantee that permission remains valid at commit time.

## **7. WebSocket permission-change notifications**

For immediate frontend updates, I would use WebSockets or Server-Sent Events.

When the administrator revokes permission, the authorization service publishes:

```json
{
  "event": "AUTHORIZATION_CHANGED",
  "userId": "EMP101",
  "authorizationVersion": 9
}
```

Employee A's frontend receives the event.

It should:

1. Refresh the current authorization context.
2. Remove unauthorized edit controls.
3. Cancel relevant pending client operations where possible.
4. Prevent late responses from changing unauthorized UI state.
5. Remove sensitive cache entries if read permission was also revoked.

Example:

```javascript
socket.on("AUTHORIZATION_CHANGED", async () => {
  await queryClient.cancelQueries({
    queryKey: customerKeys.all
  });

  await refreshCurrentUser();

  queryClient.invalidateQueries({
    queryKey: customerKeys.all
  });
});
```

For actual security, the backend must enforce the permission change even if the WebSocket notification is delayed or missed.

Revalidate on reconnect and browser focus as well.

## **8. Put everything together**

I would create one centralized cache reconciliation function.

```javascript
function reconcileCustomerCache(
  queryClient,
  customerId,
  incomingCustomer
) {
  queryClient.setQueryData(
    customerKeys.detail(customerId),
    current => {
      if (!current) return incomingCustomer;

      // Never overwrite newer server data
      if (incomingCustomer.version < current.version) {
        return current;
      }

      return incomingCustomer;
    }
  );
}
```

Then use it in the mutation:

```javascript
function useUpdateCustomer(id) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ changes, version }) => {
      const response = await api.patch(
        `/customers/${id}`,
        changes,
        {
          headers: {
            "If-Match": `"customer-${id}-v${version}"`
          }
        }
      );

      return response.data;
    },

    onSuccess: (updatedCustomer) => {
      reconcileCustomerCache(
        queryClient,
        id,
        updatedCustomer
      );

      queryClient.invalidateQueries({
        queryKey: customerKeys.lists()
      });
    },

    onError: async (error) => {
      const status = error.response?.status;

      if (status === 403 || status === 412) {
        await queryClient.invalidateQueries({
          queryKey: customerKeys.detail(id)
        });
      }
    }
  });
}
```

This is a simplified example. A production implementation should also handle:

- Authorization error codes separately from version conflicts.
- Preserving user-entered unsaved changes.
- Concurrent optimistic mutations.
- ETag generation and parsing.
- Cache reconciliation for all affected query representations.
- Unknown mutation outcomes after network timeouts.

## **9. Complete architecture**

**Employee A updates customer**

Optimistic React Query update

**Backend authorization + OCC**

Check permission and expected customer version

Accepted

**Version 11**

Database commit

Revoked / conflict

**Reject**

403 / 412

**WebSocket authorization notification**

Refresh permission context and cancel unnecessary work

**Version-aware React Query reconciliation**

Accept newer data; reject stale responses

## **Interview-ready conclusion**

"I would solve this at multiple layers. On the backend, I would use optimistic concurrency control with version numbers or ETags so that stale writes cannot overwrite newer records. On the frontend, I would compare incoming response versions before updating the React Query cache. I would use request sequencing to prevent out-of-order frontend responses, and cancellation to stop unnecessary work.

For authorization, I would use authorization versioning and WebSocket notifications to update the UI immediately. However, backend authorization remains authoritative because notifications can be missed.

The final design ensures that stale responses cannot overwrite newer customer data, revoked permissions are respected, and all components converge toward the latest authoritative server state."

## **Next challenge: Distributed transaction and authorization consistency**

**Scenario: Permission revoked after authorization but before database commit**

A customer initiates a ₹50,000 transfer.

1. Authorization Service approves `transfer:create`.
2. Banking Service starts a database transaction.
3. Administrator revokes the user's transfer permission.
4. Authorization Service updates the permission.
5. Banking Service commits the debit using its earlier authorization result.

**Question:** How would you guarantee that a transaction cannot commit using a permission that was revoked before its commit point?

Consider:

- Time-of-check-to-time-of-use (TOCTOU).
- Authorization versioning.
- Database transaction isolation.
- Shared authorization guard.
- Distributed locks and fencing tokens.
- Linearizable authorization decisions.
