# 8. Vanilla JavaScript Version

If you do not want a class, you can use `document` or `window`.

```js
function publish(eventName, payload) {
  window.dispatchEvent(
    new CustomEvent(eventName, {
      detail: payload,
    }),
  );
}

function subscribe(eventName, callback) {
  const handler = (event) => {
    callback(event.detail);
  };

  window.addEventListener(eventName, handler);

  return () => {
    window.removeEventListener(eventName, handler);
  };
}
```

Internal micro-frontend material mentions that custom events can be dispatched via an object available to all micro-frontends, such as the `window` object. 28 MM Micro-Frontends Communication 15 Nov.docx also notes that iframe-based micro-frontends introduce additional complexity because each iframe has its own `window` object. [1](https://persistentsystems.sharepoint.com/sites/EIS-SE-UserExperience/_layouts/15/Doc.aspx?sourcedoc=%7BD0615EB2-EDC6-455C-9C16-7BF5AB558081%7D&file=28%20MM%20Micro-Frontends%20Communication%2015%20Nov.docx&action=default&mobileredirect=true&DefaultItemOpen=1)

---

