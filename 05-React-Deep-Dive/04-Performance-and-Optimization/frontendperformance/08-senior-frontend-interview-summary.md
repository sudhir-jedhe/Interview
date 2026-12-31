# Senior Frontend Interview Summary

> The Event Loop coordinates synchronous execution, microtasks, and macrotasks, with microtasks always executing before macrotasks. The Critical Rendering Path describes how browsers convert HTML/CSS into pixels on the screen. Bundle optimisation improves performance through code splitting and lazy loading. Rendering performance depends on avoiding expensive reflows and unnecessary repaints. At the network layer, HTTP/2 significantly improves loading performance through multiplexing, header compression, and stream prioritisation compared with HTTP/1.1. [\[dev.to\]](https://dev.to/satishjaiswal/javascript-event-loop-explained-macrotasks-microtasks-and-asyncawait-made-simple-22cd), [\[developer....ozilla.org\]](https://developer.mozilla.org/en-US/docs/Web/API/HTML_DOM_API/Microtask_guide), [\[tutorialre...erence.com\]](https://tutorialreference.com/javascript/browser-and-events/miscellaneous-browser/javascript-event-loop-microtasks-macrotasks)

### Interview Tip

A common senior-level question is:

```js
console.log("start");

setTimeout(() => console.log("timeout"));

Promise.resolve().then(() => console.log("promise"));

console.log("end");
```

Output:

```text
start
end
promise
timeout
```

Explain it confidently using:

```text
Call Stack
Microtask Queue
Macrotask Queue
Event Loop
```

That's one of the most frequently asked frontend interview topics. [\[dev.to\]](https://dev.to/satishjaiswal/javascript-event-loop-explained-macrotasks-microtasks-and-asyncawait-made-simple-22cd), [\[dev.to\]](https://dev.to/antonov_mike/event-loop-call-stack-web-api-task-queue-microtask-queue-1eb2)
