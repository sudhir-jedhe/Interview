# **Part 6 — CSS interview questions**

## **1. What is CSS?**

CSS stands for Cascading Style Sheets. It controls the presentation and layout of HTML elements.

```css
h1 {
  color: blue;
  font-size: 32px;
  text-align: center;
}
```

## **2. Difference between inline, internal, and external CSS**

**Inline:**

```html
<h1 style="color: red;">Hello</h1>
```

**Internal:**

```html
<style>
  h1 {
    color: blue;
  }
</style>
```

**External:**

```html
<link rel="stylesheet" href="style.css" />
```

External CSS is generally preferred for reusable styling and maintainability.

## **3. What are CSS selectors?**

```css
/* Element */
p {
  color: red;
}

/* Class */
.title {
  color: blue;
}

/* ID */
#header {
  background: black;
}

/* Attribute */
input[type="email"] {
  border: 1px solid gray;
}

/* Descendant */
.container p {
  margin: 10px;
}

/* Child */
.container > p {
  color: green;
}

/* Pseudo-class */
button:hover {
  background: orange;
}

/* Pseudo-element */
p::first-letter {
  font-size: 30px;
}
```

## **4. What is CSS specificity?**

Specificity determines which selector wins when multiple declarations conflict, subject to the cascade.

General specificity order:

1. Inline styles.
2. ID selectors.
3. Class, attribute, and pseudo-class selectors.
4. Type and pseudo-element selectors.

Example:

```css
p {
  color: blue;
}

.text {
  color: green;
}

#message {
  color: red;
}
```

```html
<p id="message" class="text">Hello</p>
```

The text is red because the ID selector has greater specificity.

**Senior interview point:** Specificity is not the only cascade consideration. Origin, importance, cascade layers, scoping, and source order also matter.

## **5. What is the CSS box model?**

Every element is represented by a box consisting of:

- Content.
- Padding.
- Border.
- Margin.

[Difference Between Margin and Padding: A CSS Guide](https://images.openai.com/static-rsc-4/drGB_mrLKWS5PLWqJQZN-YcGNRgPziTcqTHVYdEvuDlSGQt96rxNaJeOKF55aEnbMXXi5AmHQJrKwJvTeWOWfbdmyLZNkrR-W71gUywVK3DGkSvDK_NGGAzesGqyC55JFPQPRNOZArdcEB5C3hogfAiEJ2xN4uSA8Dj0LddVMxk?purpose=inline)

[codedesign.ai](https://codedesign.ai/blog/difference-between-margin-and-padding/?utm_source=chatgpt.com)

Example:

```css
.box {
  width: 200px;
  padding: 20px;
  border: 5px solid black;
  margin: 10px;
  box-sizing: content-box;
}
```

Total width:

\\[ 200 + 40 + 10 = 250px \\]

This excludes the margins.

With `border-box`, the declared width includes content, padding, and border.

```css
*,
*::before,
*::after {
  box-sizing: border-box;
}
```

## **6. Difference between **`display: none`**, **`visibility: hidden`**, and **`opacity: 0`

| Property             | Takes layout space? | Visible? | Interactive by default? |
| -------------------- | ------------------- | -------- | ----------------------- |
| `display: none`      | No                  | No       | No                      |
| `visibility: hidden` | Yes                 | No       | Generally no            |
| `opacity: 0`         | Yes                 | No       | Yes                     |

With opacity zero, an element can still receive pointer events and keyboard focus. Manage accessibility and interaction explicitly.

## **7. Difference between **`position: relative`**, **`absolute`**, **`fixed`**, and **`sticky`

| Position   | Behavior                                                      |
| ---------- | ------------------------------------------------------------- |
| `static`   | Normal document flow                                          |
| `relative` | Remains in flow; can be visually offset                       |
| `absolute` | Removed from normal flow; positioned against containing block |
| `fixed`    | Positioned relative to viewport in common cases               |
| `sticky`   | Acts like normal flow until its scroll threshold              |

Example:

```css
.parent {
  position: relative;
}

.child {
  position: absolute;
  top: 10px;
  right: 10px;
}
```

## **8. What is Flexbox?**

Flexbox is a one-dimensional layout system for arranging items in a row or column.

[What is a Flex Box?](https://images.openai.com/static-rsc-4/EE77KoF4hPeZ3LyxnFXBrsXnW4HGfG4BNt4SUWYkmSsMI5eOO5h0rn-DzhUpxtWegXk05xZh1IrzHM6nIOFsXomg8xD2D7J0zUAOH_cw8DnqkNDCvnnhu04WV9BO7RTSvXsyOQycNDk3N5DshEQ_TH_D2VQaVIg5LRGgJTLuqZI?purpose=inline)

[delasign.com](https://www.delasign.com/blog/what-is-a-flex-box/?utm_source=chatgpt.com)

```css
.container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
}
```

Important properties:

- `flex-direction`
- `justify-content`
- `align-items`
- `align-content`
- `flex-wrap`
- `flex-grow`
- `flex-shrink`
- `flex-basis`
- `gap`

## **9. What is CSS Grid?**

Grid is a two-dimensional layout system for rows and columns.

[The Ultimate Guide For Designing A Professional Responsive Website - DEV Community](https://images.openai.com/static-rsc-4/DDGZn3w-13BxnGYlZhayPbF6TBbyvch-JGhDsm1ILtsDbARMiX4IwjGamaRsJRn8cu-DnuQ_t12hRJ_KataZMxugV7qM5pLaHUHqXE4F6t15MsEauPo_brWVFb9gT6k-G15Kd6tlYmtEOONg6j4OP7t5cPgWf_bzzFaytXV1vKI?purpose=inline)

[dev.to](https://dev.to/mroman7/the-ultimate-guide-for-designing-a-professional-responsive-website-46ig?utm_source=chatgpt.com)

```css
.container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}
```

Responsive example:

```css
.container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 20px;
}
```

## **10. Difference between Flexbox and Grid**

| Flexbox                            | Grid                                  |
| ---------------------------------- | ------------------------------------- |
| One-dimensional                    | Two-dimensional                       |
| Row or column                      | Rows and columns                      |
| Content-oriented layouts           | Layout-oriented structures            |
| Great for navigation and alignment | Great for dashboards and page layouts |

They can also be combined in the same application.

## **11. Difference between **`px`**, **`%`**, **`em`**, and **`rem`

| Unit  | Meaning                                                                                                |
| ----- | ------------------------------------------------------------------------------------------------------ |
| `px`  | CSS pixel                                                                                              |
| `%`   | Relative to a property-dependent reference                                                             |
| `em`  | Relative to the computed font size of the relevant element or inherited context, depending on property |
| `rem` | Relative to root element font size                                                                     |
| `vw`  | Viewport width                                                                                         |
| `vh`  | Viewport height                                                                                        |

Example:

```css
html {
  font-size: 16px;
}

.parent {
  font-size: 20px;
}

.child {
  font-size: 1.5em; /* 30px */
  padding: 1rem; /* 16px */
}
```

## **12. What is **`z-index`**?**

`z-index` controls stacking order within the relevant stacking context.

```css
.modal {
  position: fixed;
  z-index: 1000;
}

.overlay {
  position: fixed;
  z-index: 999;
}
```

A higher `z-index` doesn't necessarily place an element above everything. Stacking contexts can constrain it.

Common stacking-context creators include:

- Positioned elements with a non-auto `z-index`.
- Certain transforms.
- Opacity below 1.
- Some containment and isolation properties.

## **13. Difference between **`visibility`** and **`display`

```css
.hidden1 {
  display: none;
}

.hidden2 {
  visibility: hidden;
}
```

- `display: none` removes the element from layout.
- `visibility: hidden` preserves layout space.

## **14. Difference between margin and padding**

| Margin                                | Padding                       |
| ------------------------------------- | ----------------------------- |
| Outside the border                    | Inside the border             |
| Separates elements                    | Separates content from border |
| Background doesn't extend into margin | Background covers padding     |

```css
.card {
  margin: 20px;
  padding: 20px;
  border: 1px solid gray;
}
```

## **15. What is CSS inheritance?**

Some CSS properties inherit values from parent elements.

Common inherited properties:

- `color`
- `font-family`
- `font-size`
- `line-height`

Common non-inherited properties:

- `margin`
- `padding`
- `border`
- `width`
- `height`

```css
body {
  color: blue;
  font-family: Arial, sans-serif;
}
```

Child text normally inherits these text properties.

## **16. What are pseudo-classes and pseudo-elements?**

**Pseudo-classes** select elements based on state or position.

```css
button:hover {
  color: red;
}

input:focus {
  outline: 2px solid blue;
}

li:first-child {
  font-weight: bold;
}
```

**Pseudo-elements** style a specific part or generated content.

```css
p::first-letter {
  font-size: 30px;
}

p::before {
  content: "→ ";
}
```

## **17. What is the difference between **`transition`** and **`animation`**?**

**Transition:**

```css
button {
  background: blue;
  transition: background 0.3s ease;
}

button:hover {
  background: green;
}
```

**Animation:**

```css
@keyframes slide {
  from {
    transform: translateX(0);
  }

  to {
    transform: translateX(100px);
  }
}

.box {
  animation: slide 1s ease infinite alternate;
}
```

Transitions typically respond to a change in property values. Animations can define multiple keyframes and run independently.

## **18. What is responsive design?**

Responsive design allows a website to adapt to different viewport sizes.

```css
.container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
}

@media (max-width: 768px) {
  .container {
    grid-template-columns: 1fr;
  }
}
```

Common techniques:

- Media queries.
- Flexible grids.
- Relative units.
- Responsive images.
- Flexbox and Grid.
- Mobile-first design.

## **19. What are media queries?**

Media queries apply CSS conditionally based on viewport or device characteristics.

```css
.card {
  padding: 24px;
}

@media (max-width: 600px) {
  .card {
    padding: 12px;
  }
}
```

For accessibility:

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

## **20. Difference between **`overflow: hidden`**, **`auto`**, and **`scroll`

```css
.hidden {
  overflow: hidden;
}

.auto {
  overflow: auto;
}

.scroll {
  overflow: scroll;
}
```

| Value    | Behavior                                          |
| -------- | ------------------------------------------------- |
| `hidden` | Clips overflowing content                         |
| `auto`   | Adds scrollbars when needed                       |
| `scroll` | Provides scrolling mechanism even when not needed |

## **21. Difference between **`outline`** and **`border`

| Border                        | Outline                           |
| ----------------------------- | --------------------------------- |
| Part of box model             | Doesn't take layout space         |
| Can affect element dimensions | Doesn't affect element dimensions |
| Can be applied on all sides   | Drawn outside the border edge     |

```css
input:focus {
  outline: 2px solid blue;
}
```

Don't remove keyboard focus indicators without providing an accessible replacement.

## **22. What is **`float`**?**

`float` moves an element toward the left or right and allows inline content to flow around it.

```css
.image {
  float: left;
  margin-right: 16px;
}
```

Float was historically used for page layouts but Flexbox and Grid are generally better for modern layout systems.

## **23. What is **`object-fit`**?**

`object-fit` determines how replaced content such as images or videos fits within its container.

```css
img {
  width: 200px;
  height: 150px;
  object-fit: cover;
}
```

Common values:

- `fill`
- `contain`
- `cover`
- `none`
- `scale-down`

## **24. What is CSS **`calc()`**?**

`calc()` performs calculations in CSS.

```css
.container {
  width: calc(100% - 40px);
  height: calc(100vh - 80px);
}
```

It is useful when combining different CSS units.

## **25. What are CSS variables?**

CSS custom properties allow reusable values.

```css
:root {
  --primary-color: #2563eb;
  --spacing: 16px;
}

.button {
  background: var(--primary-color);
  padding: var(--spacing);
}
```

They can be changed dynamically:

```javascript
document.documentElement.style.setProperty("--primary-color", "green");
```

