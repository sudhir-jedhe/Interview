# Global window.name Coercion (9.11.06 PM.png)

### 7. Global `window.name` Coercion (`9.11.06 PM.png`)

* Any value assigned to `var name` in the global scope invokes `window.name`'s native string setter:
* `{ age: 212 }` $\rightarrow$ `"[object Object]"`
* `true` $\rightarrow$ `"'true'"`
* `[4, 5]` $\rightarrow$ `"'4,5'"`

---

