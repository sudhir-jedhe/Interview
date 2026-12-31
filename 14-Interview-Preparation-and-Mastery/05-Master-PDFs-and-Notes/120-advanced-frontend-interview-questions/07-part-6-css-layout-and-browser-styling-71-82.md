# **Part 6: CSS, layout and browser styling (71–82)**

## **71. Why is CSS considered render-blocking?**

A stylesheet can block the browser from rendering because the browser needs CSS information to calculate correct styles.

Example:

```html
<link rel="stylesheet" href="/app.css" />
```

The browser may delay rendering while waiting for relevant stylesheets.

CSS can also block script execution in situations where scripts need to access computed styles and earlier stylesheets haven't finished loading.

**Optimization:**

- Remove unused CSS.
- Split critical and non-critical styles appropriately.
- Minimize stylesheet size.
- Avoid loading unnecessary CSS frameworks.
- Inline genuinely critical CSS when justified.
- Avoid overly complex CSS dependency chains.

## **72. Explain stacking context with a real debugging issue.**

A stacking context defines an independent group of elements for z-index ordering.

Example:

```css
.parent {
  position: relative;
  z-index: 1;
}

.modal {
  position: fixed;
  z-index: 9999;
}

.header {
  position: relative;
  z-index: 2;
}
```

If `.modal` is inside `.parent`, it can remain behind `.header` despite having a much larger `z-index`.

Why?

The parent stacking context is below the header's stacking context.

Other properties that can create stacking contexts include:

- `transform`.
- `opacity` less than 1.
- Certain positioned elements with z-index.
- `isolation: isolate`.
- Some filters and containment configurations.

**Fix:** Move the modal to a suitable top-level location, commonly using a React portal.

## **73. Why does **`position: fixed`** behave differently inside transformed parents?**

Normally, a fixed element is positioned relative to the viewport.

But a transformed ancestor can establish a containing block for fixed-position descendants.

Example:

```css
.parent {
  transform: translateX(0);
}

.child {
  position: fixed;
  top: 0;
}
```

The child may behave as though it is fixed relative to the transformed ancestor rather than the viewport.

This often causes modal and tooltip bugs.

**Fix:**

- Avoid unnecessary transforms on application-level wrappers.
- Render global overlays through portals.
- Inspect containing blocks in DevTools.

## **74. Explain formatting contexts in CSS.**

A formatting context determines how elements participate in layout.

Examples:

- Block formatting context.
- Inline formatting context.
- Flex formatting context.
- Grid formatting context.

A Block Formatting Context (BFC) can isolate certain layout behaviors, including float interaction and margin collapsing.

Example:

```css
.container {
  display: flow-root;
}
```

`display: flow-root` establishes a new block formatting context.

Flexbox:

```css
.container {
  display: flex;
}
```

Grid:

```css
.container {
  display: grid;
}
```

**Interview takeaway:** Formatting contexts define layout rules; they aren't simply visual styling options.

## **75. What causes massive repaint areas?**

A repaint happens when pixels need to be redrawn.

Potential causes:

- Large background changes.
- Large shadows.
- Filters.
- Complex gradients.
- Frequent style updates.
- Animations affecting many elements.
- Changes to large visual regions.

Example:

```javascript
document.body.style.backgroundColor = "red";
```

This may invalidate a large visual region.

**Debugging:**

- Enable Paint Flashing.
- Inspect Performance recordings.
- Identify repeated paint events.
- Find the elements causing invalidation.

**Optimization:** Reduce the affected region, simplify effects and avoid updating large portions of the UI unnecessarily.

## **76. Difference between flexbox sizing algorithm and grid sizing algorithm.**

Flexbox is primarily one-dimensional: it lays out items along a main axis and distributes available space.

Grid is two-dimensional: it manages rows and columns.

**Flexbox:**

```css
.container {
  display: flex;
  gap: 16px;
}

.item {
  flex: 1;
}
```

Flex sizing considers:

- Flex basis.
- Grow factors.
- Shrink factors.
- Available free space.
- Minimum and maximum constraints.

**Grid:**

```css
.container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}
```

Grid sizing considers:

- Track sizing.
- Intrinsic sizing.
- Available space.
- Fractional units.
- Min/max constraints.
- Content contributions.

**Interview takeaway:** Use Flexbox for primarily one-dimensional alignment and Grid for two-dimensional layouts. They can also be combined.

## **77. Why do percentage heights fail sometimes?**

A percentage height generally resolves relative to the containing block's height.

If the containing block has no definite height, the percentage may compute differently than expected.

Example:

```css
.parent {
  height: auto;
}

.child {
  height: 100%;
}
```

The parent has no definite height, so the child may not fill the expected space.

**Fix:**

```css
html,
body,
#root {
  height: 100%;
}
```

Or use viewport-relative sizing:

```css
.container {
  min-height: 100vh;
}
```

Modern layouts can also use `min-height`, flexbox and grid to avoid rigid height chains.

## **78. Explain subpixel rendering issues.**

CSS layout supports fractional pixel values.

Example:

```css
.container {
  width: 1000px;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
}
```

Each column may receive a fractional width.

The browser must rasterize these values onto a physical pixel grid.

Potential results:

- Slightly uneven borders.
- Text or edges appearing blurry.
- One-pixel visual differences.
- Different results at different device pixel ratios.

**Optimization:**

- Avoid unnecessary fractional transforms for static UI.
- Use consistent dimensions.
- Check device pixel ratio.
- Inspect the issue at actual display scale.

Fractional coordinates are normal and not automatically a bug.

## **79. Why can CSS specificity become a scalability problem?**

As applications grow, CSS overrides can become difficult to reason about.

Example:

```css
.page .content .card h2 {
  color: red;
}

.dashboard .page .content .card h2 {
  color: blue;
}
```

Developers add increasingly specific selectors to override previous rules.

This creates:

- Hard-to-predict styling.
- Fragile components.
- Difficult refactoring.
- More CSS maintenance.

**Better approach:**

- Component-scoped styles.
- Design tokens.
- Clear naming conventions.
- Avoid unnecessary selector nesting.
- Prefer explicit component variants.
- Use CSS layers where appropriate.

## **80. Explain how browsers match CSS selectors internally.**

The browser determines which CSS rules apply to DOM elements.

For example:

```css
.card .title {
  color: blue;
}
```

The browser needs to determine which elements satisfy the selector relationship.

Selector matching can involve:

- Element names.
- Classes.
- IDs.
- Attributes.
- Pseudo-classes.
- Ancestor and sibling relationships.

Browsers use optimizations and indexes to make selector matching efficient. It isn't accurate to assume they always process every selector from left to right in a naive manner.

**Optimization:** Keep selectors understandable and avoid unnecessarily broad, complex dependencies. But don't claim that one selector syntax is always faster without measuring.

## **81. Why are descendant selectors expensive?**

Example:

```css
.container .section .card .title {
  color: red;
}
```

A descendant selector expresses relationships across multiple levels.

When DOM changes occur, style invalidation and selector matching may require checking related elements.

However, modern browsers optimize selector matching, and descendant selectors are not automatically a serious performance problem.

**Better design:**

```css
.card-title {
  color: red;
}
```

Direct component classes are easier to maintain and can reduce complex style dependencies.

## **82. Explain paint containment and layout containment.**

CSS containment tells the browser that a component has limited effects outside its boundaries.

Example:

```css
.widget {
  contain: layout paint;
}
```

Possible benefits:

- Reduce layout invalidation scope.
- Limit paint effects.
- Improve rendering isolation.

Other containment values include:

- `size`.
- `inline-size`.
- `style`.
- `content`.
- `strict`.

**Caution:** Containment can affect layout behavior, sizing and overflow. For example, paint containment can clip painting outside the element's containment boundary.

Use it when the component's layout and visual behavior are understood.

