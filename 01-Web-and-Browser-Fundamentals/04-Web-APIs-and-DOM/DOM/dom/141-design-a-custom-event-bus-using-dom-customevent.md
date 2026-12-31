# Design a Custom Event Bus using DOM `CustomEvent`

## 1. Why use DOM Custom Events?

A DOM `CustomEvent` lets independently developed modules communicate using browser-native events and a custom payload through the `detail` property. In micro-frontend communication, internal Persistent material lists **event emitter**, **custom events**, **web storage**, and **query strings** as communication options, and specifically describes custom events as normal events with a custom body. 28 MM Micro-Frontends Communication 15 Nov.docx also notes that an event bus can be injected into micro-frontends so interested micro-frontends can listen and react. [1](https://persistentsystems.sharepoint.com/sites/EIS-SE-UserExperience/_layouts/15/Doc.aspx?sourcedoc=%7BD0615EB2-EDC6-455C-9C16-7BF5AB558081%7D&file=28%20MM%20Micro-Frontends%20Communication%2015%20Nov.docx&action=default&mobileredirect=true&DefaultItemOpen=1)

External micro-frontend guidance also recommends asynchronous event-based communication to reduce coupling between micro-frontends, using mechanisms such as native DOM events, JavaScript event emitters, or reactive stream libraries. [2](https://persistentsystems.sharepoint.com/sites/EIS-SE-UserExperience/_layouts/15/Doc.aspx?sourcedoc=%7B098E59EE-13D7-4387-AA2A-692D3B65D100%7D&file=12%20MM%20MicroFrontEnds%2026%20July.docx&action=default&mobileredirect=true&DefaultItemOpen=1)

---

