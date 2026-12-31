# 2\. Remove HTML Tags

Input:

<script>alert("XSS")</script>

Hello

![](../../../Assets/images/extracted/12-2-remove-html-tags-d3e265a2-01.png)

function stripHtml(input) {

  return input.replace(/<[^>]\*>/g, "");

}

`

Output:

alert("XSS")

Hello

⚠️ For production applications, use a dedicated HTML sanitiser rather than relying solely on regex. [[persistent...epoint.com]](https://persistentsystems.sharepoint.com/sites/POC94/Shared%20Documents/Source/node_modules/sanitize-html/README.md?web=1), [[bing.com]](https://bing.com/search?q=regex+input+sanitization)

---

