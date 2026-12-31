# Generate Unique CSS Selector for Target Element

### 170. Generate Unique CSS Selector for Target Element

Constructs a minimal, unique CSS selector path to target a specific DOM element from the root.

```javascript
function generateSelector(root, target) {
  if (target === root) return target.tagName.toLowerCase();

  const path = [];
  let curr = target;

  while (curr && curr !== root) {
    const parent = curr.parentElement;
    const tag = curr.tagName.toLowerCase();

    if (curr.id) {
      path.unshift(`#${curr.id}`);
      break;
    }

    if (parent) {
      const sameTagSiblings = Array.from(parent.children).filter(
        (child) => child.tagName.toLowerCase() === tag
      );

      if (sameTagSiblings.length > 1) {
        const index = sameTagSiblings.indexOf(curr) + 1;
        path.unshift(`${tag}:nth-of-type(${index})`);
      } else {
        path.unshift(tag);
      }
    } else {
      path.unshift(tag);
    }

    curr = parent;
  }

  return path.join(' > ');
}

```

