# Option 2: Next.js Project

### Option 2: Next.js Project

#### For a New Next.js Project (Fastest)

Running `create-next-app` automatically configures Tailwind when selected in the prompt:

```bash
npx create-next-app@latest my-next-app
# Select "Yes" when prompted: "Would you like to use Tailwind CSS?"

```

#### For an Existing Next.js Project

**1. Install Tailwind CSS and PostCSS plugin**

```bash
npm install tailwindcss @tailwindcss/postcss postcss

```

**2. Configure `postcss.config.mjs**`Create or update`postcss.config.mjs` in the project root:

```javascript
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;
```

**3. Import Tailwind in global CSS**
In `app/globals.css` (App Router) or `styles/globals.css` (Pages Router), add:

```css
@import "tailwindcss";
```

**4. Start the development server**

```bash
npm run dev

```

---

### Verification Example

Test that styling works by adding Tailwind classes to `src/App.jsx` (Vite) or `app/page.tsx` (Next.js):

```js
export default function App() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-900 text-white">
      <div className="p-8 bg-slate-800 rounded-2xl shadow-xl text-center">
        <h1 className="text-3xl font-bold text-sky-400">Tailwind is Ready!</h1>
        <p className="mt-2 text-slate-300">
          Utility classes are working properly.
        </p>
      </div>
    </main>
  );
}
```
