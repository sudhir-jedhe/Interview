# What is an optional tag in HTML?

### 9. What is an optional tag in HTML?

In the HTML5 specification, certain start and end tags can be **omitted**; the browser parser inserts them into the DOM tree automatically based on context:

* **Optional End Tags:**
* `</li>` is optional if immediately followed by another `<li>` or the parent `</ul>` closes.
* `</p>` is optional if immediately followed by `<h1>-<h6>`, `<p>`, `<ul>`, `<div>`, etc.
* `</td>`, `</th>`, `</tr>`, `<dt>`, `<dd>`, `<option>`.

* **Optional Start/End Tags:**
* `<html>`, `<head>`, and `<body>` tags can technically be omitted entirely in raw HTML text; the parser creates them automatically.

* *Best Practice:* Modern style guides recommend explicitly writing all tags to prevent ambiguity and tooling errors.

---

