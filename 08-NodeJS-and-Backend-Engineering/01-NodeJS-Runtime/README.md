# Study Guide: 01-NodeJS-Runtime

> **Track:** [08-NodeJS-and-Backend-Engineering](../README.md) · **Full Track Index:** [INDEX.md](../INDEX.md) · **Interview Hub:** [00-INTERVIEW-HUB.md](../../14-Interview-Preparation-and-Mastery/00-INTERVIEW-HUB.md)  
> **Notes:** `617` · **With code examples:** `533` (86%)

## Sub-Modules

- [01-Event-Loop-and-Core](01-Event-Loop-and-Core/README.md) (`16` notes)
- [02-Express-and-REST-APIs](02-Express-and-REST-APIs/README.md) (`35` notes)
- [03-Auth-JWT-and-Security](03-Auth-JWT-and-Security/README.md) (`16` notes)
- [04-Performance-and-Scaling](04-Performance-and-Scaling/) (`1` notes)
- [05-NPM-and-Config](05-NPM-and-Config/README.md) (`9` notes)
- [06-Interview-Notes](06-Interview-Notes/) (`5` notes)
- [NamasteNode](NamasteNode/) (`1` notes)
- [agentic-calendar-assistant](agentic-calendar-assistant/) (`0` notes)
- [apache_kafka](apache_kafka/README.md) (`8` notes)
- [nodejs-interview-mastery](nodejs-interview-mastery/README.md) (`559` notes)
- [nodejs-microservices](nodejs-microservices/) (`0` notes)
- [nodejs-testing-course](nodejs-testing-course/) (`0` notes)
- [source-code](source-code/) (`6` notes)
- [source-code-security](source-code-security/) (`2` notes)

## Recommended Sequential Study Order

Follow steps **1 → 5** so theory builds naturally into code, quizzes, and hands-on practice.

### Step 1: Fundamentals & Core Concepts (144)

- [Blocking vs. Non-blocking vs. Async.md](01-Event-Loop-and-Core/02-blocking-vs-non-blocking-vs-async.md)
- [Api Developement.md](02-Express-and-REST-APIs/18-api-development.md)
- [Optimizing API performance.md](02-Express-and-REST-APIs/24-optimizing-api-performance.md)
- [RestApi.md](02-Express-and-REST-APIs/16-restapi.md)
- [What is a REST API.md](02-Express-and-REST-APIs/02-what-is-a-rest-api.md) ✅
- [docker compose install pg sql.md](02-Express-and-REST-APIs/01-docker-compose-install-pg-sql.md) ✅
- [httpsStatusCodes.md](02-Express-and-REST-APIs/15-httpsstatuscodes.md)
- [design.md](02-Express-and-REST-APIs/ownExpressJS/01-design.md)
- [Authentication Methods.md](03-Auth-JWT-and-Security/04-authentication-methods.md)
- [JWT-Authentication-Guide.md](03-Auth-JWT-and-Security/06-jwt-authentication-guide.md)
- [JWT__dup1.md](03-Auth-JWT-and-Security/03-jwt-explain-how-jwt-authentication-works.md)
- [What is JWT.md](03-Auth-JWT-and-Security/02-what-is-jwt.md) ✅
- [What is the difference between, Authentication & Authorization.md](03-Auth-JWT-and-Security/what-is-the-difference-between-authentication-authorization/README.md) ✅
- [fundamental.md](03-Auth-JWT-and-Security/01-fundamental.md) ✅
- [Be Cautious with NPM Libraries.md](05-NPM-and-Config/04-be-cautious-with-npm-libraries.md)
- [Package-lock.json.md](05-NPM-and-Config/01-package-lock-json.md)
- [packagejson1.md](05-NPM-and-Config/06-packagejson1.md)
- [1.md](NamasteNode/01-1.md)
- [04_topics.md](apache_kafka/02-topics.md)
- [05_partitions.md](apache_kafka/04-partitions.md)
- [06_offsets.md](apache_kafka/03-offsets.md)
- [08_consumers.md](apache_kafka/01-consumers.md)
- [SOURCE-MAP.md](nodejs-interview-mastery/SOURCE-MAP.md)
- [STUDY-PLAN.md](nodejs-interview-mastery/STUDY-PLAN.md)
- [Blocking vs. Non-blocking vs. Async.md](nodejs-interview-mastery/01-nodejs-runtime-event-loop/from-your-notes/Blocking%20vs.%20Non-blocking%20vs.%20Async.md)
- [01-threading-runtime-model.md](nodejs-interview-mastery/01-nodejs-runtime-event-loop/interview-qa/01-threading-runtime-model.md)
- [04-microtask-priority-and-starvation.md](nodejs-interview-mastery/01-nodejs-runtime-event-loop/interview-qa/04-microtask-priority-and-starvation.md)
- [04-nexttick-setup-vs-db-callback-order.md](nodejs-interview-mastery/01-nodejs-runtime-event-loop/scenarios/04-nexttick-setup-vs-db-callback-order.md) ✅
- [01-basic-ordering.md](nodejs-interview-mastery/01-nodejs-runtime-event-loop/snippets/01-basic-ordering.md) ✅
- [01-commonjs-fundamentals.md](nodejs-interview-mastery/02-modules-commonjs-esm/interview-qa/01-commonjs-fundamentals.md)
- [02-configuring-module-systems.md](nodejs-interview-mastery/02-modules-commonjs-esm/interview-qa/02-configuring-module-systems.md)
- [03-esm-basics.md](nodejs-interview-mastery/02-modules-commonjs-esm/theory/03-esm-basics.md) ✅
- [Be Cautious with NPM Libraries.md](nodejs-interview-mastery/03-npm-package-management/from-your-notes/Be%20Cautious%20with%20NPM%20Libraries.md)
- [Package-lock.json.md](nodejs-interview-mastery/03-npm-package-management/from-your-notes/Package-lock.json.md)
- [01-dependency-types-and-semver.md](nodejs-interview-mastery/03-npm-package-management/interview-qa/01-dependency-types-and-semver.md)
- [02-lockfiles-and-reproducible-installs.md](nodejs-interview-mastery/03-npm-package-management/interview-qa/02-lockfiles-and-reproducible-installs.md)
- [03-module-resolution.md](nodejs-interview-mastery/03-npm-package-management/interview-qa/03-module-resolution.md)
- [04-scripts-npx-and-install-scope.md](nodejs-interview-mastery/03-npm-package-management/interview-qa/04-scripts-npx-and-install-scope.md)
- [04-slow-unreliable-install-on-restricted-network.md](nodejs-interview-mastery/03-npm-package-management/scenarios/04-slow-unreliable-install-on-restricted-network.md) ✅
- [02-checking-installed-version.md](nodejs-interview-mastery/03-npm-package-management/snippets/02-checking-installed-version.md) ✅
- _...and 104 more — browse all in [Track INDEX.md](../INDEX.md)_

### Step 2: Deep Dive, Comparisons & Internals (13)

- [How does the libuv worker thread pool (UV_THREADPOOL_SIZE) handle synchronous...](01-Event-Loop-and-Core/06-how-does-the-libuv-worker-thread-pool-uv-threadpool-size.md) ✅
- [libuv thread pool vs event loop.md](01-Event-Loop-and-Core/07-libuv-thread-pool-vs-event-loop.md) ✅
- [type = module vs commonjs.md](01-Event-Loop-and-Core/03-type-module-vs-commonjs.md) ✅
- [Show how to design a complete enterprise-level error handling architecture in...](02-Express-and-REST-APIs/25-show-how-to-design-a-complete-enterprise-level-error.md) ✅
- [Why Use Worker Threads.md](02-Express-and-REST-APIs/03-why-use-worker-threads.md) ✅
- [Show a concrete code architecture for Access Token and Refresh Token rotation...](03-Auth-JWT-and-Security/14-show-a-concrete-code-architecture-for-access-token-and.md) ✅
- [npm vs npx vs yarn vs pnpm.md](05-NPM-and-Config/02-npm-vs-npx-vs-yarn-vs-pnpm.md)
- [01-v8-libuv-architecture.md](nodejs-interview-mastery/01-nodejs-runtime-event-loop/theory/01-v8-libuv-architecture.md) ✅
- [06-npm-script-lifecycle-hooks.md](nodejs-interview-mastery/03-npm-package-management/snippets/06-npm-script-lifecycle-hooks.md) ✅
- [03-encoding-comparison-and-concatenation.md](nodejs-interview-mastery/05-buffers/interview-qa/03-encoding-comparison-and-concatenation.md) ✅
- [01-job-queue-lifecycle-events.md](nodejs-interview-mastery/06-events-eventemitter/scenarios/01-job-queue-lifecycle-events.md) ✅
- [Show how to design a complete enterprise-level error handling architecture in...](nodejs-interview-mastery/10-async-error-handling/from-your-notes/Show%20how%20to%20design%20a%20complete%20enterprise-level%20error%20handling%20architecture%20in%20Express.js%20with%20custom%20error%20classes%20and%20logging.md) ✅
- [01_nodejs_internals.md](source-code/3_node_advanced_topics/05-nodejs-internals.md)

### Step 3: Code Examples & Practical Patterns (282)

- [A CPU-intensive task is affecting all API requests. How would you solve it?.md](01-Event-Loop-and-Core/12-a-cpu-intensive-task-is-affecting-all-api-requests-how.md) ✅
- [A Node.js server becomes unresponsive during peak traffic. How would you trou...](01-Event-Loop-and-Core/05-a-node-js-server-becomes-unresponsive-during-peak-traffic.md) ✅
- [Build CRUD APIs with proper validation, error handling, and pagination.md](01-Event-Loop-and-Core/13-build-crud-apis-with-proper-validation-error-handling-and.md) ✅
- [CPU cores and Node js process.md](01-Event-Loop-and-Core/04-cpu-cores-and-node-js-process.md) ✅
- [EventEmitter.md](01-Event-Loop-and-Core/11-eventemitter.md) ✅
- [Explain the differences between the Node.js Event Loop phases (Timers, Poll, ...](01-Event-Loop-and-Core/08-explain-the-differences-between-the-node-js-event-loop.md) ✅
- [How do you choose between the Cluster module and Worker Threads for scaling N...](01-Event-Loop-and-Core/15-how-do-you-choose-between-the-cluster-module-and-worker.md) ✅
- [How do you identify Event Loop blocking in production?.md](01-Event-Loop-and-Core/09-how-do-you-identify-event-loop-blocking-in-production.md) ✅
- [Six phases of Node.js libuv event loop - Prepare, Poll, Check, Close) with co...](01-Event-Loop-and-Core/14-six-phases-of-node-js-libuv-event-loop-prepare-poll-check.md) ✅
- [jwt.md](01-Event-Loop-and-Core/10-jwt.md) ✅
- [performance.md](01-Event-Loop-and-Core/16-performance.md) ✅
- [renameExtension.md](01-Event-Loop-and-Core/01-renameextension.md) ✅
- [API versioning.md](02-Express-and-REST-APIs/04-api-versioning.md) ✅
- [AWS S3 for file uploads.md](02-Express-and-REST-APIs/10-aws-s3-for-file-uploads.md) ✅
- [An API response time suddenly increased from 100ms to 2 seconds in production...](02-Express-and-REST-APIs/09-an-api-response-time-suddenly-increased-from-100ms-to-2.md) ✅
- [Creating Demo APIs with json-server.md](02-Express-and-REST-APIs/17-creating-demo-apis-with-json-server.md) ✅
- [Design REST APIs for a simple E-Commerce application.md](02-Express-and-REST-APIs/11-design-rest-apis-for-a-simple-e-commerce-application.md) ✅
- [Ensuring the security of your API.md](02-Express-and-REST-APIs/26-ensuring-the-security-of-your-api.md) ✅
- [Explain MongoDB Indexing, Aggregation Pipeline, and Transactions with example...](02-Express-and-REST-APIs/20-explain-mongodb-indexing-aggregation-pipeline-and.md) ✅
- [HTTP status codes.md](02-Express-and-REST-APIs/14-http-status-codes.md) ✅
- [How would you improve API performance using Caching and Database Optimization...](02-Express-and-REST-APIs/23-how-would-you-improve-api-performance-using-caching-and.md) ✅
- [Retry Logic.md](02-Express-and-REST-APIs/06-retry-logic.md) ✅
- [Show how to create an express-async-handler wrapper for handling errors in Ex...](02-Express-and-REST-APIs/19-show-how-to-create-an-express-async-handler-wrapper-for.md) ✅
- [Task Managment.md](02-Express-and-REST-APIs/13-task-managment.md) ✅
- [WebHooks.md](02-Express-and-REST-APIs/12-webhooks.md) ✅
- [differnce in http methods.md](02-Express-and-REST-APIs/08-differnce-in-http-methods.md) ✅
- [example in node js.md](02-Express-and-REST-APIs/21-example-in-node-js.md) ✅
- [example in react.md](02-Express-and-REST-APIs/21-example-in-node-js.md) ✅
- [fullstack app.md](02-Express-and-REST-APIs/07-fullstack-app.md) ✅
- [Code Formatter.md](02-Express-and-REST-APIs/chaslleges/02-code-formatter.md) ✅
- [HTTP server.md](02-Express-and-REST-APIs/chaslleges/04-http-server.md) ✅
- [Integrating React with Node.js.md](02-Express-and-REST-APIs/chaslleges/01-integrating-react-with-node-js.md) ✅
- [build own shell.md](02-Express-and-REST-APIs/chaslleges/08-build-own-shell.md) ✅
- [create own git.md](02-Express-and-REST-APIs/chaslleges/07-create-own-git.md) ✅
- [interpret.md](02-Express-and-REST-APIs/chaslleges/06-interpret.md) ✅
- [onw Make.md](02-Express-and-REST-APIs/chaslleges/03-onw-make.md) ✅
- [own NPM.md](02-Express-and-REST-APIs/chaslleges/05-own-npm.md) ✅
- [JWT Authentication Flow.md](03-Auth-JWT-and-Security/09-jwt-authentication-flow.md) ✅
- [JWT-Senior-Interview-Guide.md](03-Auth-JWT-and-Security/15-jwt-senior-interview-guide/README.md) ✅
- [RateLimmiter.md](03-Auth-JWT-and-Security/11-ratelimmiter.md) ✅
- _...and 242 more — browse all in [Track INDEX.md](../INDEX.md)_

### Step 4: Output Traps & Quizzes (126)

- [building-predictable-reliable-resilient.md](02-Express-and-REST-APIs/05-building-predictable-reliable-resilient.md)
- [interview quiz.md](06-Interview-Notes/04-interview-quiz.md) ✅
- [01-microtask-vs-macrotask-ordering.md](nodejs-interview-mastery/01-nodejs-runtime-event-loop/output-based/01-microtask-vs-macrotask-ordering.md) ✅
- [02-nexttick-vs-promise-priority.md](nodejs-interview-mastery/01-nodejs-runtime-event-loop/output-based/02-nexttick-vs-promise-priority.md) ✅
- [03-nested-nexttick-inside-promise.md](nodejs-interview-mastery/01-nodejs-runtime-event-loop/output-based/03-nested-nexttick-inside-promise.md) ✅
- [04-settimeout-vs-setimmediate-top-level.md](nodejs-interview-mastery/01-nodejs-runtime-event-loop/output-based/04-settimeout-vs-setimmediate-top-level.md) ✅
- [05-blocking-loop-with-sync-code.md](nodejs-interview-mastery/01-nodejs-runtime-event-loop/output-based/05-blocking-loop-with-sync-code.md) ✅
- [06-await-ordering-across-async-functions.md](nodejs-interview-mastery/01-nodejs-runtime-event-loop/output-based/06-await-ordering-across-async-functions.md) ✅
- [07-promise-chain-vs-multiple-nexttick.md](nodejs-interview-mastery/01-nodejs-runtime-event-loop/output-based/07-promise-chain-vs-multiple-nexttick.md) ✅
- [08-io-callback-ordering-mixed.md](nodejs-interview-mastery/01-nodejs-runtime-event-loop/output-based/08-io-callback-ordering-mixed.md) ✅
- [01-predictable-ordering-script.md](nodejs-interview-mastery/01-nodejs-runtime-event-loop/problems/01-predictable-ordering-script.md) ✅
- [01-reassigning-vs-mutating-exports.md](nodejs-interview-mastery/02-modules-commonjs-esm/output-based/01-reassigning-vs-mutating-exports.md) ✅
- [02-require-caching-runs-once.md](nodejs-interview-mastery/02-modules-commonjs-esm/output-based/02-require-caching-runs-once.md) ✅
- [03-circular-require-partial-exports.md](nodejs-interview-mastery/02-modules-commonjs-esm/output-based/03-circular-require-partial-exports.md) ✅
- [04-require-of-pure-esm.md](nodejs-interview-mastery/02-modules-commonjs-esm/output-based/04-require-of-pure-esm.md) ✅
- [05-top-level-await-blocking-importer.md](nodejs-interview-mastery/02-modules-commonjs-esm/output-based/05-top-level-await-blocking-importer.md) ✅
- [06-exports-same-reference.md](nodejs-interview-mastery/02-modules-commonjs-esm/output-based/06-exports-same-reference.md) ✅
- [07-named-import-of-cjs-static-analysis.md](nodejs-interview-mastery/02-modules-commonjs-esm/output-based/07-named-import-of-cjs-static-analysis.md) ✅
- [08-mixing-require-and-import.md](nodejs-interview-mastery/02-modules-commonjs-esm/output-based/08-mixing-require-and-import.md) ✅
- [01-script-lifecycle-hook-order.md](nodejs-interview-mastery/03-npm-package-management/output-based/01-script-lifecycle-hook-order.md) ✅
- [02-caret-pre-1.0-resolution.md](nodejs-interview-mastery/03-npm-package-management/output-based/02-caret-pre-1.0-resolution.md) ✅
- [03-nested-override-resolution.md](nodejs-interview-mastery/03-npm-package-management/output-based/03-nested-override-resolution.md) ✅
- [04-npm-ci-stale-lockfile.md](nodejs-interview-mastery/03-npm-package-management/output-based/04-npm-ci-stale-lockfile.md)
- [05-devdependencies-in-production-install.md](nodejs-interview-mastery/03-npm-package-management/output-based/05-devdependencies-in-production-install.md) ✅
- [06-exact-version-pin-npm-update.md](nodejs-interview-mastery/03-npm-package-management/output-based/06-exact-version-pin-npm-update.md) ✅
- [07-peer-dependency-conflict.md](nodejs-interview-mastery/03-npm-package-management/output-based/07-peer-dependency-conflict.md)
- [08-optional-dependency-install-failure.md](nodejs-interview-mastery/03-npm-package-management/output-based/08-optional-dependency-install-failure.md) ✅
- [01-sync-read-blocking-pending-timer.md](nodejs-interview-mastery/04-filesystem-streams/output-based/01-sync-read-blocking-pending-timer.md) ✅
- [02-async-readfile-vs-sync-code-order.md](nodejs-interview-mastery/04-filesystem-streams/output-based/02-async-readfile-vs-sync-code-order.md) ✅
- [03-error-in-raw-pipe-chain.md](nodejs-interview-mastery/04-filesystem-streams/output-based/03-error-in-raw-pipe-chain.md) ✅
- [04-same-scenario-with-pipeline.md](nodejs-interview-mastery/04-filesystem-streams/output-based/04-same-scenario-with-pipeline.md) ✅
- [05-write-return-value-ignored.md](nodejs-interview-mastery/04-filesystem-streams/output-based/05-write-return-value-ignored.md) ✅
- [06-for-await-respects-backpressure.md](nodejs-interview-mastery/04-filesystem-streams/output-based/06-for-await-respects-backpressure.md) ✅
- [07-readfile-vs-readfilesync-error-shape.md](nodejs-interview-mastery/04-filesystem-streams/output-based/07-readfile-vs-readfilesync-error-shape.md) ✅
- [08-end-vs-finish-event.md](nodejs-interview-mastery/04-filesystem-streams/output-based/08-end-vs-finish-event.md) ✅
- [01-alloc-vs-allocunsafe-zero-fill.md](nodejs-interview-mastery/05-buffers/output-based/01-alloc-vs-allocunsafe-zero-fill.md) ✅
- [02-slice-view-mutation.md](nodejs-interview-mastery/05-buffers/output-based/02-slice-view-mutation.md) ✅
- [03-equality-vs-equals.md](nodejs-interview-mastery/05-buffers/output-based/03-equality-vs-equals.md) ✅
- [04-byte-length-vs-character-length.md](nodejs-interview-mastery/05-buffers/output-based/04-byte-length-vs-character-length.md) ✅
- [05-buffer-compare-sort-order.md](nodejs-interview-mastery/05-buffers/output-based/05-buffer-compare-sort-order.md) ✅
- _...and 86 more — browse all in [Track INDEX.md](../INDEX.md)_

### Step 5: Practice, Problems & Challenges (52)

- [Implement Authentication using JWT, Password Hashing, and Role-Based Authoriz...](03-Auth-JWT-and-Security/13-implement-authentication-using-jwt-password-hashing-and.md) ✅
- [01_problem_with_sync_rest_chains.md](apache_kafka/08-problem-with-sync-rest-chains.md) ✅
- [02-event-loop-lag-monitor.md](nodejs-interview-mastery/01-nodejs-runtime-event-loop/problems/02-event-loop-lag-monitor.md) ✅
- [03-naive-promise-all-with-callbacks.md](nodejs-interview-mastery/01-nodejs-runtime-event-loop/problems/03-naive-promise-all-with-callbacks.md) ✅
- [01-minimal-require-loader.md](nodejs-interview-mastery/02-modules-commonjs-esm/problems/01-minimal-require-loader.md) ✅
- [02-cjs-to-esm-conversion.md](nodejs-interview-mastery/02-modules-commonjs-esm/problems/02-cjs-to-esm-conversion.md) ✅
- [03-circular-require-bug.md](nodejs-interview-mastery/02-modules-commonjs-esm/problems/03-circular-require-bug.md) ✅
- [01-semver-range-validator.md](nodejs-interview-mastery/03-npm-package-management/problems/01-semver-range-validator.md) ✅
- [02-dependency-resolver-simulation.md](nodejs-interview-mastery/03-npm-package-management/problems/02-dependency-resolver-simulation.md) ✅
- [03-npm-script-pipeline.md](nodejs-interview-mastery/03-npm-package-management/problems/03-npm-script-pipeline.md) ✅
- [01-file-copy-with-progress.md](nodejs-interview-mastery/04-filesystem-streams/problems/01-file-copy-with-progress.md) ✅
- [02-custom-uppercase-transform.md](nodejs-interview-mastery/04-filesystem-streams/problems/02-custom-uppercase-transform.md) ✅
- [03-line-by-line-file-reader.md](nodejs-interview-mastery/04-filesystem-streams/problems/03-line-by-line-file-reader.md) ✅
- [04-naive-cat-cli.md](nodejs-interview-mastery/04-filesystem-streams/problems/04-naive-cat-cli.md) ✅
- [01-base64-encode-decode-from-scratch.md](nodejs-interview-mastery/05-buffers/problems/01-base64-encode-decode-from-scratch.md) ✅
- [02-parse-length-prefixed-binary-frame.md](nodejs-interview-mastery/05-buffers/problems/02-parse-length-prefixed-binary-frame.md) ✅
- [03-safe-buffer-concat-from-stream.md](nodejs-interview-mastery/05-buffers/problems/03-safe-buffer-concat-from-stream.md) ✅
- [01-implement-eventemitter-from-scratch.md](nodejs-interview-mastery/06-events-eventemitter/problems/01-implement-eventemitter-from-scratch.md) ✅
- [02-namespaced-pubsub-bus.md](nodejs-interview-mastery/06-events-eventemitter/problems/02-namespaced-pubsub-bus.md) ✅
- [03-fix-listener-memory-leak.md](nodejs-interview-mastery/06-events-eventemitter/problems/03-fix-listener-memory-leak.md) ✅
- [01-minimal-static-file-server.md](nodejs-interview-mastery/07-http-server-basics/problems/01-minimal-static-file-server.md) ✅
- [02-json-body-parsing-middleware.md](nodejs-interview-mastery/07-http-server-basics/problems/02-json-body-parsing-middleware.md) ✅
- [03-basic-request-routing.md](nodejs-interview-mastery/07-http-server-basics/problems/03-basic-request-routing.md) ✅
- [01-mini-express-router-from-scratch.md](nodejs-interview-mastery/08-express-fundamentals/problems/01-mini-express-router-from-scratch.md) ✅
- [02-catch-async-wrapper.md](nodejs-interview-mastery/08-express-fundamentals/problems/02-catch-async-wrapper.md) ✅
- [03-request-logging-middleware.md](nodejs-interview-mastery/08-express-fundamentals/problems/03-request-logging-middleware.md) ✅
- [01-blog-api-pagination.md](nodejs-interview-mastery/09-rest-api-design/problems/01-blog-api-pagination.md) ✅
- [02-error-response-middleware.md](nodejs-interview-mastery/09-rest-api-design/problems/02-error-response-middleware.md) ✅
- [03-filter-sort-query-parser.md](nodejs-interview-mastery/09-rest-api-design/problems/03-filter-sort-query-parser.md) ✅
- [01-catch-async-wrapper.md](nodejs-interview-mastery/10-async-error-handling/problems/01-catch-async-wrapper.md) ✅
- [02-retry-with-exponential-backoff.md](nodejs-interview-mastery/10-async-error-handling/problems/02-retry-with-exponential-backoff.md) ✅
- [03-implement-promisify.md](nodejs-interview-mastery/10-async-error-handling/problems/03-implement-promisify.md) ✅
- [Implement Authentication using JWT, Password Hashing, and Role-Based Authoriz...](nodejs-interview-mastery/11-middleware-auth/from-your-notes/Implement%20Authentication%20using%20JWT%2C%20Password%20Hashing%2C%20and%20Role-Based%20Authorization.md) ✅
- [01-jwt-auth-middleware-from-scratch.md](nodejs-interview-mastery/11-middleware-auth/problems/01-jwt-auth-middleware-from-scratch.md) ✅
- [02-rate-limiting-login-route.md](nodejs-interview-mastery/11-middleware-auth/problems/02-rate-limiting-login-route.md) ✅
- [03-role-based-authorization-middleware.md](nodejs-interview-mastery/11-middleware-auth/problems/03-role-based-authorization-middleware.md) ✅
- [01-join-vs-n-plus-one-side-by-side.md](nodejs-interview-mastery/12-databases-orms/problems/01-join-vs-n-plus-one-side-by-side.md) ✅
- [02-connection-pool-simulator.md](nodejs-interview-mastery/12-databases-orms/problems/02-connection-pool-simulator.md) ✅
- [03-transaction-wrapper-with-rollback.md](nodejs-interview-mastery/12-databases-orms/problems/03-transaction-wrapper-with-rollback.md) ✅
- [03-n-plus-one-problem.md](nodejs-interview-mastery/12-databases-orms/theory/03-n-plus-one-problem.md) ✅
- _...and 12 more — browse all in [Track INDEX.md](../INDEX.md)_
