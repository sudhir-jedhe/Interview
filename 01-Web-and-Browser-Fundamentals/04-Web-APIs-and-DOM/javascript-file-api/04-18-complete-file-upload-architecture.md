# **18. Complete file-upload architecture**

This is how I would design a production-oriented React upload manager.

## **React File Upload Manager**

**File selection**

Input / Drag and Drop

**Validation layer**

Type, size, file identity

**Upload job manager**

Unique IDs, status, retries, cancellation

**Concurrency pool**

**Worker 1**

**Worker 2**

**Worker 3**

Maximum three active uploads

**Upload service**

Chunking, progress, retry, resume

**Backend / Object Storage**

Validation, storage, assembly, finalization

### **Suggested React project structure**

```plaintext
src/
├── components/
│   ├── FileDropZone.tsx
│   ├── FileList.tsx
│   ├── FilePreview.tsx
│   ├── UploadProgress.tsx
│   └── UploadControls.tsx
│
├── hooks/
│   ├── useFileUpload.ts
│   └── useUploadQueue.ts
│
├── services/
│   ├── uploadService.ts
│   ├── chunkService.ts
│   └── fileValidation.ts
│
├── workers/
│   └── uploadWorker.ts
│
├── types/
│   └── upload.types.ts
│
└── App.tsx
```

## **19. Test your understanding**

**File API knowledge check**

0/5 answered

**1. Which API is generally preferable for local image previews?**

FileReader.readAsDataURL()

URL.createObjectURL()

performance.now()

**2. What is the best approach for uploading a 2 GB file?**

Convert the entire file to Base64

Use chunked or multipart upload

Store it in localStorage

**3. What is the purpose of an idempotency key?**

Compress a file

Prevent duplicate server-side operations

Calculate upload progress

**4. How do you limit concurrent uploads to three?**

Promise.all on every file

A worker pool with three workers

Three separate file inputs

**5. Does aborting Fetch guarantee the server deletes a partially received file?**

Yes, always

No, server cleanup is separate

Only for image files

Submit answers

**My recommendation for interview preparation:** Implement the upload manager as one complete React + TypeScript application. Prioritize the three-worker queue, unique job IDs, per-file progress, cancellation, retry, and resumable chunk uploads. Those features demonstrate much stronger senior-level engineering skills than a basic file input component.

