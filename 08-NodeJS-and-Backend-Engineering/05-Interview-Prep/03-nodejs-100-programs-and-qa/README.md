# Node.js — 100 Program & Interview Study Guide

> Split from `03-nodejs-100-question-study-guide.md` into **101** individual program files (**SHA-256 verified, 0 bytes lost**).

| # | File | Program / Section | Size |
| :-: | :--- | :--- | ---: |
| 0 | [00-intro-preamble.md](00-intro-preamble.md) | Overview / Preamble | 806 B |
| 1 | [001-what-is-node-js.md](001-what-is-node-js.md) | 1. What is Node.js? | 1.8 KB |
| 2 | [002-how-does-node-js-work-internally.md](002-how-does-node-js-work-internally.md) | 2. How does Node.js work internally? | 1.9 KB |
| 3 | [003-why-is-node-js-single-threaded-and-what.md](003-why-is-node-js-single-threaded-and-what.md) | 3. Why is Node.js single-threaded, and what actually runs off the main thread? | 1.3 KB |
| 4 | [004-what-is-the-node-js-event-loop.md](004-what-is-the-node-js-event-loop.md) | 4. What is the Node.js event loop? | 913 B |
| 5 | [005-what-are-the-exact-node-js-event-loop.md](005-what-are-the-exact-node-js-event-loop.md) | 5. What are the exact Node.js event loop phases? | 2.3 KB |
| 6 | [006-process-nexttick-vs-setimmediate-vs-queuemicrotask.md](006-process-nexttick-vs-setimmediate-vs-queuemicrotask.md) | 6. `process.nextTick()` vs `setImmediate()` vs `queueMicrotask()` | 1.5 KB |
| 7 | [007-setimmediate-vs-settimeout-fn-0.md](007-setimmediate-vs-settimeout-fn-0.md) | 7. `setImmediate()` vs `setTimeout(fn, 0)` | 1.1 KB |
| 8 | [008-what-is-libuv-and-how-does-it-abstract.md](008-what-is-libuv-and-how-does-it-abstract.md) | 8. What is libuv and how does it abstract OS I/O? | 652 B |
| 9 | [009-how-does-the-libuv-thread-pool-work-and.md](009-how-does-the-libuv-thread-pool-work-and.md) | 9. How does the libuv Thread Pool work and when does it bottleneck? | 1.3 KB |
| 10 | [010-blocking-vs-non-blocking-i-o-hidden-cpu.md](010-blocking-vs-non-blocking-i-o-hidden-cpu.md) | 10. Blocking vs Non-Blocking I/O & Hidden CPU Blocking | 1.1 KB |
| 11 | [011-node-js-vs-browser-javascript-runtime.md](011-node-js-vs-browser-javascript-runtime.md) | 11. Node.js vs Browser JavaScript Runtime | 741 B |
| 12 | [012-v8-engine-internals-jit-garbage-collection.md](012-v8-engine-internals-jit-garbage-collection.md) | 12. V8 Engine Internals: JIT & Garbage Collection | 1.3 KB |
| 13 | [013-complete-node-js-architecture-native-addons.md](013-complete-node-js-architecture-native-addons.md) | 13. Complete Node.js Architecture & Native Addons | 484 B |
| 14 | [014-managing-node-js-versions-engines-in-production.md](014-managing-node-js-versions-engines-in-production.md) | 14. Managing Node.js Versions & Engines in Production | 739 B |
| 15 | [015-npm-lockfiles-and-monorepo-workspaces.md](015-npm-lockfiles-and-monorepo-workspaces.md) | 15. npm, Lockfiles, and Monorepo Workspaces | 625 B |
| 16 | [016-package-json-deep-dive-conditional-exports-entry-points.md](016-package-json-deep-dive-conditional-exports-entry-points.md) | 16. `package.json` Deep Dive: Conditional Exports & Entry Points | 681 B |
| 17 | [017-advanced-node-js-repl-programmatic-inspection.md](017-advanced-node-js-repl-programmatic-inspection.md) | 17. Advanced Node.js REPL & Programmatic Inspection | 962 B |
| 18 | [018-running-node-js-scripts-native-flags-built-in.md](018-running-node-js-scripts-native-flags-built-in.md) | 18. Running Node.js Scripts: Native Flags & Built-in CLI Tools | 1.0 KB |
| 19 | [019-js-mjs-cjs-and-dual-package-hazards.md](019-js-mjs-cjs-and-dual-package-hazards.md) | 19. `.js`, `.mjs`, `.cjs`, and Dual-Package Hazards | 667 B |
| 20 | [020-globals-globalthis-buffer-and-asynclocalstorage.md](020-globals-globalthis-buffer-and-asynclocalstorage.md) | 20. Globals (`globalThis`), `Buffer`, and `AsyncLocalStorage` | 1.3 KB |
| 21 | [021-what-is-the-process-object-in-node-js.md](021-what-is-the-process-object-in-node-js.md) | 21. What is the `process` object in Node.js and how do lifecycle events work? | 1.6 KB |
| 22 | [022-how-do-dirname-filename-and-import-meta-work.md](022-how-do-dirname-filename-and-import-meta-work.md) | 22. How do `__dirname`, `__filename`, and `import.meta` work in ESM vs CommonJS? | 1.2 KB |
| 23 | [023-how-do-environment-variables-work-in-process-env.md](023-how-do-environment-variables-work-in-process-env.md) | 23. How do environment variables work in `process.env`? | 1.1 KB |
| 24 | [024-how-does-the-node-path-module-handle-cross.md](024-how-does-the-node-path-module-handle-cross.md) | 24. How does the `node:path` module handle cross-platform normalization and resolution? | 1.2 KB |
| 25 | [025-file-system-node-fs-operations-file-descriptors-atomic.md](025-file-system-node-fs-operations-file-descriptors-atomic.md) | 25. File System (`node:fs`) Operations, File Descriptors & Atomic Writes | 1.4 KB |
| 26 | [026-how-does-the-node-http-module-manage-sockets.md](026-how-does-the-node-http-module-manage-sockets.md) | 26. How does the `node:http` module manage sockets, Keep-Alive, and parsing? | 1.3 KB |
| 27 | [027-creating-a-production-hardened-http-server-without-framewo.md](027-creating-a-production-hardened-http-server-without-framewo.md) | 27. Creating a Production-Hardened HTTP Server without Frameworks | 1.3 KB |
| 28 | [028-incomingmessage-req-and-serverresponse-res-internals.md](028-incomingmessage-req-and-serverresponse-res-internals.md) | 28. `IncomingMessage` (`req`) and `ServerResponse` (`res`) Internals | 1.3 KB |
| 29 | [029-whatwg-url-vs-legacy-url-parse.md](029-whatwg-url-vs-legacy-url-parse.md) | 29. WHATWG `URL` vs Legacy `url.parse()` | 970 B |
| 30 | [030-parsing-validating-query-strings-safely.md](030-parsing-validating-query-strings-safely.md) | 30. Parsing & Validating Query Strings Safely | 1.1 KB |
| 31 | [031-json-serialization-edge-cases-bigint-circular-graphs-proto.md](031-json-serialization-edge-cases-bigint-circular-graphs-proto.md) | 31. JSON Serialization Edge Cases (`BigInt`, Circular Graphs, Prototype Pollution) | 1.3 KB |
| 32 | [032-console-buffering-vs-high-throughput-structured-logging.md](032-console-buffering-vs-high-throughput-structured-logging.md) | 32. `console` Buffering vs High-Throughput Structured Logging | 1.6 KB |
| 33 | [033-advanced-debugging-v8-inspector-protocol-core-dumps-node.md](033-advanced-debugging-v8-inspector-protocol-core-dumps-node.md) | 33. Advanced Debugging: V8 Inspector Protocol, Core Dumps & `NODE_DEBUG` | 1.1 KB |
| 34 | [034-commonjs-cjs-vs-es-modules-esm-execution-pipeline.md](034-commonjs-cjs-vs-es-modules-esm-execution-pipeline.md) | 34. CommonJS (CJS) vs ES Modules (ESM) Execution Pipeline | 1.4 KB |
| 35 | [035-require-vs-import-createrequire-interoperability.md](035-require-vs-import-createrequire-interoperability.md) | 35. `require()` vs `import` & `createRequire()` Interoperability | 1.1 KB |
| 36 | [036-module-caching-internals-require-cache-esm-module-map.md](036-module-caching-internals-require-cache-esm-module-map.md) | 36. Module Caching Internals (`require.cache` & ESM Module Map) | 1.2 KB |
| 37 | [037-type-module-package-scopes-and-import-attributes.md](037-type-module-package-scopes-and-import-attributes.md) | 37. `"type": "module"`, Package Scopes, and Import Attributes | 703 B |
| 38 | [038-exports-vs-module-exports-reference-mechanics.md](038-exports-vs-module-exports-reference-mechanics.md) | 38. `exports` vs `module.exports` Reference Mechanics | 965 B |
| 39 | [039-circular-dependencies-in-commonjs-vs-es-modules.md](039-circular-dependencies-in-commonjs-vs-es-modules.md) | 39. Circular Dependencies in CommonJS vs ES Modules | 1.2 KB |
| 40 | [040-npm-vs-npx-vs-npm-exec-supply-chain.md](040-npm-vs-npx-vs-npm-exec-supply-chain.md) | 40. `npm` vs `npx` vs `npm exec` & Supply Chain Security | 742 B |
| 41 | [041-semantic-versioning-semver-caret-tilde-ranges-0-x.md](041-semantic-versioning-semver-caret-tilde-ranges-0-x.md) | 41. Semantic Versioning (SemVer), Caret/Tilde Ranges & `0.x` Rules | 542 B |
| 42 | [042-http-middleware-pipeline-onion-model-execution.md](042-http-middleware-pipeline-onion-model-execution.md) | 42. HTTP Middleware Pipeline & Onion Model Execution | 1.5 KB |
| 43 | [043-express-js-vs-fastify-architecture.md](043-express-js-vs-fastify-architecture.md) | 43. Express.js vs Fastify Architecture | 727 B |
| 44 | [044-advanced-routing-mechanics-parameter-validation-redos-prot.md](044-advanced-routing-mechanics-parameter-validation-redos-prot.md) | 44. Advanced Routing Mechanics, Parameter Validation & ReDoS Protection | 1.2 KB |
| 45 | [045-request-handlers-async-error-propagation-double-send-guard.md](045-request-handlers-async-error-propagation-double-send-guard.md) | 45. Request Handlers, Async Error Propagation & Double-Send Guards | 1.1 KB |
| 46 | [046-how-do-you-parse-and-harden-json-request.md](046-how-do-you-parse-and-harden-json-request.md) | 46. How do you parse and harden JSON request bodies in Node.js? | 1.6 KB |
| 47 | [047-how-does-cors-work-at-the-http-protocol.md](047-how-does-cors-work-at-the-http-protocol.md) | 47. How does CORS work at the HTTP protocol level in Node.js? | 1.8 KB |
| 48 | [048-how-does-configuration-loading-dotenv-vs-env-file.md](048-how-does-configuration-loading-dotenv-vs-env-file.md) | 48. How does configuration loading (`dotenv` vs `--env-file`) work in Node.js? | 1.1 KB |
| 49 | [049-what-are-streams-in-node-js-and-why.md](049-what-are-streams-in-node-js-and-why.md) | 49. What are Streams in Node.js and why are they critical for scalability? | 1.1 KB |
| 50 | [050-what-are-the-four-stream-types-and-web.md](050-what-are-the-four-stream-types-and-web.md) | 50. What are the four Stream types and Web Streams interoperability? | 1.4 KB |
| 51 | [051-how-do-readable-modes-flowing-vs-paused-and.md](051-how-do-readable-modes-flowing-vs-paused-and.md) | 51. How do `Readable` modes (Flowing vs Paused) and Async Iteration work? | 1.0 KB |
| 52 | [052-building-custom-transform-streams-with-transform-and-flush.md](052-building-custom-transform-streams-with-transform-and-flush.md) | 52. Building Custom `Transform` Streams with `_transform` and `_flush` | 1.2 KB |
| 53 | [053-how-does-backpressure-work-under-the-hood-in.md](053-how-does-backpressure-work-under-the-hood-in.md) | 53. How does Backpressure work under the hood in Node.js streams? | 1.3 KB |
| 54 | [054-buffer-internals-slab-allocation-zero-copy-slicing.md](054-buffer-internals-slab-allocation-zero-copy-slicing.md) | 54. `Buffer` Internals, Slab Allocation & Zero-Copy Slicing | 1.1 KB |
| 55 | [055-why-stream-pipeline-and-readable-compose-replace-pipe.md](055-why-stream-pipeline-and-readable-compose-replace-pipe.md) | 55. Why `stream.pipeline()` and `Readable.compose()` replace `.pipe()` | 1.4 KB |
| 56 | [056-eventemitter-internals-synchronous-dispatch-events-once.md](056-eventemitter-internals-synchronous-dispatch-events-once.md) | 56. `EventEmitter` Internals, Synchronous Dispatch & `events.once()` | 1.0 KB |
| 57 | [057-diagnosing-preventing-eventemitter-memory-leaks.md](057-diagnosing-preventing-eventemitter-memory-leaks.md) | 57. Diagnosing & Preventing `EventEmitter` Memory Leaks | 1.1 KB |
| 58 | [058-node-crypto-authenticated-encryption-aes-256-gcm-scrypt.md](058-node-crypto-authenticated-encryption-aes-256-gcm-scrypt.md) | 58. `node:crypto`: Authenticated Encryption (AES-256-GCM), `scrypt`, and `timingSafeEqual` | 1.7 KB |
| 59 | [059-util-promisify-util-callbackify-mechanics.md](059-util-promisify-util-callbackify-mechanics.md) | 59. `util.promisify()` & `util.callbackify()` Mechanics | 1.2 KB |
| 60 | [060-async-await-execution-semantics-concurrency-control.md](060-async-await-execution-semantics-concurrency-control.md) | 60. `async`/`await` Execution Semantics & Concurrency Control | 1.2 KB |
| 61 | [061-callbacks-vs-promises-vs-abortcontroller-cancellation.md](061-callbacks-vs-promises-vs-abortcontroller-cancellation.md) | 61. Callbacks vs Promises vs `AbortController` Cancellation | 975 B |
| 62 | [062-production-error-handling-architecture.md](062-production-error-handling-architecture.md) | 62. Production Error Handling Architecture (Operational vs Programmer Errors) | 1.2 KB |
| 63 | [063-uncaughtexception-unhandledrejection-and-uncaughtexception.md](063-uncaughtexception-unhandledrejection-and-uncaughtexception.md) | 63. `uncaughtException`, `unhandledRejection`, and `uncaughtExceptionMonitor` | 1.2 KB |
| 64 | [064-high-throughput-http-clients-fetch-vs-undici-connection.md](064-high-throughput-http-clients-fetch-vs-undici-connection.md) | 64. High-Throughput HTTP Clients: `fetch()` vs `undici` Connection Pooling | 1.3 KB |
| 65 | [065-async-vs-sync-file-system-apis-fs-opendir.md](065-async-vs-sync-file-system-apis-fs-opendir.md) | 65. Async vs Sync File System APIs & `fs.opendir()` Streaming | 812 B |
| 66 | [066-preventing-path-traversal-symlink-escape-attacks.md](066-preventing-path-traversal-symlink-escape-attacks.md) | 66. Preventing Path Traversal & Symlink Escape Attacks | 1.2 KB |
| 67 | [067-production-rest-api-design-idempotency-keys-rfc-9457.md](067-production-rest-api-design-idempotency-keys-rfc-9457.md) | 67. Production REST API Design: Idempotency Keys, RFC 9457 Errors & Pagination | 1.6 KB |
| 68 | [068-worker-threads-vs-cluster-architecture-comparison.md](068-worker-threads-vs-cluster-architecture-comparison.md) | 68. `worker_threads` vs `cluster` Architecture Comparison | 854 B |
| 69 | [069-worker-threads-pool-transferable-objects-sharedarraybuffer.md](069-worker-threads-pool-transferable-objects-sharedarraybuffer.md) | 69. `worker_threads` Pool, Transferable Objects & `SharedArrayBuffer` | 1.3 KB |
| 70 | [070-node-child-process-process-isolation-ipc-channels-timeouts.md](070-node-child-process-process-isolation-ipc-channels-timeouts.md) | 70. `node:child_process`: Process Isolation, IPC Channels & Timeouts | 2.0 KB |
| 71 | [071-spawn-vs-exec-vs-execfile-shell-spawning-buffering.md](071-spawn-vs-exec-vs-execfile-shell-spawning-buffering.md) | 71. `spawn()` vs `exec()` vs `execFile()`: Shell Spawning, Buffering & Command Injection | 1.9 KB |
| 72 | [072-diagnosing-fixing-memory-leaks-in-node-js-v8.md](072-diagnosing-fixing-memory-leaks-in-node-js-v8.md) | 72. Diagnosing & Fixing Memory Leaks in Node.js (V8 Heap & Native Off-Heap) | 2.0 KB |
| 73 | [073-graceful-shutdown-mechanics-keep-alive-draining-dependency.md](073-graceful-shutdown-mechanics-keep-alive-draining-dependency.md) | 73. Graceful Shutdown Mechanics: Keep-Alive Draining & Dependency Teardown | 1.5 KB |
| 74 | [074-offloading-cpu-intensive-tasks-workers-queues-cooperative.md](074-offloading-cpu-intensive-tasks-workers-queues-cooperative.md) | 74. Offloading CPU-Intensive Tasks: Workers, Queues & Cooperative Chunking | 2.1 KB |
| 75 | [075-how-node-cluster-distributes-sockets-handles-rolling-resta.md](075-how-node-cluster-distributes-sockets-handles-rolling-resta.md) | 75. How `node:cluster` Distributes Sockets & Handles Rolling Restarts | 1.3 KB |
| 76 | [076-observability-event-loop-lag-monitoring-perf-hooks.md](076-observability-event-loop-lag-monitoring-perf-hooks.md) | 76. Observability & Event Loop Lag Monitoring (`perf_hooks`) | 1.4 KB |
| 77 | [077-pm2-vs-container-orchestration-docker-kubernetes.md](077-pm2-vs-container-orchestration-docker-kubernetes.md) | 77. PM2 vs Container Orchestration (Docker / Kubernetes) | 1.0 KB |
| 78 | [078-defense-in-depth-security-hardening-in-node-js.md](078-defense-in-depth-security-hardening-in-node-js.md) | 78. Defense-in-Depth Security Hardening in Node.js | 1.2 KB |
| 79 | [079-security-headers-helmet-cors-and-distributed-rate-limiting.md](079-security-headers-helmet-cors-and-distributed-rate-limiting.md) | 79. Security Headers (`helmet`), CORS, and Distributed Rate Limiting | 1.5 KB |
| 80 | [080-jwt-authentication-refresh-token-rotation-cookie-security.md](080-jwt-authentication-refresh-token-rotation-cookie-security.md) | 80. JWT Authentication, Refresh Token Rotation & Cookie Security | 1.6 KB |
| 81 | [081-testing-node-js-services-native-node-test-runner.md](081-testing-node-js-services-native-node-test-runner.md) | 81. Testing Node.js Services: Native `node:test` Runner & In-Process HTTP Injection | 1.3 KB |
| 82 | [082-production-multi-stage-dockerfiles-for-node-js.md](082-production-multi-stage-dockerfiles-for-node-js.md) | 82. Production Multi-Stage Dockerfiles for Node.js | 1.4 KB |
| 83 | [083-mongodb-mongoose-patterns-lean-queries-indexes-connection.md](083-mongodb-mongoose-patterns-lean-queries-indexes-connection.md) | 83. MongoDB & Mongoose Patterns: Lean Queries, Indexes & Connection Pooling | 1.2 KB |
| 84 | [084-sql-postgresql-vs-nosql-mongodb-redis-in-node.md](084-sql-postgresql-vs-nosql-mongodb-redis-in-node.md) | 84. SQL (PostgreSQL) vs NoSQL (MongoDB / Redis) in Node.js Backends | 1.3 KB |
| 85 | [085-code-output-event-loop-priority-sync-vs-nexttick.md](085-code-output-event-loop-priority-sync-vs-nexttick.md) | 85. Code Output: Event Loop Priority (`sync` vs `nextTick` vs `Promise` vs `setTimeout`) | 1009 B |
| 86 | [086-code-output-process-nexttick-setimmediate-inside-vs-outsid.md](086-code-output-process-nexttick-setimmediate-inside-vs-outsid.md) | 86. Code Output: `process.nextTick` & `setImmediate` Inside vs Outside I/O Callbacks | 1.2 KB |
| 87 | [087-code-output-commonjs-require-cache-singleton-object-identi.md](087-code-output-commonjs-require-cache-singleton-object-identi.md) | 87. Code Output: CommonJS `require.cache` Singleton & Object Identity | 934 B |
| 88 | [088-code-output-stream-pipe-scheduling-end-vs-finish.md](088-code-output-stream-pipe-scheduling-end-vs-finish.md) | 88. Code Output: Stream `.pipe()` Scheduling, `'end'` vs `'finish'` Lifecycle | 1.1 KB |
| 89 | [089-code-output-nested-promise-microtask-checkpoint-draining.md](089-code-output-nested-promise-microtask-checkpoint-draining.md) | 89. Code Output: Nested Promise Microtask Checkpoint Draining | 955 B |
| 90 | [090-scenario-designing-a-layered-rest-api-with-input.md](090-scenario-designing-a-layered-rest-api-with-input.md) | 90. Scenario: Designing a Layered REST API with Input Validation & Clean Architecture | 1.6 KB |
| 91 | [091-scenario-streaming-large-file-uploads-with-byte-caps.md](091-scenario-streaming-large-file-uploads-with-byte-caps.md) | 91. Scenario: Streaming Large File Uploads with Byte Caps & Checksum Calculation | 1.6 KB |
| 92 | [092-scenario-coordinated-kubernetes-rolling-deployment-readine.md](092-scenario-coordinated-kubernetes-rolling-deployment-readine.md) | 92. Scenario: Coordinated Kubernetes Rolling Deployment & Readiness Drain | 1.7 KB |
| 93 | [093-scenario-offloading-cpu-work-with-worker-pools-queue.md](093-scenario-offloading-cpu-work-with-worker-pools-queue.md) | 93. Scenario: Offloading CPU Work with Worker Pools, Queue Caps & Timeouts | 1.5 KB |
| 94 | [094-scenario-production-jwt-database-entitlements-auth-middlew.md](094-scenario-production-jwt-database-entitlements-auth-middlew.md) | 94. Scenario: Production JWT + Database Entitlements Auth Middleware | 1.6 KB |
| 95 | [095-scenario-centralized-error-handling-with-cause-chains-safe.md](095-scenario-centralized-error-handling-with-cause-chains-safe.md) | 95. Scenario: Centralized Error Handling with Cause Chains & Safe Client Envelopes | 1.3 KB |
| 96 | [096-scenario-fail-fast-startup-environment-validation-with-zod.md](096-scenario-fail-fast-startup-environment-validation-with-zod.md) | 96. Scenario: Fail-Fast Startup Environment Validation with Zod Transforms | 1.3 KB |
| 97 | [097-scenario-correlated-structured-logging-with-asynclocalstor.md](097-scenario-correlated-structured-logging-with-asynclocalstor.md) | 97. Scenario: Correlated Structured Logging with `AsyncLocalStorage` & Pino | 1.4 KB |
| 98 | [098-scenario-proxy-aware-multi-tier-rate-limiting-trust.md](098-scenario-proxy-aware-multi-tier-rate-limiting-trust.md) | 98. Scenario: Proxy-Aware Multi-Tier Rate Limiting (`trust proxy` & Fail-Open) | 1.6 KB |
| 99 | [099-scenario-postgresql-connection-pooling-pg-pool-transaction.md](099-scenario-postgresql-connection-pooling-pg-pool-transaction.md) | 99. Scenario: PostgreSQL Connection Pooling (`pg.Pool`), Transactions & Statement Timeouts | 1.6 KB |
| 100 | [100-scenario-end-to-end-production-readiness-audit-smoke.md](100-scenario-end-to-end-production-readiness-audit-smoke.md) | 100. Scenario: End-to-End Production Readiness Audit & Smoke Verification | 2.1 KB |
