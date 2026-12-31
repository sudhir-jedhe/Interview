# Senior Interview Answer

> List virtualization renders only the items visible in the viewport rather than the entire dataset. The implementation uses a scroll container, a spacer element that simulates the full scroll height, and absolute-positioned rows for visible items. On scroll, the start index is calculated using `scrollTop / itemHeight`, and only the visible range plus a small overscan buffer is rendered. This reduces DOM nodes from potentially hundreds of thousands to only a few dozen, dramatically improving rendering performance and memory usage.

