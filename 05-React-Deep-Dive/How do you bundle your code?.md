## **How do you bundle your code in a React application?**

**Code bundling is the process of combining application modules, JavaScript, CSS and other assets into optimized files (bundles) that browsers can download and execute.**

In a React project, I typically use **Vite or Webpack** to bundle the application.

Let's understand using a React + Vite project.

## **1. How does bundling work?**

Suppose your application contains:

```plaintext
src/
 ├── components/
 │    ├── Header.jsx
 │    ├── Footer.jsx
 │    └── Button.jsx
 ├── pages/
 │    ├── Dashboard.jsx
 │    └── Reports.jsx
 ├── App.jsx
 └── main.jsx
```

The browser cannot directly execute JSX. The build tool processes the source code and prepares browser-compatible assets.

**React source code**

**JSX + JavaScript + CSS + Images**

**Vite / Rollup or Webpack**

Transform · Resolve dependencies · Bundle · Optimize

**Production dist folder**

index.html

JavaScript bundles

CSS files

Images and fonts

## **2. How do you bundle using Vite?**

First, create a React application:

```bash
npm create vite@latest banking-app -- --template react
```

Install dependencies:

```bash
cd banking-app
npm install
```

Run the application:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Vite generates optimized production files inside the `dist` folder.

Preview the production build:

```bash
npm run preview
```

## **3. What happens during bundling?**

The production build performs several operations:

| Operation             | Purpose                                 |
| --------------------- | --------------------------------------- |
| Dependency resolution | Resolves imported modules               |
| JSX transformation    | Converts JSX into JavaScript            |
| Tree shaking          | Removes unused code                     |
| Code splitting        | Creates separate chunks                 |
| Minification          | Reduces JavaScript size                 |
| CSS processing        | Processes and optimizes CSS             |
| Asset processing      | Handles images, fonts and other assets  |
| Hashing               | Generates content-based asset filenames |

Vite uses Rollup for production bundling. Its development server uses a different approach based on native ES modules and dependency pre-bundling.

## **4. How do you configure code splitting?**

Example in `vite.config.js`:

```javascript
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],

  build: {
    minify: "esbuild",

    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ["react", "react-dom"]
        }
      }
    }
  }
});
```

This example creates a separate shared vendor chunk for React dependencies.

For route-based splitting:

```javascript
import { lazy, Suspense } from "react";

const Dashboard = lazy(() => import("./Dashboard"));
const Reports = lazy(() => import("./Reports"));

function App() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <Dashboard />
    </Suspense>
  );
}
```

The Reports module can be downloaded separately when rendered.

## **5. How do you analyze the bundle size?**

I use `rollup-plugin-visualizer`.

```bash
npm install -D rollup-plugin-visualizer
```

Configure:

```javascript
import { visualizer } from "rollup-plugin-visualizer";

export default defineConfig({
  plugins: [
    react(),
    visualizer({
      filename: "stats.html",
      open: true,
      gzipSize: true,
      brotliSize: true
    })
  ]
});
```

After running:

```bash
npm run build
```

I can inspect:

- Which libraries consume the most space.
- Duplicate dependencies.
- Unused modules.
- Initial bundle size.
- Separate JavaScript chunks.
- Gzip and Brotli sizes.

## **6. How do you bundle code using Webpack?**

Webpack uses a configuration file called `webpack.config.js`.

Basic example:

```javascript
const path = require("path");

module.exports = {
  mode: "production",

  entry: "./src/index.js",

  output: {
    filename: "bundle.js",
    path: path.resolve(__dirname, "dist")
  },

  optimization: {
    usedExports: true,
    minimize: true
  }
};
```

Webpack supports loaders and plugins for transforming JSX, processing CSS, optimizing assets and generating bundles.

## **7. Vite vs Webpack**

| Feature            | Vite                                  | Webpack                               |
| ------------------ | ------------------------------------- | ------------------------------------- |
| Development        | Native ES modules                     | Bundled development pipeline          |
| Production bundler | Rollup                                | Webpack                               |
| Configuration      | Generally simpler                     | Highly configurable                   |
| HMR                | Fast development updates              | Hot Module Replacement                |
| Optimization       | Tree shaking, splitting, minification | Tree shaking, splitting, minification |

## **8. Senior React interview answer**

In my React applications, I use build tools like Vite or Webpack to bundle the application code.

For example, with Vite, I run npm run build to generate the production build.

During the build process, the bundler resolves dependencies, transforms JSX, performs tree shaking, code splitting, minification and asset optimization.

I also use dynamic imports for route-based code splitting so that users don't need to download the entire application upfront.

After bundling, I analyze the production bundle using tools like Rollup Visualizer or Webpack Bundle Analyzer to identify large dependencies and optimize the initial JavaScript payload.

Finally, I verify the production build and deploy the generated dist folder through the CI/CD pipeline.

## **9. Follow-up questions an interviewer may ask**

1. What is the difference between a bundler, transpiler and compiler?
2. What is the difference between Vite and Webpack internally?
3. What are loaders and plugins in Webpack?
4. What is the difference between development and production builds?
5. How do you handle duplicate dependencies in a bundle?
6. What is the difference between Gzip and Brotli compression?
7. How do you configure bundle size limits in CI/CD?

**My recommendation:** For a senior React interview, understand the complete journey from JSX source code → module resolution → bundling → optimization → production assets → browser loading.

# **Senior React Developer: Complete Bundling and Build Process**

Let's understand all seven questions using a React + TypeScript + Vite banking application.

The important thing for a senior developer is to understand the complete journey:

## **React source code to browser**

1. **JSX / TSX source code**

   React components, hooks, CSS, images and dependencies.
2. **Transpilation**

   Convert JSX and TypeScript into JavaScript the browser can execute.
3. **Module resolution**

   Resolve imports, packages and dependencies.
4. **Bundling**

   Combine and organize modules into browser-deliverable files.
5. **Optimization**

   Tree shaking, minification, code splitting and asset optimization.
6. **Production assets**

   Generate HTML, JavaScript chunks, CSS, images and fonts.
7. **Browser loading**

   Download, parse, execute JavaScript and render the React application.

## **1. What is the difference between a Bundler, Transpiler and Compiler?**

These three tools have different responsibilities.

| Tool       | Responsibility                                                              | Examples                 |
| ---------- | --------------------------------------------------------------------------- | ------------------------ |
| Transpiler | Converts code from one syntax/language version to another                   | Babel, TypeScript        |
| Compiler   | Analyzes and transforms code into another representation or executable form | TypeScript compiler, SWC |
| Bundler    | Resolves dependencies and creates optimized output bundles                  | Webpack, Rollup, esbuild |

### **A. Transpiler**

Suppose you write JSX:

```javascript
function Welcome() {
  return <h1>Hello React</h1>;
}
```

The browser does not understand JSX syntax directly.

A transpiler such as Babel transforms JSX into JavaScript:

```javascript
import { jsx } from "react/jsx-runtime";

function Welcome() {
  return jsx("h1", {
    children: "Hello React"
  });
}
```

This is a simplified illustration of JSX transformation.

### **B. Compiler**

A compiler analyzes source code and transforms it into another representation, often performing checks and optimizations.

For example, TypeScript:

```typescript
interface Account {
  id: number;
  balance: number;
}

const account: Account = {
  id: 101,
  balance: 50000
};
```

Can produce JavaScript:

```javascript
const account = {
  id: 101,
  balance: 50000
};
```

The TypeScript compiler also performs type checking when configured to do so.

Important: TypeScript types are erased during compilation. TypeScript does not automatically validate API responses at runtime.

### **C. Bundler**

Suppose your React application contains:

```javascript
// App.jsx
import Header from "./Header";
import Dashboard from "./Dashboard";
import "./App.css";

function App() {
  return (
    <>
      <Header />
      <Dashboard />
    </>
  );
}

export default App;
```

The bundler follows the import graph and prepares the required modules and assets for browser delivery.

**Remember:**

- Transpiler: transforms syntax.
- Compiler: analyzes and transforms source code.
- Bundler: organizes dependencies into output files.

These responsibilities can overlap. Modern tools like esbuild and SWC can perform several of them.

**Interview answer:**

A transpiler converts code from one syntax or language version to another, such as transforming JSX into JavaScript.

A compiler performs broader source-code analysis and transformation, such as TypeScript type checking and JavaScript output generation.

A bundler resolves application dependencies and organizes modules into optimized output files.

In a React application, these processes work together to convert JSX and TypeScript source code into production-ready assets that browsers can load.

## **2. What is the difference between Vite and Webpack internally?**

This is an important senior-level question.

The main difference is how they handle development and production builds.

### **Vite architecture**

During development, Vite uses native ES modules supported by modern browsers.

It does not need to bundle the entire application before starting the development server.

**Vite development**

React source files

Vite development server

Browser loads native ES modules

For example:

```javascript
import Dashboard from "./Dashboard.jsx";
import Header from "./Header.jsx";
```

The browser requests the modules as needed from the development server.

Vite also pre-bundles dependencies to optimize dependency handling.

### **Webpack architecture**

Webpack generally builds a dependency graph and bundles modules for its development server as well as production.

**Webpack development**

React source files

Webpack dependency graph and compilation

Development bundles served to browser

### **Comparison**

| Feature             | Vite                                  | Webpack                      |
| ------------------- | ------------------------------------- | ---------------------------- |
| Development         | Native ES modules                     | Development bundling         |
| Dependency handling | Dependency pre-bundling               | Module graph and compilation |
| Production          | Rollup-based bundling in current Vite | Webpack bundling             |
| Configuration       | Generally simpler                     | More extensive configuration |
| HMR                 | Fast module updates                   | Hot Module Replacement       |
| Loaders             | Plugin-based transformation pipeline  | Loaders                      |
| Plugins             | Vite/Rollup plugin ecosystem          | Webpack plugin ecosystem     |

### **Example commands**

Vite:

```bash
npm run dev
npm run build
```

Webpack:

```bash
npx webpack serve --mode development
npx webpack --mode production
```

**Important:** Vite's production build uses Rollup in the current architecture. Vite's newer Rolldown-based bundler transition may affect this detail depending on the version. Always check the version used by the project.

**Interview answer:**

The main difference between Vite and Webpack is their development architecture.

Vite uses native ES modules during development, so it avoids bundling the entire application before serving it. It also pre-bundles dependencies for efficient browser loading.

Webpack generally builds a module dependency graph and serves compiled bundles during development.

For production, Vite uses a Rollup-based bundling pipeline, while Webpack uses its own bundling engine.

I would choose based on project requirements, existing configuration, ecosystem compatibility and build performance.

## **3. What are Loaders and Plugins in Webpack?**

Webpack uses loaders and plugins to process and optimize application resources.

### **A. Loaders**

Loaders transform individual files before they are included in the bundle.

Example: React JSX transformation.

Install:

```bash
npm install -D webpack webpack-cli babel-loader @babel/core @babel/preset-react
```

Webpack configuration:

```javascript
module.exports = {
  module: {
    rules: [
      {
        test: /\.jsx?$/,
        exclude: /node_modules/,
        use: {
          loader: "babel-loader",
          options: {
            presets: ["@babel/preset-react"]
          }
        }
      }
    ]
  }
};
```

Other common loaders:

| Loader       | Purpose                           |
| ------------ | --------------------------------- |
| babel-loader | Transform JavaScript and JSX      |
| css-loader   | Resolve CSS imports               |
| style-loader | Inject CSS into the DOM           |
| sass-loader  | Compile SCSS/Sass                 |
| ts-loader    | Compile TypeScript                |
| file-loader  | Older approach for handling files |

### **B. Plugins**

Plugins perform broader build-level tasks.

Examples:

| Plugin               | Purpose                         |
| -------------------- | ------------------------------- |
| HtmlWebpackPlugin    | Generate HTML file              |
| MiniCssExtractPlugin | Extract CSS into separate files |
| DefinePlugin         | Define build-time constants     |
| BundleAnalyzerPlugin | Analyze bundle size             |
| TerserPlugin         | Minify JavaScript               |

Example:

```javascript
const HtmlWebpackPlugin =
  require("html-webpack-plugin");

module.exports = {
  plugins: [
    new HtmlWebpackPlugin({
      template: "./src/index.html"
    })
  ]
};
```

### **Difference**

| Loaders                      | Plugins                                |
| ---------------------------- | -------------------------------------- |
| Transform individual modules | Perform broader build tasks            |
| Configured in `module.rules` | Configured in `plugins`                |
| Process files                | Extend the compilation/build lifecycle |
| Example: babel-loader        | Example: HtmlWebpackPlugin             |

**Interview answer:**

Loaders and plugins are two important parts of Webpack.

Loaders transform individual files before bundling. For example, babel-loader converts JSX and modern JavaScript into browser-compatible JavaScript.

Plugins perform broader operations during the build lifecycle, such as generating HTML, extracting CSS, defining environment variables and analyzing bundle sizes.

In short, loaders transform modules, whereas plugins extend the overall build process.

## **4. What is the difference between Development and Production builds?**

A development build is optimized for developer productivity, while a production build is optimized for end users.

### **Development build**

When running:

```bash
npm run dev
```

The application typically has:

- Fast startup and Hot Module Replacement (HMR).
- Source maps for debugging.
- Helpful error messages.
- Less aggressive optimization.
- Development-only React checks and warnings.

Example:

```javascript
function Account() {
  return <h2>Account Balance</h2>;
}
```

You can modify the component and see the changes in the browser without manually refreshing the entire page.

### **Production build**

When running:

```bash
npm run build
```

The application typically has:

- Minification.
- Tree shaking.
- Code splitting.
- Asset optimization.
- Content-hashed filenames.
- Production React build.
- Optimized CSS and JavaScript.

### **Comparison**

| Feature                  | Development               | Production            |
| ------------------------ | ------------------------- | --------------------- |
| Purpose                  | Development and debugging | End-user delivery     |
| Minification             | Usually no                | Yes                   |
| Tree shaking             | Usually less aggressive   | Yes                   |
| Source maps              | Developer-friendly        | Optional/configurable |
| HMR                      | Enabled                   | Disabled              |
| Debugging                | Easier                    | Less readable         |
| Bundle size              | Usually larger            | Optimized             |
| React development checks | Enabled                   | Production behavior   |

### **How do I verify?**

```bash
# Start development server
npm run dev

# Generate production build
npm run build

# Test production build locally
npm run preview
```

**Important:** I would never judge production performance only from the development server. I would test the actual production build because its bundle structure and optimization behavior are different.

**Interview answer:**

A development build focuses on developer experience, including fast refresh, debugging and useful error messages.

A production build focuses on performance and optimized delivery. It performs operations such as tree shaking, minification, code splitting and asset optimization.

In my React projects, I use the development server during implementation and generate a production build to analyze bundle size, test performance and validate the application before deployment.

## **5. How do you handle duplicate dependencies in a bundle?**

This is particularly important in large React applications where multiple teams or modules use shared libraries.

### **Real-world scenario**

Suppose your banking dashboard uses:

```plaintext
Banking Application
  ├── Dashboard
  │    └── moment.js
  ├── Reports
  │    └── moment.js
  └── Transactions
       └── moment.js
```

Different modules might resolve different versions of the same dependency.

This can increase bundle size and sometimes cause runtime issues.

### **Step 1: Identify duplicate dependencies**

Run:

```bash
npm ls moment
```

Check duplicate dependency versions:

```bash
npm dedupe
```

You can also use:

```bash
npx webpack-bundle-analyzer
```

For Vite, use Rollup Visualizer.

### **Step 2: Check package versions**

Example:

```json
{
  "dependencies": {
    "moment": "^2.29.0"
  }
}
```

If multiple packages require compatible versions, align their dependency versions where possible.

### **Step 3: Deduplicate dependencies**

For Vite:

```javascript
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],

  resolve: {
    dedupe: ["react", "react-dom"]
  }
});
```

This can be particularly useful in monorepos or linked packages where multiple copies of React may otherwise be resolved.

For npm:

```bash
npm dedupe
```

Review the lockfile changes and run tests afterward.

### **Step 4: Check alternative libraries**

For example, if you use a large date library for simple formatting, consider a smaller alternative such as `date-fns`, provided it meets the application's requirements.

### **Step 5: Verify**

I would:

- Compare bundle analyzer reports.
- Check duplicate package versions.
- Run unit and integration tests.
- Verify that only one intended React runtime is included.
- Compare initial bundle transfer size.

**Important senior-level point:** Not every repeated dependency is necessarily duplicated in the final bundle. Bundlers can share common modules across chunks. I would verify the actual generated output before changing dependencies.

**Interview answer:**

I handle duplicate dependencies by first analyzing the dependency tree using npm ls and inspecting the production bundle with a bundle analyzer.

I identify whether the same library is included multiple times because of incompatible versions, workspace resolution or incorrect imports.

Then I align compatible package versions, use npm dedupe where appropriate, and configure Vite dependency deduplication when required.

Finally, I validate the generated bundle and run regression tests to ensure the changes have not introduced compatibility issues.

## **6. What is the difference between Gzip and Brotli compression?**

Both Gzip and Brotli are compression algorithms used to reduce the size of files transferred from a server to a browser.

Imagine your React application's JavaScript bundle is 1 MB.

The server can compress it before sending it to the browser.

**Browser download process**

**1 MB JavaScript file**

**Gzip**

# **300 KB**

Illustrative size

**Brotli**

# **250 KB**

Illustrative size

Actual compression depends on file contents and compression settings.

### **Comparison**

| Feature           | Gzip                       | Brotli                                   |
| ----------------- | -------------------------- | ---------------------------------------- |
| Compression       | Good                       | Often better                             |
| File size         | Usually larger             | Often smaller                            |
| Compression speed | Generally fast             | Depends on quality setting               |
| Decompression     | Widely supported           | Widely supported                         |
| Browser support   | Excellent                  | Excellent                                |
| Typical use       | Static and dynamic content | Particularly effective for static assets |

### **How do you enable compression?**

Usually, compression is configured at the hosting server or CDN rather than inside React itself.

For example, Nginx:

```nginx
gzip on;
gzip_types
  text/css
  application/javascript
  application/json;
```

For Brotli, an Nginx deployment needs Brotli module support:

```nginx
brotli on;
brotli_comp_level 5;
brotli_types
  text/css
  application/javascript
  application/json;
```

### **How do you verify?**

Open Chrome DevTools → Network → select a JavaScript file → Headers.

Look for:

```plaintext
Content-Encoding: br
```

Or:

```plaintext
Content-Encoding: gzip
```

Also inspect the transferred size versus resource size.

**Senior-level point:** Minification and compression are different.

- Minification changes the JavaScript file itself.
- Gzip/Brotli compresses the file during transfer.
- The browser decompresses it before JavaScript execution.

**Interview answer:**

Gzip and Brotli are compression algorithms used to reduce the amount of data transferred from the server to the browser.

Brotli generally provides better compression ratios than Gzip, especially for static JavaScript, CSS and HTML assets, although the result depends on the content and compression settings.

I would configure compression at the CDN or web server level, verify the Content-Encoding response header in Chrome DevTools, and compare the transferred size.

This reduces network transfer time and helps improve initial page loading.

## **7. How do you configure bundle size limits in CI/CD?**

This is a very important senior-level and team-ownership question.

Imagine your React application currently has an initial JavaScript budget of 250 KB compressed.

A developer adds a large dependency, increasing the initial bundle to 500 KB.

I want Jenkins to detect this before the code reaches production.

### **Step 1: Define performance budgets**

Example budgets (illustrative project targets):

| Metric                      | Budget         |
| --------------------------- | -------------- |
| Initial JS, gzip            | 250 KB         |
| Initial CSS, gzip           | 100 KB         |
| Individual lazy chunk, gzip | 300 KB         |
| LCP, lab test               | 2.5 sec target |

Budgets should be based on application requirements and measured baselines.

### **Step 2: Install size-limit**

```bash
npm install -D size-limit @size-limit/file
```

Add configuration to `package.json`:

```json
{
  "scripts": {
    "build": "vite build",
    "check:size": "size-limit"
  },
  "size-limit": [
    {
      "path": "dist/assets/index-*.js",
      "limit": "250 KB",
      "gzip": true
    }
  ]
}
```

This is a basic example. In a real application, I would configure checks for the actual entry and critical dependency chunks, not assume every chunk matching the pattern is an independent initial payload.

### **Step 3: Configure Jenkins pipeline**

```groovy
pipeline {
    agent any

    stages {

        stage('Install') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Unit Tests') {
            steps {
                sh 'npm test -- --run'
            }
        }

        stage('Build') {
            steps {
                sh 'npm run build'
            }
        }

        stage('Bundle Size Check') {
            steps {
                sh 'npm run check:size'
            }
        }

        stage('Deploy to Staging') {
            steps {
                sh 'npm run deploy:staging'
            }
        }

        stage('Performance Tests') {
            steps {
                sh 'npm run test:performance'
            }
        }
    }
}
```

### **Step 4: Fail the build when budgets are exceeded**

For example:

**Jenkins build result**

Initial JS budget

PASS

Actual 220 KB / Budget 250 KB

Initial CSS budget

PASS

Actual 75 KB / Budget 100 KB

Lazy chunk budget

FAIL

Actual 350 KB / Budget 300 KB

The pipeline should fail when a required performance budget is exceeded.

I would also retain bundle reports as CI artifacts so developers can investigate which dependency caused the increase.

### **Step 5: Add Lighthouse performance testing**

Run Lighthouse CI against the staging deployment to check:

- LCP.
- CLS.
- Performance score.
- Resource sizes.
- Other lab performance diagnostics.

Do not use a single Lighthouse score as the only production performance gate. Use controlled lab testing and real-user monitoring together.

**Interview answer:**

I configure bundle size budgets as part of the CI/CD pipeline.

First, I establish baseline limits for initial JavaScript, CSS and important lazy-loaded chunks.

After the production build, I use tools such as Size Limit or bundle analyzers to measure the generated assets.

I configure Jenkins to fail the pipeline if the agreed bundle size thresholds are exceeded.

I also run Lighthouse performance tests against staging and retain reports for comparison.

Finally, after deployment, I monitor real-user Core Web Vitals to ensure that build-time optimizations translate into actual user experience improvements.

# **Complete practical example: From JSX to browser loading**

Let's connect all seven concepts into one build pipeline.

### **Step 1. Developer writes source code**

```javascript
// Dashboard.jsx
import React from "react";
import Header from "./Header";
import AccountSummary from "./AccountSummary";

export default function Dashboard() {
  return (
    <>
      <Header />
      <AccountSummary />
    </>
  );
}
```

### **Step 2. Module resolution**

The build tool resolves:

- `react` from `node_modules`.
- `Header` from the local component directory.
- `AccountSummary` from the local component directory.
- CSS, fonts and image imports.

### **Step 3. Transformation**

JSX and TypeScript are transformed into browser-compatible JavaScript.

Tools can include:

- Babel.
- TypeScript.
- SWC.
- esbuild.

### **Step 4. Bundling**

The bundler builds the dependency graph and organizes modules into output chunks.

For example:

```plaintext
dist/
 ├── index.html
 └── assets/
      ├── index-a81d.js
      ├── vendor-b71f.js
      ├── Reports-c82e.js
      ├── index-d91f.css
      └── logo-f12a.svg
```

### **Step 5. Optimization**

The build pipeline applies:

- Tree shaking.
- Minification.
- Code splitting.
- CSS optimization.
- Asset hashing.

### **Step 6. Deployment**

The generated `dist` folder is deployed to a hosting platform such as AWS S3 + CloudFront, Azure or GCP.

The CDN can serve compressed assets using Brotli or Gzip and apply caching policies.

### **Step 7. Browser loading and rendering**

## **What happens in the browser?**

1. **HTML download**

   Browser requests `index.html`.
2. **CSS and JavaScript download**

   Browser discovers and requests required assets.
3. **JavaScript parsing and execution**

   Browser parses and executes JavaScript, initializes React and processes the application.
4. **React rendering**

   React renders components and updates the DOM.
5. **Browser painting**

   Browser calculates layout, paints and displays the page.
6. **Lazy-loaded routes**

   When the user opens Reports, the browser downloads the Reports chunk if it is not already available.

## **Final senior-level revision**

| Question                          | What you should remember                                 |
| --------------------------------- | -------------------------------------------------------- |
| Bundler vs transpiler vs compiler | Organize vs transform vs analyze and compile             |
| Vite vs Webpack                   | Different development and production build architectures |
| Loaders vs plugins                | Transform modules vs extend build lifecycle              |
| Development vs production         | Developer experience vs optimized delivery               |
| Duplicate dependencies            | Analyze dependency graph and deduplicate                 |
| Gzip vs Brotli                    | Compress transferred assets                              |
| Bundle size limits                | Enforce performance budgets in CI/CD                     |

**The most important interview statement:**

As a senior React developer, I look at bundling as a complete application delivery process, not just running a build command.

I understand how source code is transformed, how dependencies are resolved, how modules are bundled, and how production optimizations such as tree shaking, minification and code splitting work.

I also analyze bundle size, remove duplicate dependencies, configure compression and establish performance budgets in CI/CD.

Finally, I validate the generated production assets in the browser and monitor real-user performance to ensure that our build optimizations improve the actual user experience.

**Recommended hands-on exercise:** Build the same small banking dashboard using Vite, inspect its dependency graph, generate a production bundle report, introduce route-based code splitting, and compare the initial JavaScript payload before and after.

We'll build a small **Vite + React + TypeScript banking dashboard** in two stages:

1. **Before optimization:** all dashboard pages load through normal imports. Build it and record the initial JavaScript payload.
2. **After optimization:** split pages using `React.lazy()` and `Suspense`, rebuild, and compare the initial payload with the original.

We'll also inspect the dependency graph and produce a production bundle report. The important distinction is that **total build size and initial JavaScript payload are not the same**: code splitting can reduce what the browser downloads initially while leaving total application code roughly unchanged.

The dashboard source is in place: Overview, Accounts, Transactions and Investments, with a cash-flow chart, account summary, quick actions and transaction table.

One limitation in this environment: package installation is timing out, so I can't honestly claim to have run Vite builds or measured real bundle sizes here. I'll include a repeatable measurement script so the before/after figures are generated from actual production builds on your machine—not made-up numbers.

## **Project files**

**Banking Dashboard Vite Lab**

React · TypeScript · Vite · React Router · Recharts

Created

Download the complete project ZIP

Read the project README

## **What is included**

| Feature              | Implementation              |
| -------------------- | --------------------------- |
| Banking overview     | Balance, income, expenses   |
| Cash-flow chart      | Recharts                    |
| Accounts             | Account summaries           |
| Transactions         | Transaction table           |
| Investments          | Portfolio allocation        |
| Before optimization  | Static route imports        |
| After optimization   | `React.lazy()` + `Suspense` |
| Bundle visualization | `vite-bundle-visualizer`    |
| Comparison           | Raw and gzip initial JS     |

## **Run it locally**

Extract the ZIP, open the project directory and run:

```bash
npm install
npm run dev
```

## **Generate the actual bundle comparison**

Run:

```bash
npm run measure
```

The script will:

1. Build the static-import version into `dist-before`.
2. Generate `reports/bundle-before.html`.
3. Build the lazy-loaded version into `dist-after`.
4. Generate `reports/bundle-after.html`.
5. Compare initial JavaScript raw and gzip sizes.
6. Generate `reports/comparison.md`.

**Expected output files:**

```plaintext
banking-dashboard/
├── dist-before/
├── dist-after/
└── reports/
    ├── bundle-before.html
    ├── bundle-after.html
    └── comparison.md
```

I couldn't execute the builds because npm package installation timed out in this environment. Therefore, I haven't included fabricated bundle sizes or claimed a measured improvement.

## **What you should observe**

**Before: Static imports**

```typescript
import Dashboard from './pages/Dashboard';
import Accounts from './pages/Accounts';
import Transactions from './pages/Transactions';
import Investments from './pages/Investments';
```

All route modules are included in the initial static dependency graph.

**After: Lazy imports**

```typescript
const Dashboard = lazy(
  () => import('./pages/Dashboard')
);

const Accounts = lazy(
  () => import('./pages/Accounts')
);

const Transactions = lazy(
  () => import('./pages/Transactions')
);

const Investments = lazy(
  () => import('./pages/Investments')
);
```

Route modules are fetched when their routes are visited.

**Senior interview takeaway:** Compare the entry point and its static dependencies—not the total `dist` folder size. Then verify in Chrome DevTools Network that the initial page downloads fewer JavaScript bytes and that navigation loads the appropriate chunks without introducing unacceptable delays.
