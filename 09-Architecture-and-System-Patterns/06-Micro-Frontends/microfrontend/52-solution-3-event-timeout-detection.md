# Solution 3: Event Timeout Detection

Detect missing responses.

`javascript

function waitForEvent(

 eventName,

 timeout = 3000

) {<br class="scriptor-paragraph"> return new Promise(

&nbsp; (resolve, reject) =&gt; {<br class="scriptor-paragraph">&nbsp;&nbsp; const timer =

&nbsp;&nbsp;&nbsp;&nbsp; setTimeout(

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; () =&gt;

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; reject(

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; "Timeout"

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ),

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; timeout

&nbsp;&nbsp;&nbsp;&nbsp; );<br class="scriptor-paragraph">&nbsp;&nbsp; window.addEventListener(

&nbsp;&nbsp;&nbsp;&nbsp; eventName,

&nbsp;&nbsp;&nbsp;&nbsp; (event) =&gt; {<br class="scriptor-paragraph">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; clearTimeout(

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; timer

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; );<br class="scriptor-paragraph">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; resolve(

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; event.detail

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; );<br class="scriptor-paragraph">&nbsp;&nbsp;&nbsp;&nbsp; },

&nbsp;&nbsp;&nbsp;&nbsp; { once: true }

&nbsp;&nbsp; );

&nbsp; }

 );

}

`

Useful when:

`text

Checkout must respond

Inventory must respond

Payment must respond

`

---

