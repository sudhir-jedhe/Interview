# Option 2: Vite (React, Vue, Svelte, or Vanilla)

### Option 2: Vite (React, Vue, Svelte, or Vanilla)

1. **Install Tailwind CSS & Vite Plugin:**
Install the dedicated Vite plugin:

```bash
npm install tailwindcss @tailwindcss/vite

```

1. **Add the plugin to vite.config.ts:**
Update your `vite.config.ts` (or `vite.config.js`):

```typescript
import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [
    tailwindcss(),
  ],
});

```

1. **Import Tailwind in your entry stylesheet:**
Add the `@import` directive to your main CSS file (e.g., `src/index.css` or `src/style.css`):

```css
@import "tailwindcss";

```

---

