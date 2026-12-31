## **40. Why do browsers optimize scrolling separately?**

Scrolling needs to feel responsive even when JavaScript is busy.

Browsers can use compositor-based scrolling for eligible content, allowing some scrolling work to happen without waiting for main-thread JavaScript.

However, certain event handlers, layout dependencies, and scrolling effects can force additional main-thread work.

Keep scroll handlers lightweight and avoid unnecessary synchronous layout measurements.

# **11. Advanced Browser and React Concepts**

