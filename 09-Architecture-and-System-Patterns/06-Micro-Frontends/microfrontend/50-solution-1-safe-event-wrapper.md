# Solution 1: Safe Event Wrapper

`javascript

class EventBus {<br class="scriptor-paragraph">&nbsp; publish(

&nbsp;&nbsp;&nbsp; eventName,

&nbsp;&nbsp;&nbsp; payload

&nbsp; ) {<br class="scriptor-paragraph">&nbsp;&nbsp;&nbsp; try {<br class="scriptor-paragraph">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; window.dispatchEvent(

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; new CustomEvent(

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; eventName,

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; {

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; detail: payload

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; }

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; )

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; );<br class="scriptor-paragraph">&nbsp;&nbsp;&nbsp; } catch (error) {<br class="scriptor-paragraph">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; console.error(

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`Event Failed: ${eventName}`,

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; error

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; );<br class="scriptor-paragraph">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; reportError(

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; eventName,

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; error

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; );

&nbsp;&nbsp;&nbsp; }

&nbsp; }

}

`

---

