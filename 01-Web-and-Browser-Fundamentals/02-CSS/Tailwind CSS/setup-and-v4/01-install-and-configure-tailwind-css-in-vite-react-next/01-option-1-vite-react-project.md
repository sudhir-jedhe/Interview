# Option 1: Vite + React Project

### Option 1: Vite + React Project

**1. Create a project and navigate to it**

```bash
npm create vite@latest my-app -- --template react
cd my-app
npm install

```

**2. Install Tailwind CSS and the Vite plugin**

```bash
npm install tailwindcss @tailwindcss/vite

```

**3. Configure the Vite plugin**
Add `@tailwindcss/vite` to `vite.config.js` (or `vite.config.ts`):

```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
})

```

**4. Import Tailwind in your CSS**
In `src/index.css`, replace all contents with:

```css
@import "tailwindcss";

```

**5. Start the development server**

```bash
npm run dev

```

---

