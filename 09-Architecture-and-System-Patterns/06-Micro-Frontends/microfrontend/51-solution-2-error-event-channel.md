# Solution 2: Error Event Channel

Instead of hiding failures:

`text

cart:updated

`

also publish:

`text

mfe:error

`

`javascript

try {<br class="scriptor-paragraph">&nbsp; processEvent(data);<br class="scriptor-paragraph">} catch (error) {<br class="scriptor-paragraph">&nbsp; window.dispatchEvent(

&nbsp;&nbsp;&nbsp; new CustomEvent(

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; "mfe:error",

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; {

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; detail: {

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; mfe: "Checkout",

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; event:

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; "cart:updated",

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; error:

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; error.message

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; }

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; }

&nbsp;&nbsp;&nbsp; )

&nbsp; );

}

`

Global listener:

`javascript

window.addEventListener(

&nbsp; "mfe:error",

&nbsp; (event) =&gt; {<br class="scriptor-paragraph">&nbsp;&nbsp;&nbsp; Sentry.captureMessage(

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; JSON.stringify(

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; event.detail

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; )

&nbsp;&nbsp;&nbsp; );<br class="scriptor-paragraph">&nbsp; }

);

`

Sentry is commonly used for frontend error tracking and runtime monitoring. [2](https://persistentsystems.sharepoint.com/sites/EIS-SE-UserExperience/_layouts/15/Doc.aspx?sourcedoc=%7B21E7DD10-27FE-46E8-A412-5F30413CDDF6%7D&file=Persistent%20Proposal%20for%20Garuda%20Aerospace%20RFP_20260306.docx&action=default&mobileredirect=true&DefaultItemOpen=1)[3](https://geekflare.com/guides/frontend-error-monitoring-tools/)[4](https://sentry.io/welcome/)

---

