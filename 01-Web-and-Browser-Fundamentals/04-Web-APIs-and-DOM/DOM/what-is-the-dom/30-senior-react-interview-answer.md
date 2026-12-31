# Senior React Interview Answer

> When building custom video controls in React, accessibility must be implemented manually because native video accessibility is lost when browser controls are replaced. Essential features include keyboard-operable controls, ARIA labels, focus management with `useRef`, accessible sliders for seek and volume, caption tracks, live region announcements, and proper focus visibility. For a YouTube-style player, playlist items should use `role="option"` within a `role="listbox"` container, while video controls should remain fully operable via keyboard and screen readers to meet WCAG requirements.

