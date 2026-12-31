# Interview Summary

### Attribute

&lt;input value="Sudhir"&gt;![Visualization](../../../../../Assets/images/extracted/10-interview-summary-5caaf230-01.png)

Stored in HTML.

Access:

```javascript
element.getAttribute(
  "value"
);
```

***

### Property

```javascript
element.value
```

Represents the current DOM state.

Changes when:

- User interacts
- JavaScript updates it

***

## Senior Interview Answer

> Attributes are defined in the HTML markup and represent the initial configuration of an element. Properties are part of the DOM object and represent the current state of that element. Attributes are accessed using `getAttribute()`/`setAttribute()`, while properties are accessed directly on the DOM node. A common example is an input element where the `value` attribute stores the initial value, but the `value` property reflects the current user-entered value.
