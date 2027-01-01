# Option 1: Next.js (App Router)

### Option 1: Next.js (App Router)

1. **Install Tailwind CSS & PostCSS plugin:**
   Run the following command in your project root:

```bash
npm install tailwindcss @tailwindcss/postcss postcss

```

1. **Configure PostCSS:**
   Create a `postcss.config.mjs` file in your root directory:

```javascript
export default {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};
```

1. **Import Tailwind in your CSS:**
   Add the `@import` directive to `app/globals.css`:

```css
@import "tailwindcss";
```

1. **Start using Tailwind classes:**
   Use Tailwind utility classes directly in your React components:

```js
export default function Page() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-900 text-white">
      <h1 className="text-3xl font-bold">Hello Tailwind CSS!</h1>
    </main>
  );
}
```

---
