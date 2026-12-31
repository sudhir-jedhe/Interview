# **React Performance Optimization – Styling and CSS-in-JS**

**Interview question: Your React project is experiencing performance issues related to styling. How would you identify and address these issues, specifically considering the use of CSS-in-JS libraries?**

## **1. How would you identify styling-related performance issues?**

<details><summary>Show Answer</summary>


First, I would profile the application to identify whether styling is actually contributing to the performance problem rather than immediately changing the styling library.

I would investigate the following areas:

| Tool                    | What I investigate                                          |
| ----------------------- | ----------------------------------------------------------- |
| React DevTools Profiler | Component re-renders and render duration                    |
| Chrome Performance      | JavaScript execution, style recalculation, layout and paint |
| Chrome Lighthouse       | Overall page performance                                    |
| Chrome Coverage         | Unused CSS and JavaScript                                   |
| Bundle Analyzer         | CSS-in-JS library bundle size                               |
| Network tab             | CSS and JavaScript loading time                             |


</details>

### **Common performance problems**

1. Styled components are created inside React component rendering.
2. Dynamic styles generate excessive CSS rules.
3. Large components frequently re-render.
4. Too many DOM elements have complex styling.
5. Large CSS files contain unused styles.
6. Expensive CSS selectors cause style recalculation.
7. CSS-in-JS runtime processing increases JavaScript execution time.

## **2. How can Styled Components cause performance issues?**

Styled Components is a CSS-in-JS library that allows us to write CSS inside JavaScript.

However, excessive dynamic styling or incorrect component definitions can introduce performance overhead.

### **Problem 1: Defining styled components inside render**

Avoid this pattern

```javascript
function UserProfile() {
  const [active, setActive] = useState(false);

  const ProfileCard = styled.div`
    background: ${active ? "green" : "gray"};
    padding: 20px;
  `;

  return (
    <ProfileCard>
      User Profile
    </ProfileCard>
  );
}
```

**Why is this a problem?**

- A new styled component is created on every render.
- Its generated component identity changes.
- React can treat it as a different component type.
- This can cause unnecessary remounting and loss of descendant state or DOM state.

### **Solution: Define styled components outside the React component**

Recommended approach

```javascript
import styled from "styled-components";

const ProfileCard = styled.div`
  background: ${({ $active }) =>
    $active ? "green" : "gray"};

  padding: 20px;
`;

function UserProfile() {
  const [active, setActive] = useState(false);

  return (
    <ProfileCard $active={active}>
      User Profile
    </ProfileCard>
  );
}
```

**Benefit:** The styled component is created once, outside the render cycle. Its dynamic styling can still respond to props.

## **3. How do you optimize dynamic styles in CSS-in-JS?**

**Problem:**

Consider a dashboard containing hundreds of transaction records, each having a different styling condition.

```javascript
const Transaction = styled.div`
  color: ${({ status }) =>
    status === "success"
      ? "green"
      : status === "failed"
      ? "red"
      : "orange"};
`;
```

When dynamic styling is used excessively, it can increase runtime style-processing overhead. Depending on the library and version, frequently changing values may also generate additional CSS rules.

