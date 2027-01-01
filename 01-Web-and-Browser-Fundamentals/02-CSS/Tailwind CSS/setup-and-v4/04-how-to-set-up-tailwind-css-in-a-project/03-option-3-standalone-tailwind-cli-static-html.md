# Option 3: Standalone Tailwind CLI (Static HTML / General Projects)

### Option 3: Standalone Tailwind CLI (Static HTML / General Projects)

1. **Install Tailwind CSS CLI:**
Install Tailwind locally:

```bash
npm install -D tailwindcss @tailwindcss/cli

```

1. **Create your input CSS file:**
Create `src/input.css` and add:

```css
@import "tailwindcss";

```

1. **Run the CLI build process:**
Start the build process in watch mode to generate your output stylesheet:

```bash
npx @tailwindcss/cli -i ./src/input.css -o ./dist/output.css --watch

```

1. **Link output CSS in your HTML:**
Include `./dist/output.css` inside your HTML `<head>`:

```html
<!doctype html>
<html>
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link href="./dist/output.css" rel="stylesheet" />
  </head>
  <body class="p-8 bg-slate-100">
    <h1 class="text-2xl font-bold text-indigo-600">Tailwind CLI is running!</h1>
  </body>
</html>

```
