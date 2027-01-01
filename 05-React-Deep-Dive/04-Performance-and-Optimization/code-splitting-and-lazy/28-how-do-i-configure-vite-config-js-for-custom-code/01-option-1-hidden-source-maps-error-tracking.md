# Option 1: Hidden Source Maps + Error Tracking (Sentry / LogRocket)

#### Option 1: Hidden Source Maps + Error Tracking (Sentry / LogRocket)

Generate source maps during production build, upload them automatically to an error monitoring tool (like Sentry), and delete the `.map` files from the final web host deployment.

```javascript
// vite.config.js
export default defineConfig({
  build: {
    sourcemap: 'hidden', // Generates .map files without comments inside bundle JS
  },
});

```

* **CI/CD Deployment Step:**

1. Run `npm run build`.
2. Upload `.map` files to Sentry via `@sentry/vite-plugin`.
3. Run `rm dist/**/*.map` before deploying `dist/` to your public server/S3 bucket.

