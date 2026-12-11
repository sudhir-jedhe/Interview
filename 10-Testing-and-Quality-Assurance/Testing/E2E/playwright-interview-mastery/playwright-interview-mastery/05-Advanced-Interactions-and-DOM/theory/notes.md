### Theory: Piercing Shadow DOM and Iframes

Playwright automatically pierces open Shadow DOMs, allowing you to use standard locators. However, for security reasons, Iframes require you to explicitly switch context using a `frameLocator`.
