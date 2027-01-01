# Method 3: Handling Discrete Page Caching with updateQueryData

## Method 3: Handling Discrete Page Caching with `updateQueryData`

If you are using discrete page keys (`/posts?page=1`, `/posts?page=2`), each page resides in its own isolated cache slot. If a mutation alters an item, you can update specific page keys or use `updateQueryResult` across active subscriptions.

```javascript
// Mutation: Delete an item from page 1 cache
deletePostFromPage: builder.mutation({
  query: ({ id, page }) => ({
    url: `/posts/${id}`,
    method: 'DELETE',
  }),
  async onQueryStarted({ id, page }, { dispatch, queryFulfilled }) {
    // Optimistically or pessimistically remove item from specified page cache
    const patchResult = dispatch(
      postsApi.util.updateQueryData('getPostsByPage', page, (draftPage) => {
        const index = draftPage.items.findIndex((item) => item.id === id);
        if (index !== -1) {
          draftPage.items.splice(index, 1);
        }
      })
    );

    try {
      await queryFulfilled;
    } catch {
      patchResult.undo();
    }
  },
});

```

---

## Comparison Summary

| Approach                           | Best Used For                                      | Cache Structure                                     |
| ---------------------------------- | -------------------------------------------------- | --------------------------------------------------- |
| **`serializeQueryArgs` + `merge**` | Feeds, social streams, infinite scroll UI          | Single array accumulatively appended                |
| **Discrete Page Queries**          | Standard table pagination (`[<] Page 1, 2, 3 [>]`) | Keyed separately per page argument                  |
| **`updateQueryData`**              | Mutations modifying items inside paginated lists   | Directly alters Immer draft of targeted page/stream |

How do you combine Redux Toolkit's createEntityAdapter with RTK Query for normalized cache management?

Combining **Redux Toolkit’s `createEntityAdapter**` with **RTK Query** gives you the best of both worlds: RTK Query handles all network fetching, status tracking, and cache lifecycles, while `createEntityAdapter` normalizes the returned data into an efficient lookup structure (`{ ids: [], entities: {} }`).

This setup eliminates nested array loops when updating items, enforces consistent entity IDs, and provides performant pre-built selectors.

---

## 1. Set Up `createEntityAdapter`

First, create the entity adapter instance. You can provide a custom `selectId` if your entity doesn't use a standard `.id` property, and a `sortComparer` if you want entities automatically sorted in state.

```javascript
// features/users/usersSlice.js
import { createEntityAdapter } from '@reduxjs/toolkit';

// Initialize the entity adapter
export const usersAdapter = createEntityAdapter({
  selectId: (user) => user.id,
  sortComparer: (a, b) => a.name.localeCompare(b.name),
});

// Extract initial state shape: { ids: [], entities: {} }
export const initialUsersState = usersAdapter.getInitialState();

```

---

## 2. Integrate with RTK Query Endpoints

In your API slice, use **`transformResponse`** to convert raw API arrays into normalized entity state structures, and use **`usersAdapter` CRUD methods** inside `updateQueryData` recipes for updates.

```javascript
// features/users/usersApi.js
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { usersAdapter, initialUsersState } from './usersSlice';

export const usersApi = createApi({
  reducerPath: 'usersApi',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  tagTypes: ['Users'],
  endpoints: (builder) => ({

    // 1. QUERY: Fetch all users and normalize the response
    getUsers: builder.query({
      query: () => '/users',
      // Transform incoming Array [...] into Normalized Object { ids: [...], entities: {...} }
      transformResponse: (responseData) => {
        return usersAdapter.setAll(initialUsersState, responseData);
      },
      providesTags: (result) =>
        result
          ? [
              { type: 'Users', id: 'LIST' },
              ...result.ids.map((id) => ({ type: 'Users', id })),
            ]
          : [{ type: 'Users', id: 'LIST' }],
    }),

    // 2. MUTATION: Update a user using normalized adapter methods
    updateUser: builder.mutation({
      query: ({ id, ...patch }) => ({
        url: `/users/${id}`,
        method: 'PATCH',
        body: patch,
      }),
      async onQueryStarted({ id, ...patch }, { dispatch, queryFulfilled }) {
        // Optimistically update normalized cache entry
        const patchResult = dispatch(
          usersApi.util.updateQueryData('getUsers', undefined, (draft) => {
            // usersAdapter.updateOne accepts { id, changes }
            usersAdapter.updateOne(draft, { id, changes: patch });
          })
        );

        try {
          await queryFulfilled;
        } catch {
          patchResult.undo();
        }
      },
    }),

    // 3. MUTATION: Add a new user
    addUser: builder.mutation({
      query: (newUser) => ({
        url: '/users',
        method: 'POST',
        body: newUser,
      }),
      async onQueryStarted(newUser, { dispatch, queryFulfilled }) {
        try {
          const { data: createdUser } = await queryFulfilled;
          dispatch(
            usersApi.util.updateQueryData('getUsers', undefined, (draft) => {
              // Add new entity to normalized state effortlessly
              usersAdapter.addOne(draft, createdUser);
            })
          );
        } catch {}
      },
    }),

    // 4. MUTATION: Delete a user
    deleteUser: builder.mutation({
      query: (id) => ({
        url: `/users/${id}`,
        method: 'DELETE',
      }),
      async onQueryStarted(id, { dispatch, queryFulfilled }) {
        const patchResult = dispatch(
          usersApi.util.updateQueryData('getUsers', undefined, (draft) => {
            // Remove entity by ID
            usersAdapter.removeOne(draft, id);
          })
        );
        try {
          await queryFulfilled;
        } catch {
          patchResult.undo();
        }
      },
    }),

  }),
});

export const {
  useGetUsersQuery,
  useUpdateUserMutation,
  useAddUserMutation,
  useDeleteUserMutation,
} = usersApi;

```

---

## 3. Creating Memorized Entity Selectors

To derive data efficiently from the normalized query result, export customized selectors using `usersAdapter.getSelectors()`.

```javascript
// features/users/usersSelectors.js
import { createSelector } from '@reduxjs/toolkit';
import { usersApi } from './usersApi';
import { usersAdapter, initialUsersState } from './usersSlice';

// 1. Create base selector for the getUsers query result
const selectUsersQueryResult = usersApi.endpoints.getUsers.select();

// 2. Select the normalized data object ({ ids, entities }) or fallback to initial state
const selectUsersData = createSelector(
  selectUsersQueryResult,
  (result) => result.data ?? initialUsersState
);

// 3. Generate adapter selectors parameterized for this RTK Query cache
export const {
  selectAll: selectAllUsers,
  selectById: selectUserById,
  selectIds: selectUserIds,
  selectTotal: selectTotalUsers,
} = usersAdapter.getSelectors((state) => selectUsersData(state));

```

---

## 4. Consuming Normalized Data in Components

Now components can subscribe to individual items by ID with $O(1)$ complexity, preventing unnecessary re-renders across the list:

```javascript
import React from 'react';
import { useSelector } from 'react-redux';
import { useGetUsersQuery } from './usersApi';
import { selectAllUsers, selectUserById } from './usersSelectors';

// List Component
export function UserList() {
  // Triggers API fetch and populates cache
  const { isLoading, isError } = useGetUsersQuery();
  const users = useSelector(selectAllUsers);

  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Error loading users.</div>;

  return (
    <ul>
      {users.map((user) => (
        <UserListItem key={user.id} userId={user.id} />
      ))}
    </ul>
  );
}

// Individual Item Component (Only re-renders if its specific entity changes)
export function UserListItem({ userId }) {
  const user = useSelector((state) => selectUserById(state, userId));

  return <li>{user.name} - {user.email}</li>;
}

```

---

## Summary of Benefits

| Feature              | Without `createEntityAdapter`                 | With `createEntityAdapter`                                   |
| -------------------- | --------------------------------------------- | ------------------------------------------------------------ |
| **Cache Structure**  | Raw array: `[{ id: 1 }, { id: 2 }]`           | Normalized: `{ ids: [1, 2], entities: { 1: {}, 2: {} } }`    |
| **Lookup Time**      | $O(N)$ (`array.find(item => item.id === id)`) | $O(1)$ (`entities[id]`)                                      |
| **Immer Mutations**  | Manual `findIndex`, `splice`, `push`          | Utility calls: `addOne`, `updateOne`, `removeOne`, `setAll`  |
| **List Performance** | Updating 1 item re-evaluates whole array      | Updating 1 item only re-renders the targeted child component |

How do you normalize nested relational data (like posts with comments and authors) using createEntityAdapter and normalizr in RTK Query?

To normalize deeply nested relational data (like a post containing embedded `author` and `comments` arrays) returned by an API, you combine **RTK Query** with **Normalizr** (or `normalbae` / modern schema packages) and **Redux Toolkit’s `createEntityAdapter**`.

Normalizr flattens nested API JSON into distinct normalized tables, which you then insert into entity adapter structures inside RTK Query's `transformResponse`.

---

## 1. Define Normalizr Schemas

Define schemas that describe the relationships between your entities:

```javascript
// features/api/schemas.js
import { schema } from 'normalizr';

// Define entity schemas with unique ID attributes
export const userSchema = new schema.Entity('users');

export const commentSchema = new schema.Entity('comments', {
  author: userSchema, // Comments have an embedded author
});

export const postSchema = new schema.Entity('posts', {
  author: userSchema,     // Post has an embedded author
  comments: [commentSchema], // Post contains an array of comments
});

// Define list schemas for collection responses
export const postListSchema = [postSchema];

```

---

## 2. Initialize Entity Adapters

Create dedicated entity adapters for each entity type in your relational graph:

```javascript
// features/api/adapters.js
import { createEntityAdapter } from '@reduxjs/toolkit';

export const postsAdapter = createEntityAdapter();
export const usersAdapter = createEntityAdapter();
export const commentsAdapter = createEntityAdapter();

```

---

## 3. Transform and Normalize Response in RTK Query

Use `normalize` inside RTK Query's `transformResponse` to flatten the nested payload into separate entity dictionary shapes.

```javascript
// features/api/postsApi.js
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { normalize } from 'normalizr';
import { postListSchema, postSchema } from './schemas';
import { postsAdapter, usersAdapter, commentsAdapter } from './adapters';

export const postsApi = createApi({
  reducerPath: 'postsApi',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  tagTypes: ['Posts', 'Users', 'Comments'],
  endpoints: (builder) => ({
    
    // FETCH ALL POSTS (Returns normalized relational tables)
    getPosts: builder.query({
      query: () => '/posts-with-details',
      transformResponse: (response) => {
        // 1. Flatten the nested JSON payload using normalizr
        const normalized = normalize(response, postListSchema);

        // normalized.entities = { posts: {...}, users: {...}, comments: {...} }
        // normalized.result = [postId1, postId2, ...]

        // 2. Populate each adapter with its respective normalized table
        return {
          posts: postsAdapter.setAll(
            postsAdapter.getInitialState(),
            normalized.entities.posts || {}
          ),
          users: usersAdapter.setAll(
            usersAdapter.getInitialState(),
            normalized.entities.users || {}
          ),
          comments: commentsAdapter.setAll(
            commentsAdapter.getInitialState(),
            normalized.entities.comments || {}
          ),
        };
      },
      providesTags: (result) =>
        result
          ? [
              { type: 'Posts', id: 'LIST' },
              ...result.posts.ids.map((id) => ({ type: 'Posts', id })),
              ...result.users.ids.map((id) => ({ type: 'Users', id })),
              ...result.comments.ids.map((id) => ({ type: 'Comments', id })),
            ]
          : [{ type: 'Posts', id: 'LIST' }],
    }),

    // ADD A COMMENT (Pessimistically update comments table & post's comment ID array)
    addComment: builder.mutation({
      query: ({ postId, text }) => ({
        url: `/posts/${postId}/comments`,
        method: 'POST',
        body: { text },
      }),
      async onQueryStarted({ postId }, { dispatch, queryFulfilled }) {
        try {
          const { data: rawComment } = await queryFulfilled;
          
          // Normalize newly created comment
          const normalized = normalize(rawComment, commentSchema);
          const newComment = normalized.entities.comments[normalized.result];
          const newAuthor = normalized.entities.users?.[newComment.author];

          dispatch(
            postsApi.util.updateQueryData('getPosts', undefined, (draft) => {
              // A. Add new comment to comments table
              commentsAdapter.addOne(draft.comments, newComment);
              
              // B. Add author if present
              if (newAuthor) {
                usersAdapter.addOne(draft.users, newAuthor);
              }

              // C. Append comment ID to target post's comment ID array
              const post = draft.posts.entities[postId];
              if (post) {
                post.comments.push(newComment.id);
              }
            })
          );
        } catch {}
      },
    }),

  }),
});

export const { useGetPostsQuery, useAddCommentMutation } = postsApi;

```

---

## 4. Efficient Relational Selectors

Create memoized selectors using `createSelector` to rejoin entities by ID when rendered by React components:

```javascript
// features/api/postSelectors.js
import { createSelector } from '@reduxjs/toolkit';
import { postsApi } from './postsApi';
import { postsAdapter, usersAdapter, commentsAdapter } from './adapters';

// Base Query Selector
const selectPostsQueryResult = postsApi.endpoints.getPosts.select();

// Select sub-tables from normalized query response
const selectNormalizedData = createSelector(
  selectPostsQueryResult,
  (result) => result.data
);

// Adapter Selectors
export const selectPostsTable = createSelector(
  selectNormalizedData,
  (data) => data?.posts ?? postsAdapter.getInitialState()
);

export const selectUsersTable = createSelector(
  selectNormalizedData,
  (data) => data?.users ?? usersAdapter.getInitialState()
);

export const selectCommentsTable = createSelector(
  selectNormalizedData,
  (data) => data?.comments ?? commentsAdapter.getInitialState()
);

// Generated Entity Selectors
export const { selectAll: selectAllPosts, selectById: selectPostById } =
  postsAdapter.getSelectors(selectPostsTable);

export const { selectById: selectUserById } =
  usersAdapter.getSelectors(selectUsersTable);

export const { selectById: selectCommentById } =
  commentsAdapter.getSelectors(selectCommentsTable);

```

---

## 5. UI Rendering with Relational Lookups

Components subscribe only to entity IDs, looking up authors and comments on demand. This keeps components completely decoupled and prevents re-render cascades.

```javascript
import React from 'react';
import { useSelector } from 'react-redux';
import { useGetPostsQuery } from './postsApi';
import {
  selectAllPosts,
  selectPostById,
  selectUserById,
  selectCommentById,
} from './postSelectors';

// 1. Main Posts List
export function Feed() {
  const { isLoading } = useGetPostsQuery();
  const posts = useSelector(selectAllPosts);

  if (isLoading) return <div>Loading...</div>;

  return (
    <div>
      {posts.map((post) => (
        <PostCard key={post.id} postId={post.id} />
      ))}
    </div>
  );
}

// 2. Post Item Component
function PostCard({ postId }) {
  const post = useSelector((state) => selectPostById(state, postId));
  const author = useSelector((state) => selectUserById(state, post.author));

  return (
    <article style={{ border: '1px solid #ccc', margin: '10px', padding: '10px' }}>
      <h2>{post.title}</h2>
      <p>By {author?.name}</p>
      
      <h4>Comments ({post.comments.length})</h4>
      {post.comments.map((commentId) => (
        <CommentItem key={commentId} commentId={commentId} />
      ))}
    </article>
  );
}

// 3. Comment Item Component (Only re-renders if this specific comment updates)
function CommentItem({ commentId }) {
  const comment = useSelector((state) => selectCommentById(state, commentId));
  const author = useSelector((state) => selectUserById(state, comment?.author));

  if (!comment) return null;

  return (
    <div style={{ marginLeft: '20px' }}>
      <strong>{author?.name}:</strong> {comment.text}
    </div>
  );
}

```

---

## Data Transformation Summary

```text
API Payload (Nested):
{
  id: "p1",
  title: "Redux Normalization",
  author: { id: "u1", name: "Alice" },
  comments: [
    { id: "c1", text: "Great post!", author: { id: "u2", name: "Bob" } }
  ]
}

                  │  normalizr + transformResponse
                  ▼

RTK Query Cache State (Flat Tables):
{
  posts:    { ids: ["p1"], entities: { "p1": { id: "p1", title: "...", author: "u1", comments: ["c1"] } } },
  users:    { ids: ["u1", "u2"], entities: { "u1": { id: "u1", name: "Alice" }, "u2": { id: "u2", name: "Bob" } } },
  comments: { ids: ["c1"], entities: { "c1": { id: "c1", text: "...", author: "u2" } } }
}

```

How do you handle pagination or infinite scroll caching with RTK Query and updateQueryData?

How do you handle pagination or infinite scroll caching with RTK Query and updateQueryData?

How do you write a custom fetchBaseQuery wrapper in RTK Query to automatically handle auth headers and token refresh?

To automatically handle authentication headers (JWT access tokens) and token refresh (re-authentication when a 401 Unauthorized occurs), you wrap RTK Query's `fetchBaseQuery` in a **custom baseQuery function**.

This pattern uses:

1. `prepareHeaders` to automatically inject the Bearer token into every request.
2. `Mutex` from `async-mutex` to prevent race conditions (preventing multiple concurrent failed requests from triggering duplicate refresh token API calls).

---

## 1. Complete Custom `baseQuery` Setup

```javascript
// api/baseQueryWithReauth.js
import { fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { Mutex } from 'async-mutex';
import { tokenReceived, loggedOut } from '../features/auth/authSlice';

// Create a mutex instance to lock concurrent refresh attempts
const mutex = new Mutex();

// 1. Raw baseQuery with automatic auth header injection
const rawBaseQuery = fetchBaseQuery({
  baseUrl: 'https://api.example.com',
  prepareHeaders: (headers, { getState }) => {
    // Read token from Redux auth state
    const token = getState().auth.accessToken;
    if (token) {
      headers.set('authorization', `Bearer ${token}`);
    }
    return headers;
  },
});

// 2. Custom wrapper handling 401 errors and re-authentication
export const baseQueryWithReauth = async (args, api, extraOptions) => {
  // Wait until any active token refresh finishes before sending the request
  await mutex.waitForUnlock();

  // Execute the original query request
  let result = await rawBaseQuery(args, api, extraOptions);

  // If the request fails with a 401 Unauthorized error
  if (result.error && result.error.status === 401) {
    // Check if another request is already refreshing the token
    if (!mutex.isLocked()) {
      const release = await mutex.acquire();

      try {
        const refreshToken = api.getState().auth.refreshToken;

        // Attempt to refresh the access token
        const refreshResult = await rawBaseQuery(
          {
            url: '/auth/refresh',
            method: 'POST',
            body: { refreshToken },
          },
          api,
          extraOptions
        );

        if (refreshResult.data) {
          // Store the new token in Redux state
          api.dispatch(tokenReceived(refreshResult.data));

          // Retry the original query with the new token
          result = await rawBaseQuery(args, api, extraOptions);
        } else {
          // Refresh failed (e.g., refresh token expired) -> log out user
          api.dispatch(loggedOut());
        }
      } finally {
        // Release the mutex lock for queued requests
        release();
      }
    } else {
      // Wait for the active refresh to finish, then retry the request
      await mutex.waitForUnlock();
      result = await rawBaseQuery(args, api, extraOptions);
    }
  }

  return result;
};

```

---

## 2. Using the Custom Wrapper in `createApi`

Pass `baseQueryWithReauth` as the `baseQuery` parameter when initializing your API slice:

```javascript
// api/apiSlice.js
import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQueryWithReauth } from './baseQueryWithReauth';

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: baseQueryWithReauth, // Use the wrapper
  tagTypes: ['User'],
  endpoints: (builder) => ({
    getUserProfile: builder.query({
      query: () => '/user/profile',
    }),
  }),
});

export const { useGetUserProfileQuery } = apiSlice;

```

---

## Flow Overview

```text
       Outgoing API Request
                 │
                 ▼
       prepareHeaders() adds "Authorization: Bearer <token>"
                 │
                 ▼
        Execute rawBaseQuery
                 │
      ┌──────────┴──────────┐
      ▼                     ▼
 HTTP 200 OK           HTTP 401 Unauthorized
 (Return Data)              │
                            ▼
                    Acquire Mutex Lock
                            │
                            ▼
                   Call /auth/refresh
                            │
                 ┌──────────┴──────────┐
                 ▼                     ▼
          Refresh Succeeds      Refresh Fails
                 │                     │
                 ▼                     ▼
      1. Store New Token     1. Dispatch loggedOut()
      2. Retry Original      2. Redirect to Login
         Request

```

---

## Why Use `Mutex`?

If 5 components mount simultaneously and trigger 5 concurrent API requests with an expired token:

- **Without Mutex:** All 5 requests receive a 401 error at the exact same time, firing **5 separate refresh token API calls**. This leads to race conditions and invalidates tokens prematurely.
- **With Mutex:** The first request locks the mutex and refreshes the token. The remaining 4 requests wait in queue until the refresh succeeds, then retry automatically with the new access token.
