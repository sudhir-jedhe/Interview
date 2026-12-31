# 2. Critical Rendering Path (CRP)

CRP is the sequence browsers follow to display a page.

```text
HTML
 ↓
DOM
 ↓
CSS
 ↓
CSSOM
 ↓
Render Tree
 ↓
Layout
 ↓
Paint
 ↓
Composite
```

---

## Visual Flow

```text
HTML
   ↓
 DOM
   ↓
CSSOM
   ↓
Render Tree
   ↓
 Layout
   ↓
 Paint
```

---

## Example

&lt;div&gt;Hello&lt;/div&gt;![Visualization](../../../Assets/images/extracted/03-2-critical-rendering-path-crp-5759a4f1-01.png)

Browser:

### Step 1

Parse HTML

```text
DOM
```

### Step 2

Parse CSS

```text
CSSOM
```

### Step 3

Create Render Tree

```text
DOM + CSSOM
```

### Step 4

Layout

```text
Width
Height
Position
```

### Step 5

Paint

```text
Background
Text
Borders
```

---

## CRP Optimisation

### Minify CSS

```text
Less parsing
```

### Inline Critical CSS

&lt;style&gt;.hero{ color:red}&lt;/style&gt;![Visualization](../../../Assets/images/extracted/03-2-critical-rendering-path-crp-5759a4f1-02.png)

### Defer JS

app.jsscript&gt;![Visualization](../../../Assets/images/extracted/03-2-critical-rendering-path-crp-5759a4f1-03.png)

### Optimise Images

```text
WebP
AVIF
Lazy Loading
```

---

