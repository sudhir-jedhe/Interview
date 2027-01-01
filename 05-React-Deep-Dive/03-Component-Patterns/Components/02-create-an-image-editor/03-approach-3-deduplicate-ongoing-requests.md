# Approach 3: Deduplicate ongoing requests

### **Approach 3: Deduplicate ongoing requests**

```javascript
const pendingJobs = new Map();

async function processDeduplicated(file, settings) {
  const key = createCacheKey(file, settings);

  if (pendingJobs.has(key)) {
    return pendingJobs.get(key);
  }

  const promise = processImage(file, settings);

  pendingJobs.set(key, promise);

  try {
    return await promise;
  } finally {
    pendingJobs.delete(key);
  }
}
```

**Production considerations:**

- Use a content hash for stronger image identity.
- Limit cache size with an LRU strategy.
- Revoke Object URLs when evicting cached Blob previews.
- Include every transformation parameter in the cache key.
- Handle failed promises so they are not cached permanently.

## **Important concepts for your senior React interview**

| Question                  | Core concept                      |
| ------------------------- | --------------------------------- |
| Worker crash              | Error handling and recovery       |
| Old result overwrites new | Race conditions and job IDs       |
| Progress reporting        | Worker messaging                  |
| Arbitrary rotation        | Canvas transformations            |
| Accurate cropping         | Coordinate transformations        |
| Undo/redo                 | Command Pattern and history       |
| Browser compatibility     | Feature detection and fallback    |
| Duplicate processing      | Caching and request deduplication |

## **Practical coding challenge**

Senior-level exercise

Build an image editor with these requirements:

1. Upload multiple images.
2. Process images using a worker pool of three workers.
3. Show individual progress for each image.
4. Support arbitrary rotation and cropping.
5. Implement undo/redo.
6. Cancel an individual processing job.
7. Prevent stale results from updating the UI.
8. Cache completed transformations.
9. Recover gracefully if a worker crashes.

**My recommendation:** Implement the worker pool, job IDs, cancellation, and progress tracking first. These four concepts demonstrate a strong understanding of asynchronous architecture and concurrency in JavaScript.

I'll build this as a **React + Vite image editor** with a fixed pool of three Web Workers. It will include per-image progress, arbitrary rotation, crop controls, undo/redo, individual cancellation, stale-result protection, caching, and worker recovery.

The implementation will keep the original uploaded files unchanged and store transformation settings as history, rather than keeping a full copy of every edited image.

**Project files created**

**React Image Editor**

Vite · React · Web Workers · ZIP project

Ready

Download the complete project

### **What's included**

| Requirement             | Implementation                           |
| ----------------------- | ---------------------------------------- |
| Multiple uploads        | Multiple file input                      |
| Three workers           | Fixed worker pool and queue              |
| Individual progress     | Per-image progress and status            |
| Rotation and cropping   | Arbitrary angles and crop controls       |
| Undo/redo               | Transformation history                   |
| Individual cancellation | Job cancellation and worker replacement  |
| Stale-result protection | Job IDs and settings keys                |
| Transformation cache    | In-memory cache, limited to 12 entries   |
| Worker crash recovery   | Replace failed worker and continue queue |

### **Run the application**

Extract the ZIP, open the project directory, and run:

```bash
npm install
npm run dev
```

### **Important implementation notes**

- Crop coordinates are relative to the rotated image.
- The preview is downscaled; final processing uses the original image.
- Crop controls currently use sliders rather than draggable handles.
- Worker crashes mark the affected job as failed and replace the worker. You can retry the job.
- Very large images can consume substantial memory after decoding.

**Validation:** The worker and worker-pool JavaScript passed Node syntax checks. I couldn't complete the Vite production build because dependency installation timed out in this environment.

A useful next enhancement would be draggable crop handles with accurate coordinate conversion after arbitrary rotation.
