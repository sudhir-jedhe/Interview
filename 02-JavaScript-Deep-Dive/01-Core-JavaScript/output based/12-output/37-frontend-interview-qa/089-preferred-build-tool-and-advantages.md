# Preferred Build Tool and Advantages

### 10. Preferred Build Tool and Advantages

**Primary Tool: Vite** (powered by **Rollup** for production and **esbuild** for dependencies).

* **Near-Instant Development Server Startup:** Vite serves source code over native browser ES Modules (ESM). It avoids bundling the entire application on startup, loading modules strictly on-demand.
* **Extremely Fast Hot Module Replacement (HMR):** Updates modified modules in milliseconds regardless of application scale because the bundler does not need to rebuild the dependency graph.
* **Pre-bundling with esbuild:** Internal dependencies written in CommonJS or UMD are converted and pre-bundled via Go-based `esbuild`, running 10x to 100x faster than traditional JavaScript-based bundlers.
* **Production-Optimized Builds:** Employs Rollup for tree-shaking, automated code-splitting, CSS code-splitting per route, and dynamic asset hashing out of the box.
* **Unified Plugin Ecosystem:** Shares the rich Rollup plugin architecture with minimal boilerplate compared to legacy Webpack configurations.

## [JavaScript: DOM related Questions](http://www.thatjsdude.com/interview/dom.html)

21+ questions and answers (for intermediate JS Developers)
__________________

