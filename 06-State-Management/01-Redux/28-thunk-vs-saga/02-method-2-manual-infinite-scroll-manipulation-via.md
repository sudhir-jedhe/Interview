# Method 2: Manual Infinite Scroll Manipulation via updateQueryData

## Method 2: Manual Infinite Scroll Manipulation via `updateQueryData`

When a user performs a mutation (like adding or deleting an item from an infinite scrolling list), you can use `updateQueryData` inside `onQueryStarted` to modify the merged array directly.

### Example: Prepending a New Post to an Infinite Scroll List

```javascript
addPostToInfiniteList: builder.mutation({
  query: (newPostData) => ({
    url: '/posts',
    method: 'POST',
    body: newPostData,
  }),
  async onQueryStarted(newPostData, { dispatch, queryFulfilled }) {
    try {
      // Wait for the post creation to succeed on the server
      const { data: createdPost } = await queryFulfilled;

      // Update the infinite scroll cache entry
      dispatch(
        postsApi.util.updateQueryData(
          'getInfinitePosts',
          undefined, // Passing undefined matches the serializeQueryArgs key
          (draftCache) => {
            if (draftCache?.items) {
              // Prepend the new post to the top of the infinite list
              draftCache.items.unshift(createdPost);
            }
          }
        )
      );
    } catch {
      // Error handling if creation fails
    }
  },
});

```

---

