# What is Server-Side Rendering (SSR) with Node.js, and why would you use it?

### 93. What is Server-Side Rendering (SSR) with Node.js, and why would you use it?

SSR renders dynamic front-end components (React, Vue) into static HTML strings on the Node.js server before sending them to the client. This improves initial load performance and search engine indexability (SEO).

```javascript
// React SSR using ReactDOMServer
const ReactDOMServer = require('react-dom/server');
const React = require('react');

const App = () => React.createElement('h1', null, 'Hello from SSR');
const html = ReactDOMServer.renderToString(React.createElement(App));

```

---

