Does not have a tag with width or initial-scale

bookmark_border
Without a viewport meta tag, mobile devices render pages at typical desktop screen widths and then scale the pages down, making them difficult to read.

Setting the viewport meta tag lets you control the width and scaling of the viewport so that it's sized correctly on all devices.

How the Lighthouse viewport meta tag audit fails
Lighthouse flags pages without a viewport meta tag:

Lighthouse audit shows page is missing a viewport
A page fails the audit unless all of these conditions are met: - The document's <head> contains a <meta name="viewport"> tag. - The viewport meta tag contains a content attribute. - The content attribute's value includes the text width=.

How to add a viewport meta tag
Add a viewport <meta> tag with the appropriate key-value pairs to the <head> of your page:

<!DOCTYPE html>
<html lang="en">
  <head>
    …
    <meta name="viewport" content="width=device-width, initial-scale=1">
    …
  </head>
  …
Here's what each key-value pair does: - width=device-width sets the width of the viewport to the width of the device. - initial-scale=1 sets the initial zoom level when the user visits the page.

Initial-scale of less than 1
Where the initial-scale is set to less than 1, this can cause browsers to enable a double tap to zoom feature, typically used for desktop sites that are not mobile optimized. This adds a 300 millisecond delay to any tap interactions while the browser waits to check if a second "double" tap happens. The audit therefore also fails when the initial-scale is set to less than 1.

# **Responsive Navigation Bar Using CSS – Senior React Developer Interview Preparation**

Your notes cover an important part of responsive web development: the **viewport meta tag**. For a senior React developer interview, you should understand both viewport configuration and how to build a responsive navigation bar using CSS, Flexbox, media queries, and React state.

## **1. What is responsive navigation?**

A responsive navigation bar automatically adjusts its layout based on the available screen width.

For example:

**Desktop navigation**

**MyBank**

Home

Accounts

Payments

Profile

**Mobile navigation**

**MyBank**

Home

Accounts

Payments

Profile

Illustrative desktop and mobile navigation layouts.

Common techniques:

- CSS Flexbox and Grid.
- CSS media queries.
- Viewport meta tag.
- Responsive units such as `%`, `rem`, `vw`, and `clamp()`.
- React state for mobile menu visibility.
- Accessible keyboard and screen-reader interactions.

## **2. Understanding the viewport meta tag**

The viewport meta tag tells the browser how to size and scale the page on mobile devices.

**HTML implementation:**

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Responsive Navigation</title>
  </head>
  <body>
    <div id="root"></div>
  </body>
</html>
```

### **Understanding its properties**

| Property             | Meaning                                                        |
| -------------------- | -------------------------------------------------------------- |
| `width=device-width` | Matches the viewport width to the device's CSS viewport width. |
| `initial-scale=1`    | Sets the initial zoom level to 100%.                           |

**What happens without the viewport tag?**

Mobile browsers may use a wider, desktop-like layout viewport and scale the page down. This can make text and navigation difficult to read.

**Important interview point:** Avoid disabling user zoom using `maximum-scale=1` or `user-scalable=no`. Users should be able to zoom for accessibility.

## **3. HTML and CSS responsive navigation**

### **HTML**

```html
<meta name="viewport" content="width=device-width, initial-scale=1" />

<nav class="navbar">
  <div class="logo">MyBank</div>

  <ul class="nav-links">
    <li><a href="/">Home</a></li>
    <li><a href="/accounts">Accounts</a></li>
    <li><a href="/payments">Payments</a></li>
    <li><a href="/profile">Profile</a></li>
  </ul>

  <button class="menu-toggle" aria-label="Open navigation">☰</button>
</nav>
```

### **CSS**

```css
* {
  box-sizing: border-box;
}

.navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 2rem;
  background: #172554;
  color: white;
}

.logo {
  font-size: 1.5rem;
  font-weight: bold;
}

.nav-links {
  display: flex;
  gap: 2rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.nav-links a {
  color: white;
  text-decoration: none;
}

.menu-toggle {
  display: none;
  background: none;
  border: none;
  color: white;
  font-size: 1.5rem;
  cursor: pointer;
}

@media (max-width: 768px) {
  .navbar {
    padding: 1rem;
  }

  .nav-links {
    display: none;
  }

  .menu-toggle {
    display: block;
  }
}
```

This example hides the navigation links on mobile. To make the menu functional, we need React state or an equivalent interaction mechanism.

## **4. Responsive navigation using React**

This is a more realistic implementation for a React application.

**ResponsiveNavbar.jsx**

```js
import { useState } from "react";
import "./ResponsiveNavbar.css";

function ResponsiveNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar" aria-label="Main navigation">
      <div className="logo">MyBank</div>

      <button
        className="menu-toggle"
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen((previous) => !previous)}
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      <ul
        id="primary-navigation"
        className={`nav-links ${menuOpen ? "active" : ""}`}
      >
        <li>
          <a href="/" onClick={closeMenu}>
            Home
          </a>
        </li>
        <li>
          <a href="/accounts" onClick={closeMenu}>
            Accounts
          </a>
        </li>
        <li>
          <a href="/payments" onClick={closeMenu}>
            Payments
          </a>
        </li>
        <li>
          <a href="/profile" onClick={closeMenu}>
            Profile
          </a>
        </li>
      </ul>
    </nav>
  );
}

export default ResponsiveNavbar;
```

**ResponsiveNavbar.css**

```css
.navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 2rem;
  background: #172554;
  color: white;
}

.nav-links {
  display: flex;
  gap: 2rem;
  list-style: none;
}

.nav-links a {
  color: white;
  text-decoration: none;
}

.menu-toggle {
  display: none;
}

@media (max-width: 768px) {
  .navbar {
    position: relative;
    padding: 1rem;
  }

  .menu-toggle {
    display: block;
    background: transparent;
    color: white;
    border: 0;
    font-size: 1.5rem;
    cursor: pointer;
  }

  .nav-links {
    display: none;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    flex-direction: column;
    gap: 1rem;
    padding: 1.5rem;
    margin: 0;
    background: #172554;
    z-index: 10;
  }

  .nav-links.active {
    display: flex;
  }
}
```

**Senior-level improvements:**

- Use React Router `Link` instead of regular anchors for internal SPA navigation.
- Close the menu after navigation.
- Support Escape key and appropriate focus behavior.
- Test keyboard navigation and screen readers.
- Consider closing the menu when clicking outside.
- Avoid unnecessary resize event listeners when CSS media queries are sufficient.

## **5. Senior React interview questions and answers**

### **Q1. What is responsive web design?**

Responsive web design is an approach where the UI adapts to different screen sizes and devices. I use flexible layouts, media queries, responsive units, and mobile-first CSS to ensure consistent usability.

### **Q2. Why is the viewport meta tag important?**

It ensures that the browser uses the device's viewport width instead of a wider desktop-like layout viewport. Without it, mobile layouts may appear zoomed out.

### **Q3. What is mobile-first design?**

Mobile-first means writing the initial CSS for smaller screens and progressively enhancing the layout for larger screens using `min-width` media queries.

```css
/* Mobile first */
.nav-links {
  display: none;
}

/* Tablet and desktop */
@media (min-width: 768px) {
  .nav-links {
    display: flex;
  }
}
```

### **Q4. What is the difference between max-width and min-width?**

- `max-width`: Applies styles when the viewport is at or below a specified width.
- `min-width`: Applies styles when the viewport is at or above a specified width.

### **Q5. How do you decide breakpoints?**

I select breakpoints based on where the content or navigation starts breaking, rather than relying only on specific device models. I test the UI at multiple viewport widths.

### **Q6. How do you manage mobile menu state in React?**

I use `useState` to manage whether the menu is open or closed. The state controls the menu's visibility and the button's accessible attributes.

### **Q7. Would you use JavaScript or CSS for responsive behavior?**

I prefer CSS media queries for layout changes because they are efficient and declarative. I use React state for interactions such as opening and closing a mobile menu.

### **Q8. How do you prevent navigation links from overflowing?**

I use Flexbox, responsive gaps, wrapping where appropriate, and a mobile menu for smaller screens. I also check long labels and localization requirements.

### **Q9. How would you improve the accessibility of a responsive navbar?**

I use semantic `<nav>`, `<ul>`, `<li>`, and `<a>` elements, accessible button labels, `aria-expanded`, keyboard navigation, visible focus indicators, and sufficient color contrast.

### **Q10. Why should we avoid fixed widths in responsive layouts?**

Fixed widths can cause horizontal scrolling and content overflow on smaller screens. I prefer flexible widths, max-width constraints, Grid, Flexbox, and responsive units.

### **Q11. How would you implement a sticky navigation bar?**

```css
.navbar {
  position: sticky;
  top: 0;
  z-index: 100;
}
```

I would also check ancestor overflow properties and the available scrolling container because they can affect sticky positioning.

### **Q12. How do you optimize a responsive navigation component?**

I keep the component lightweight, use CSS for layout, avoid unnecessary state, lazy-load large route content where appropriate, and ensure the menu is keyboard accessible.

### **Q13. What is the difference between responsive and adaptive design?**

Responsive design uses flexible layouts that continuously adapt to available space. Adaptive design generally uses predefined layouts for selected viewport sizes.

### **Q14. How do you test responsive navigation?**

I use browser DevTools device emulation, real mobile devices, keyboard testing, React Testing Library, and Playwright for end-to-end scenarios.

### **Q15. What is the Lighthouse viewport audit?**

It checks whether the document has a viewport meta tag with a content attribute that includes `width=`. It also flags problematic configurations such as an initial scale below 1.

## **6. Real-world senior developer scenarios**

| Scenario                                       | Expected senior-level approach                                                       |
| ---------------------------------------------- | ------------------------------------------------------------------------------------ |
| Navigation overlaps page content on mobile     | Inspect positioning, stacking context, and responsive dimensions.                    |
| Menu opens but does not close after navigation | Connect navigation events to menu state and close it appropriately.                  |
| Desktop navbar works but mobile navbar breaks  | Review breakpoints, Flexbox behavior, overflow, and long labels.                     |
| Lighthouse reports a missing viewport          | Add the correct viewport meta tag in the document head.                              |
| Navigation is inaccessible through keyboard    | Add semantic controls, keyboard support, focus management, and visible focus styles. |
| Navbar flickers during resizing                | Prefer CSS media queries over unnecessary JavaScript resize handling.                |
| Dropdown appears behind other content          | Inspect stacking contexts and `z-index` behavior.                                    |

## **7. Practical coding challenges**

Try implementing these without looking at the solutions:

1. Create a responsive navbar using Flexbox.
2. Convert the desktop navigation into a hamburger menu below 768px.
3. Implement the hamburger menu using `useState`.
4. Close the menu after clicking a React Router link.
5. Add a sticky navbar that remains visible while scrolling.
6. Implement a dropdown menu with keyboard accessibility.
7. Make the navbar support long navigation labels without horizontal overflow.
8. Add a responsive breakpoint strategy using mobile-first CSS.

## **8. Additional senior-level considerations**

For a banking or financial dashboard, I would pay attention to:

- Consistent navigation across desktop, tablet, and mobile.
- Clear active route indicators.
- Accessible dropdowns and account menus.
- Avoiding accidental navigation during menu interaction.
- Responsive behavior for long account names and localized labels.
- Sticky navigation that does not hide page content or keyboard focus.
- Testing at 200% browser zoom and with keyboard-only interaction.

## **9. Quick revision**

| Concept            | Key takeaway                                              |
| ------------------ | --------------------------------------------------------- |
| Viewport meta tag  | Enables correct mobile viewport sizing                    |
| Flexbox            | Aligns navigation items                                   |
| Media queries      | Adjust layout at breakpoints                              |
| React `useState`   | Controls mobile menu visibility                           |
| `position: sticky` | Keeps navigation visible within its scrolling constraints |
| `z-index`          | Controls stacking order within stacking contexts          |
| Accessibility      | Ensures keyboard and screen-reader usability              |

**Interview closing statement:**

"When building responsive navigation in React, I separate layout responsibilities from interaction logic. I use CSS media queries and Flexbox for responsive behavior, React state for mobile menu interactions, and semantic HTML with accessibility attributes. I also validate the implementation across different viewport sizes using Lighthouse, browser DevTools, and automated tests. This approach keeps the navigation reusable, accessible, and maintainable."
