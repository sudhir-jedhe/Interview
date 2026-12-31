# Virtual DOM V - JSX II (Transforming JSX Object Trees)

### 150. Virtual DOM V - JSX II (Transforming JSX Object Trees)

Handles standard HTML tags, components, boolean attributes, style objects, and class list transformations.

```javascript
function transformJSX(jsxObj) {
  if (jsxObj === null || typeof jsxObj !== 'object') {
    return jsxObj;
  }

  const { type, props = {} } = jsxObj;
  const { children, ...restProps } = props;

  const transformedProps = { ...restProps };

  // Transform styles if passed as an object
  if (typeof transformedProps.style === 'object' && transformedProps.style !== null) {
    transformedProps.style = Object.entries(transformedProps.style)
      .map(([k, v]) => `${k.replace(/([A-Z])/g, '-$1').toLowerCase()}: ${v}`)
      .join('; ');
  }

  // Normalize children recursively
  let normalizedChildren = [];
  if (children !== undefined) {
    const list = Array.isArray(children) ? children : [children];
    normalizedChildren = list
      .flat(Infinity)
      .filter(child => child !== null && child !== undefined && typeof child !== 'boolean')
      .map(child => (typeof child === 'object' ? transformJSX(child) : child));
  }

  if (typeof type === 'function') {
    return transformJSX(type({ ...transformedProps, children: normalizedChildren }));
  }

  return {
    type,
    props: {
      ...transformedProps,
      children: normalizedChildren
    }
  };
}

```

