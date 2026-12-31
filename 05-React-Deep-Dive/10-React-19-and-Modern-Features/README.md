# Study Guide: 10-React-19-and-Modern-Features

> **Track:** [05-React-Deep-Dive](../README.md) · **Full Track Index:** [INDEX.md](../INDEX.md) · **Interview Hub:** [00-INTERVIEW-HUB.md](../../14-Interview-Preparation-and-Mastery/00-INTERVIEW-HUB.md)  
> **Notes:** `144` · **With code examples:** `138` (96%)

## Sub-Modules

- [how to configure Webpack](how%20to%20configure%20Webpack/) (`1` notes)
- [server-actions-and-forms](server-actions-and-forms/README.md) (`63` notes)
- [server-components-rsc](server-components-rsc/README.md) (`30` notes)
- [ssr-ssg-streaming](ssr-ssg-streaming/README.md) (`10` notes)
- [use-api-and-react-19](use-api-and-react-19/README.md) (`36` notes)

## Recommended Sequential Study Order

Follow steps **1 → 5** so theory builds naturally into code, quizzes, and hands-on practice.

### Step 1: Fundamentals & Core Concepts (10)

- [React-19-Resource-Preloading.md](01-react-19-resource-preloading.md)
- [Explain how React 19 Server Actions work under the hood with Server Component...](server-components-rsc/28-explain-how-react-19-server-actions-work-under-the-hood.md)
- [How to Use Client and Server Components in React.md](server-components-rsc/04-how-to-use-client-and-server-components-in-react.md)
- [React Server Components.md](server-components-rsc/03-react-server-components.md)
- [What is Code Splitting, TreeShaking, Hydration in React?.md](server-components-rsc/01-what-is-code-splitting-treeshaking-hydration-in-react.md) ✅
- [Server-Side Rendering (SSR) in ReactJS.md](ssr-ssg-streaming/01-server-side-rendering-ssr-in-reactjs.md)
- [What are the key features introduced in React 19? in detail.md](use-api-and-react-19/03-what-are-the-key-features-introduced-in-react-19-in-detail.md) ✅
- [What is the React Compiler?.md](use-api-and-react-19/04-what-is-the-react-compiler.md) ✅
- [What is the new use() API and how does it differ from traditional hooks?.md](use-api-and-react-19/02-what-is-the-new-use-api-and-how-does-it-differ-from.md) ✅
- [With the React Compiler handling automatic memoization, are useMemo and useCa...](use-api-and-react-19/09-with-the-react-compiler-handling-automatic-memoization.md)

### Step 2: Deep Dive, Comparisons & Internals (30)

- [What's the difference between useTransition and useDeferredValue?.md](02-what-s-the-difference-between-usetransition-and.md) ✅
- [Compare controlled vs uncontrolled form patterns in React 19 with form action...](server-actions-and-forms/61-compare-controlled-vs-uncontrolled-form-patterns-in-react.md) ✅
- [How do you reconcile and deduplicate temporary optimistic IDs with permanent ...](server-actions-and-forms/15-how-do-you-reconcile-and-deduplicate-temporary-optimistic.md) ✅
- [How does React 19 automatically handle form reset behaviors after successful ...](server-actions-and-forms/09-how-does-react-19-automatically-handle-form-reset.md) ✅
- [How does React 19 simplify form state management with Actions?.md](server-actions-and-forms/11-how-does-react-19-simplify-form-state-management-with.md) ✅
- [How does React 19 useOptimistic interact with form auto-resets and server rol...](server-actions-and-forms/10-how-does-react-19-useoptimistic-interact-with-form-auto.md) ✅
- [How does React.cache() interact with Server Action revalidation when using us...](server-actions-and-forms/25-how-does-react-cache-interact-with-server-action.md) ✅
- [How does progressive enhancement work with React 19 form actions when JavaScr...](server-actions-and-forms/16-how-does-progressive-enhancement-work-with-react-19-form.md) ✅
- [How does useFormStatus allow nested child components to read parent form pend...](server-actions-and-forms/12-how-does-useformstatus-allow-nested-child-components-to.md) ✅
- [How does useOptimistic handle multiple rapid concurrent form submissions in R...](server-actions-and-forms/13-how-does-useoptimistic-handle-multiple-rapid-concurrent.md) ✅
- [React 19 Action hooks vs useEffect data mutations.md](server-actions-and-forms/17-react-19-action-hooks-vs-useeffect-data-mutations.md) ✅
- [Explain the internal architecture and structure of the React Server Component...](server-components-rsc/29-explain-the-internal-architecture-and-structure-of-the.md) ✅
- [How does React serialize and stream props across Server-to-Client Component b...](server-components-rsc/16-how-does-react-serialize-and-stream-props-across-server.md) ✅
- [How does hydration work in React, and what causes hydration mismatches?.md](server-components-rsc/19-how-does-hydration-work-in-react-and-what-causes.md) ✅
- [How does prop serialization work across the RSC boundary between Server and C...](server-components-rsc/15-how-does-prop-serialization-work-across-the-rsc-boundary.md) ✅
- [How would you design a pure React 19 micro-frontend runtime architecture util...](server-components-rsc/30-how-would-you-design-a-pure-react-19-micro-frontend.md) ✅
- [What's the difference between Server Components and Client Components?.md](server-components-rsc/24-what-s-the-difference-between-server-components-and.md) ✅
- [CSR (Client-Side Rendering) vs SSR (Server-Side Rendering).md](ssr-ssg-streaming/08-csr-client-side-rendering-vs-ssr-server-side-rendering.md) ✅
- [CSR vs SSR.md](ssr-ssg-streaming/05-csr-vs-ssr.md) ✅
- [How does Selective Hydration with Suspense and streaming SSR work in React 18...](ssr-ssg-streaming/03-how-does-selective-hydration-with-suspense-and-streaming.md) ✅
- [Callback Refs vs useRef in React 19 - unmount, and cleanups in React 19.md](use-api-and-react-19/16-callback-refs-vs-useref-in-react-19-unmount-and-cleanups.md) ✅
- [How does React 19 handle native <title.md](use-api-and-react-19/06-how-does-react-19-handle-native-title.md) ✅
- [How does React 19 natively handle <style.md](use-api-and-react-19/14-how-does-react-19-natively-handle-style.md) ✅
- [How does React 19 useMemoCache allocate and manage memory inside Fiber nodes?.md](use-api-and-react-19/35-how-does-react-19-usememocache-allocate-and-manage-memory.md) ✅
- [How does React 19's native resource loading metadata management improve singl...](use-api-and-react-19/36-how-does-react-19-s-native-resource-loading-metadata.md) ✅
- [How does Suspense change or improve in React 19?.md](use-api-and-react-19/17-how-does-suspense-change-or-improve-in-react-19.md) ✅
- [How does the React 19 compiler optimize Context providers and consumers witho...](use-api-and-react-19/13-how-does-the-react-19-compiler-optimize-context-providers.md) ✅
- [How does the React 19 use() hook work for handling Promises and Context insid...](use-api-and-react-19/07-how-does-the-react-19-use-hook-work-for-handling-promises.md) ✅
- [How does the new ref prop mechanism simplify your code compared to React 18?.md](use-api-and-react-19/05-how-does-the-new-ref-prop-mechanism-simplify-your-code.md) ✅
- [Show a comparison between handling form data fetching and mutation in React 1...](use-api-and-react-19/23-show-a-comparison-between-handling-form-data-fetching-and.md) ✅

### Step 3: Code Examples & Practical Patterns (92)

- [How do modern bundlers like Vite and Next.js handle barrel file performance o...](04-how-do-modern-bundlers-like-vite-and-next-js-handle.md) ✅
- [Show me step-by-step how to configure custom barrel file rewriting in Next.js...](03-show-me-step-by-step-how-to-configure-custom-barrel-file.md) ✅
- [Vite for pure React 19 Server Components?.md](how%20to%20configure%20Webpack/01-vite-for-pure-react-19-server-components.md) ✅
- [Combine useOptimistic with useActionState error handling.md](server-actions-and-forms/47-combine-useoptimistic-with-useactionstate-error-handling.md) ✅
- [Differentiate between useActionState, useFormStatus, and useOptimistic.md](server-actions-and-forms/27-differentiate-between-useactionstate-useformstatus-and.md) ✅
- [Explain how React 19 hooks like useActionState, useOptimistic, and useFormSta...](server-actions-and-forms/36-explain-how-react-19-hooks-like-useactionstate.md) ✅
- [Explain how React Server Actions work alongside Server Components to handle f...](server-actions-and-forms/33-explain-how-react-server-actions-work-alongside-server.md) ✅
- [Explain how React Server Actions work under the hood and how they support pro...](server-actions-and-forms/63-explain-how-react-server-actions-work-under-the-hood-and.md) ✅
- [Explain how Server Actions work in React 19 and how they connect Client Compo...](server-actions-and-forms/28-explain-how-server-actions-work-in-react-19-and-how-they/README.md) ✅
- [Handling multi-step wizards with React 19 form actions.md](server-actions-and-forms/41-handling-multi-step-wizards-with-react-19-form-actions.md) ✅
- [How do React 19 Form Actions, useActionState, and useFormStatus work together...](server-actions-and-forms/14-how-do-react-19-form-actions-useactionstate-and.md) ✅
- [How do React 19 useActionState and useOptimistic replace complex useEffect mu...](server-actions-and-forms/49-how-do-react-19-useactionstate-and-useoptimistic-replace.md) ✅
- [How do you combine useActionState validation errors with useOptimistic form p...](server-actions-and-forms/26-how-do-you-combine-useactionstate-validation-errors-with.md) ✅
- [How do you combine useOptimistic and useActionState together to handle both i...](server-actions-and-forms/22-how-do-you-combine-useoptimistic-and-useactionstate.md) ✅
- [How do you generate and upload image thumbnails alongside full-size images us...](server-actions-and-forms/40-how-do-you-generate-and-upload-image-thumbnails-alongside.md) ✅
- [How do you generate secure, short-lived S3 presigned GET URLs inside Server A...](server-actions-and-forms/18-how-do-you-generate-secure-short-lived-s3-presigned-get.md) ✅
- [How do you handle API errors and show rollback toast notifications when using...](server-actions-and-forms/08-how-do-you-handle-api-errors-and-show-rollback-toast.md) ✅
- [How do you handle chained actions (like deleting or liking) on an optimistic ...](server-actions-and-forms/23-how-do-you-handle-chained-actions-like-deleting-or-liking.md) ✅
- [How do you handle multi-step file uploads and S3 presigned URLs with useActio...](server-actions-and-forms/44-how-do-you-handle-multi-step-file-uploads-and-s3.md) ✅
- [How do you handle multi-step form wizards with file uploads and binary FormDa...](server-actions-and-forms/38-how-do-you-handle-multi-step-form-wizards-with-file.md) ✅
- [How do you handle multi-step wizard forms and state persistence using React 1...](server-actions-and-forms/35-how-do-you-handle-multi-step-wizard-forms-and-state.md) ✅
- [How do you handle multiple concurrent undo toasts and cancellation queues in ...](server-actions-and-forms/29-how-do-you-handle-multiple-concurrent-undo-toasts-and.md) ✅
- [How do you handle runtime errors during an Async Action?.md](server-actions-and-forms/24-how-do-you-handle-runtime-errors-during-an-async-action/README.md) ✅
- [How do you integrate React Hook Form useFieldArray with React 19 useActionSta...](server-actions-and-forms/34-how-do-you-integrate-react-hook-form-usefieldarray-with.md) ✅
- [How do you integrate automated virus scanning on S3 file uploads using AWS La...](server-actions-and-forms/43-how-do-you-integrate-automated-virus-scanning-on-s3-file.md) ✅
- [How do you persist multi-step form drafts in Redis across page refreshes usin...](server-actions-and-forms/42-how-do-you-persist-multi-step-form-drafts-in-redis-across.md) ✅
- [How do you show interactive retry toast buttons when optimistic updates fail ...](server-actions-and-forms/32-how-do-you-show-interactive-retry-toast-buttons-when.md) ✅
- [How do you validate dynamic arrays of nested fields inside React Server Actio...](server-actions-and-forms/37-how-do-you-validate-dynamic-arrays-of-nested-fields.md) ✅
- [Implementing debounced autosave drafts with Server Actions.md](server-actions-and-forms/57-implementing-debounced-autosave-drafts-with-server-actions.md) ✅
- [In a pure React application, how do you handle state updates and optimistic U...](server-actions-and-forms/54-in-a-pure-react-application-how-do-you-handle-state.md) ✅
- [Managing complex multi-step forms with useActionState.md](server-actions-and-forms/39-managing-complex-multi-step-forms-with-useactionstate.md) ✅
- [Optimistic updates while streaming promises with useOptimistic.md](server-actions-and-forms/20-optimistic-updates-while-streaming-promises-with.md) ✅
- [React 19 Feature.md](server-actions-and-forms/31-react-19-feature.md) ✅
- [React Server Actions RSC payload and revalidation - revalidateTag), and optim...](server-actions-and-forms/19-react-server-actions-rsc-payload-and-revalidation.md) ✅
- [Server Action cryptographic security and CSRF protection.md](server-actions-and-forms/62-server-action-cryptographic-security-and-csrf-protection.md) ✅
- [Server Actions with file uploads and multipart wizard data.md](server-actions-and-forms/45-server-actions-with-file-uploads-and-multipart-wizard-data.md) ✅
- [Show a complete React 19 example of two concurrent forms using useOptimistic ...](server-actions-and-forms/52-show-a-complete-react-19-example-of-two-concurrent-forms.md) ✅
- [What are Actions in React 19?.md](server-actions-and-forms/01-what-are-actions-in-react-19.md) ✅
- [What are the best practices for structuring Server Action response types and ...](server-actions-and-forms/02-what-are-the-best-practices-for-structuring-server-action.md) ✅
- [What are the rules for managing async states across multiple concurrent form ...](server-actions-and-forms/03-what-are-the-rules-for-managing-async-states-across.md) ✅
- _...and 52 more — browse all in [Track INDEX.md](../INDEX.md)_

### Step 5: Practice, Problems & Challenges (12)

- [How do you implement an optimistic undo toast pattern using useOptimistic and...](server-actions-and-forms/50-how-do-you-implement-an-optimistic-undo-toast-pattern.md) ✅
- [How do you implement chunked multipart S3 uploads using presigned URLs with R...](server-actions-and-forms/60-how-do-you-implement-chunked-multipart-s3-uploads-using.md) ✅
- [How do you implement direct-to-S3 multipart uploads with chunking for multi-g...](server-actions-and-forms/59-how-do-you-implement-direct-to-s3-multipart-uploads-with.md) ✅
- [How do you implement direct-to-S3 presigned URL uploads with React 19 Server ...](server-actions-and-forms/56-how-do-you-implement-direct-to-s3-presigned-url-uploads.md) ✅
- [How do you implement instant UI feedback using the useOptimistic hook with Re...](server-actions-and-forms/48-how-do-you-implement-instant-ui-feedback-using-the.md) ✅
- [How do you implement multi-column Kanban board dragging across lists using Re...](server-actions-and-forms/58-how-do-you-implement-multi-column-kanban-board-dragging.md) ✅
- [How do you implement optimistic array updates using React 19 useOptimistic wi...](server-actions-and-forms/55-how-do-you-implement-optimistic-array-updates-using-react.md) ✅
- [How do you implement optimistic drag-and-drop list reordering with React 19 u...](server-actions-and-forms/53-how-do-you-implement-optimistic-drag-and-drop-list.md) ✅
- [How do you implement optimistic edits and deletes on stream-resolved data usi...](server-actions-and-forms/51-how-do-you-implement-optimistic-edits-and-deletes-on.md) ✅
- [How do you implement a pure React 19 data-fetching pattern without useEffect ...](server-components-rsc/26-how-do-you-implement-a-pure-react-19-data-fetching.md) ✅
- [How do you implement server-side streaming of private S3 files with audit log...](ssr-ssg-streaming/10-how-do-you-implement-server-side-streaming-of-private-s3.md) ✅
- [How do you implement client-side streaming timeouts with fallback content usi...](use-api-and-react-19/32-how-do-you-implement-client-side-streaming-timeouts-with.md) ✅
