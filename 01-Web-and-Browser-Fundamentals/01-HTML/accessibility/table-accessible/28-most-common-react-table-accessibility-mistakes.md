# Most Common React Table Accessibility Mistakes

❌ Using `<div>` instead of `<table>`

❌ Missing `<caption>`

❌ Missing `scope="col"`

❌ Clickable `<td>`

❌ Missing keyboard support

❌ Missing `aria-sort`

❌ Focus lost after sorting/pagination

❌ Empty tables without messaging

❌ Loading states not announced

❌ Testing only with a mouse

***

## Senior React Interview Answer

> An accessible React table should use native table semantics, provide captions and header scopes, support complete keyboard navigation, and expose sorting state through `aria-sort`. Focus must be managed after sorting, pagination, and filtering so keyboard users maintain context. Accessibility should be validated using keyboard-only navigation, screen readers such as NVDA or VoiceOver, and automated tools like axe and Lighthouse to ensure WCAG compliance.

The content you pasted is about **grouping related form controls for accessibility (WCAG/WAI-ARIA)**. This is a very important React/UI accessibility interview topic.

