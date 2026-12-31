Your starter snippet highlights a common misunderstanding with JavaScript **Tagged Template Literals**.

In your snippet, the template literal `templateString` was defined using regular backticks directly (e.g. ``<h1>Hello ${name}...``). When backticks are evaluated **without** a tag function attached directly to the front, JavaScript immediately evaluates `${name}` and `${age}` using variables in the local scope, rather than passing template strings and keys into your `template` function.

To build a real templating engine, template strings must either be parsed as raw strings (e.g., using syntax like `{{name}}` and `{{#if condition}}`) or invoked directly as a tagged template tag (e.g., `template```Hello ${'name'}````).

---

