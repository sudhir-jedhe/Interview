# Alert 1: Remote Module Failure

Trigger:

`text

remoteEntry.js

Load Failure

`

Example:

`javascript

catch(error) {<br class="scriptor-paragraph">&nbsp; alertService.trigger({

&nbsp;&nbsp;&nbsp;&nbsp; type:

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; "REMOTE_LOAD_FAIL",

&nbsp;&nbsp;&nbsp;&nbsp; mfe:

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; "checkout"

&nbsp; });<br class="scriptor-paragraph">}

`

Threshold:

`text

&gt; 5 failures

in 5 min

`

---

