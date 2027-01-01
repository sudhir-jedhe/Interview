# Method 3: Deferred Loading with rel="stylesheet"

#### Method 3: **Deferred Loading with `rel="stylesheet"`**

This method is typically used for non-essential CSS (for example, for additional components or content not visible above the fold). This ensures the CSS file does not block the page render.

```html
<link
  rel="stylesheet"
  href="styles.css"
  media="all"
  onload="this.onload=null;this.media='all';"
/>
```

---

### 4. **Split CSS into Multiple Files**

Instead of serving one large CSS file for the entire site, split your CSS into smaller, more modular files based on the content and pages that require them. This reduces the initial CSS file size and allows the browser to load only the styles that are necessary for each page.

- **Page-Specific CSS**: Load only the CSS for the specific page or component the user is on (this can be done using code splitting or modular CSS techniques).

#### Example: **Using Webpack to Split CSS Files**

In Webpack, you can use **`mini-css-extract-plugin`** to split the CSS into separate files for each module:

```javascript
// webpack.config.js
const MiniCssExtractPlugin = require("mini-css-extract-plugin");

module.exports = {
  module: {
    rules: [
      {
        test: /\.css$/,
        use: [MiniCssExtractPlugin.loader, "css-loader"],
      },
    ],
  },
  plugins: [
    new MiniCssExtractPlugin({
      filename: "[name].css",
    }),
  ],
};
```

---

### 5. **Use CSS Containing Only What’s Needed**

Avoid loading large CSS frameworks (like Bootstrap, Foundation, etc.) in their entirety when only a few styles are needed. Instead, use a **customized build** or **modular imports**.

- **Bootstrap**: Customize your build of Bootstrap to include only the components you actually use.
- **Tailwind CSS**: If using Tailwind, enable **PurgeCSS** to remove unused classes in production.

#### Example: **Customizing Bootstrap**

Instead of including the entire Bootstrap CSS, you can create a custom build by only including the necessary components:

```bash
# Install Bootstrap
npm install bootstrap

# Import only the required components in your main CSS file
@import "~bootstrap/dist/css/bootstrap-grid.min.css";
@import "~bootstrap/dist/css/bootstrap-reboot.min.css";
```

---

### 6. **Use CSS Variables for Dynamic Styling**

CSS variables allow you to create reusable CSS values that can be dynamically adjusted. By leveraging CSS variables, you can reduce the need for multiple CSS files or redundant styles, which makes it easier to optimize and maintain your styles.

#### Example

```css
:root {
  --primary-color: #3498db;
  --secondary-color: #2ecc71;
}

body {
  background-color: var(--primary-color);
}

button {
  background-color: var(--secondary-color);
}
```

This helps to minimize redundant definitions in CSS, allowing for easier customizations and less bloat.

---

### 7. **Use HTTP/2 for Parallel Requests**

HTTP/2 allows for multiple requests to be multiplexed over a single connection. This can significantly improve the delivery of multiple CSS files by reducing the overhead associated with multiple connections.

#### Tips for HTTP/2 Optimization

- **Combine CSS**: When possible, combine CSS files into fewer requests, as HTTP/2 will handle these efficiently.
- **Use CDN**: Serve your CSS files from a CDN that supports HTTP/2 for even faster delivery.

---

### 8. **Optimize CSS with PurgeCSS**

**PurgeCSS** is a tool that helps you remove unused CSS by analyzing your HTML and JavaScript files. By using PurgeCSS, you can ensure that only the CSS used in the actual application is included in the final production build.

#### Example (Using PurgeCSS with Webpack)

1. Install **PurgeCSS**:

   ```bash
   npm install purgecss-webpack-plugin --save-dev
   ```

2. Add it to your Webpack configuration:

   ```javascript
   const PurgecssPlugin = require("purgecss-webpack-plugin");
   const path = require("path");

   module.exports = {
     plugins: [
       new PurgecssPlugin({
         paths: glob.sync(`${path.join(__dirname, "src")}/**/*.js`),
       }),
     ],
   };
   ```

---

### 9. **Avoid Inline CSS (When Possible)**

While **inline styles** can improve performance for critical CSS, it’s generally better to serve external CSS files for caching purposes. Inline CSS cannot be cached, leading to increased data transfer on subsequent visits.

Use **critical CSS** for inlining, but for the rest of your CSS, it’s better to serve it as an external file.

---

### 10. **Use Web Font Loading Strategies**

Web fonts can impact your page load times and performance, especially when used alongside CSS. Make sure you use appropriate strategies for loading fonts:

- **Font Display Strategy**: Use `font-display: swap` in your CSS to ensure text remains visible while web fonts load.
- **Preload Fonts**: Use `<link rel="preload">` to preload font files for quicker rendering.

#### Example

```html
<link
  rel="preload"
  href="fonts/my-font.woff2"
  as="font"
  type="font/woff2"
  crossorigin="anonymous"
/>
```

---

### Conclusion

By following these **CSS optimization techniques**, you can significantly improve the performance of your web application or website. Here’s a quick recap of the methods to optimize CSS delivery:

1. **Minify CSS**: Reduce the file size by removing unnecessary characters.
2. **Critical CSS**: Inline only the CSS needed for above-the-fold content.
3. **Async/Deferred CSS**: Load non-essential CSS asynchronously or preload it.
4. **CSS Splitting**: Break large CSS files into smaller chunks based on usage.
5. **Remove Unused CSS**: Use tools like **PurgeCSS** to eliminate unused styles.
6. **Modularize CSS**: Only include the parts of CSS frameworks that are used.
7. **HTTP/2**: Serve CSS files over HTTP/2 for better multiplexing and performance.
8. **Font Loading**: Use smart font loading strategies to minimize render-blocking.

These techniques will help ensure that your website loads faster, enhances the user experience, and performs better in terms of Core Web Vitals and SEO.
