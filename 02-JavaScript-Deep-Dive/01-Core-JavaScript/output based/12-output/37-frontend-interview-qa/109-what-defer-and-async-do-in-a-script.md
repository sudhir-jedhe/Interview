# What defer and async do in a script tag

### 20. What `defer` and `async` do in a script tag

* **Default (`<script src="script.js">`):**
* HTML parsing **stops immediately**.
* The script is fetched over the network and executed synchronously.
* Blocks DOM construction until complete.

* **`<script async src="script.js">`:**
* Fetches the file in the background asynchronously without pausing HTML parsing.
* **Executes immediately upon download**, pausing HTML parsing wherever it happens to be.
* Order is non-deterministic (scripts execute as soon as their download finishes).

* **`<script defer src="script.js">`:**
* Fetches in the background asynchronously during HTML parsing.
* **Defers execution until HTML parsing is completely finished**, right before `DOMContentLoaded`.
* **Guarantees execution order** matching the sequence in which scripts appear in the document.

1. 10 rapid fire questions

#### [JS: Answers for DOM related Questions](http://www.thatjsdude.com/interview/dom.html)

## [html: Basic Questions for Begginers](http://www.thatjsdude.com/interview/html.html)

15 basic questions and asnwers
______

