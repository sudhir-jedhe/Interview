# Method 1: Modern RTK Query Infinite Scroll (serializeQueryArgs + merge)

## Method 1: Modern RTK Query Infinite Scroll (`serializeQueryArgs` + `merge`)

RTK Query has built-in support for merging Paginated API results directly in the endpoint definition.

```javascript
// features/posts/postsApi.js
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const postsApi = createApi({
  reducerPath: 'postsApi',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  endpoints: (builder) => ({
    getInfinitePosts: builder.query({
      query: (page = 1) => `/posts?page=${page}&limit=10`,
      
      // 1. Force RTK Query to treat all page numbers as part of ONE cache entry key
      serializeQueryArgs: ({ endpointName }) => {
        return endpointName;
      },

      // 2. Merge incoming page results with existing cached array
      merge: (currentCache, responseData, { arg: page }) => {
        if (page === 1) {
          // Reset cache if fetching page 1 (e.g., pull-to-refresh)
          return responseData;
        }
        // Append new page items to current cached list
        currentCache.items.push(...responseData.items);
        currentCache.hasMore = responseData.hasMore;
      },

      // 3. Refetch when page 1 is requested, otherwise keep current cache
      forceRefetch({ currentArg, previousArg }) {
        return currentArg !== previousArg;
      },
    }),
  }),
});

export const { useGetInfinitePostsQuery } = postsApi;

```

---

