# JavaScript Tutorial — Chapter 6: Objects, Descriptors, Cloning, Map/Set & Proxy

> **Back to Core JS:** [01-Core-JavaScript/README.md](../README.md) · **Track Index:** [INDEX.md](../../INDEX.md) · **1-Page Summary:** [00-CHEAT-SHEET.md](00-CHEAT-SHEET.md)  
> Properties, immutability, deep cloning, flattening, destructuring & `Proxy`. (**254** study files)

---

## Learning Curve Map

```mermaid
flowchart LR
  L1["1. Fundamentals and Creatio"]
  L2["2. Properties Descriptors a"]
  L3["3. Lookup Iteration and Key"]
  L4["4. Flatten Path and Nested "]
  L5["5. Deep Clone Merge and Equ"]
  L6["6. Maps Sets and JSON"]
  L7["7. Date and Time"]
  L8["8. Destructuring Chaining a"]
  L9["9. TSX Interactive Demos"]
  L10["10. Interview and Output"]
  L11["11. clone and references ser"]
  L1 --> L2
  L2 --> L3
  L3 --> L4
  L4 --> L5
  L5 --> L6
  L6 --> L7
  L7 --> L8
  L8 --> L9
  L9 --> L10
  L10 --> L11
```

---

## W3Schools-Style Lesson Path

| Lesson | Topic | Files | Code % | Start |
| :-: | :--- | ---: | :---: | :---: |
| **0** | **1-Page Cheat Sheet** | — | — | [Open](00-CHEAT-SHEET.md) |
| **1** | **01-Fundamentals-and-Creation** | 23 | 100% | [Lesson 1 →](01-Fundamentals-and-Creation/README.md) |
| **2** | **02-Properties-Descriptors-and-Immutability** | 32 | 97% | [Lesson 2 →](02-Properties-Descriptors-and-Immutability/README.md) |
| **3** | **03-Lookup-Iteration-and-Keys** | 30 | 100% | [Lesson 3 →](03-Lookup-Iteration-and-Keys/README.md) |
| **4** | **04-Flatten-Path-and-Nested-Transforms** | 40 | 100% | [Lesson 4 →](04-Flatten-Path-and-Nested-Transforms/README.md) |
| **5** | **05-Deep-Clone-Merge-and-Equality** | 22 | 95% | [Lesson 5 →](05-Deep-Clone-Merge-and-Equality/) |
| **6** | **06-Maps-Sets-and-JSON** | 42 | 100% | [Lesson 6 →](06-Maps-Sets-and-JSON/README.md) |
| **7** | **07-Date-and-Time** | 27 | 100% | [Lesson 7 →](07-Date-and-Time/) |
| **8** | **08-Destructuring-Chaining-and-Proxy** | 20 | 100% | [Lesson 8 →](08-Destructuring-Chaining-and-Proxy/README.md) |
| **9** | **09-TSX-Interactive-Demos** | 8 | 100% | [Lesson 9 →](09-TSX-Interactive-Demos/) |
| **10** | **10-Interview-and-Output** | 4 | 100% | [Lesson 10 →](10-Interview-and-Output/) |
| **11** | **clone-and-references-series** | 6 | 67% | [Lesson 11 →](clone-and-references-series/README.md) |

---

## Detailed Lesson Contents

### Lesson 1 — 01-Fundamentals-and-Creation
- **Folder Guide:** [01-Fundamentals-and-Creation/README.md](01-Fundamentals-and-Creation/README.md)
1. [01-what-are-wrapper-objects.md](01-Fundamentals-and-Creation/01-what-are-wrapper-objects.md)
2. [02-difference-between-object-and-array.md](01-Fundamentals-and-Creation/02-difference-between-object-and-array.md)
3. [03-types-of-objects.md](01-Fundamentals-and-Creation/03-types-of-objects.md)
4. [04-emptyobject.md](01-Fundamentals-and-Creation/04-emptyobject.md)
5. [05-isobject.md](01-Fundamentals-and-Creation/05-isobject.md)
6. [06-difference-between-object-assign-and-the-spread-operator.md](01-Fundamentals-and-Creation/06-difference-between-object-assign-and-the-spread-operator.md)
7. [07-objectkey.md](01-Fundamentals-and-Creation/07-objectkey.md)
8. [08-global-property-deletion-vs-declared-variable-deletion.md](01-Fundamentals-and-Creation/08-global-property-deletion-vs-declared-variable-deletion.md)
9. [09-undefined-to-null.md](01-Fundamentals-and-Creation/09-undefined-to-null.md)
10. [10-property.md](01-Fundamentals-and-Creation/10-property.md)
- *…plus 9 more files inside [01-Fundamentals-and-Creation/](01-Fundamentals-and-Creation/README.md)*
- **Subfolders:** [14-remove-object-property/](01-Fundamentals-and-Creation/14-remove-object-property/README.md)

### Lesson 2 — 02-Properties-Descriptors-and-Immutability
- **Folder Guide:** [02-Properties-Descriptors-and-Immutability/README.md](02-Properties-Descriptors-and-Immutability/README.md)
1. [01-deep-freeze-object.md](02-Properties-Descriptors-and-Immutability/01-deep-freeze-object.md)
2. [03-deepseal.md](02-Properties-Descriptors-and-Immutability/03-deepseal.md)
3. [04-property-descriptor.md](02-Properties-Descriptors-and-Immutability/04-property-descriptor.md)
4. [05-deletenestedproperty.md](02-Properties-Descriptors-and-Immutability/05-deletenestedproperty.md)
5. [06-seal.md](02-Properties-Descriptors-and-Immutability/06-seal.md)
6. [07-defineproperty.md](02-Properties-Descriptors-and-Immutability/07-defineproperty.md)
7. [08-how-do-accessor-descriptors-get-and-set-interact-with.md](02-Properties-Descriptors-and-Immutability/08-how-do-accessor-descriptors-get-and-set-interact-with.md)
8. [09-property-enumerability.md](02-Properties-Descriptors-and-Immutability/09-property-enumerability.md)
9. [10-explain-property-descriptors-in-javascript-value-writable.md](02-Properties-Descriptors-and-Immutability/10-explain-property-descriptors-in-javascript-value-writable.md)
10. [11-object-seal-and-object-freeze-and-object-preventextension.md](02-Properties-Descriptors-and-Immutability/11-object-seal-and-object-freeze-and-object-preventextension.md)
- *…plus 5 more files inside [02-Properties-Descriptors-and-Immutability/](02-Properties-Descriptors-and-Immutability/README.md)*
- **Subfolders:** [02-conditionallyaddproperty/](02-Properties-Descriptors-and-Immutability/02-conditionallyaddproperty/README.md) · [12-default-values-for-object-properties/](02-Properties-Descriptors-and-Immutability/12-default-values-for-object-properties/README.md) · [add properties to an object conditionally/](02-Properties-Descriptors-and-Immutability/add%20properties%20to%20an%20object%20conditionally/) · [immutabilityHelper/](02-Properties-Descriptors-and-Immutability/immutabilityHelper/)

### Lesson 3 — 03-Lookup-Iteration-and-Keys
- **Folder Guide:** [03-Lookup-Iteration-and-Keys/README.md](03-Lookup-Iteration-and-Keys/README.md)
1. [01-for-in.md](03-Lookup-Iteration-and-Keys/01-for-in.md)
2. [02-how-do-you-flatten-a-deeply-nested-object-into-a-single.md](03-Lookup-Iteration-and-Keys/02-how-do-you-flatten-a-deeply-nested-object-into-a-single.md)
3. [03-iterable-object.md](03-Lookup-Iteration-and-Keys/03-iterable-object.md)
4. [04-how-do-you-print-all-nested-object-keys-with-their-full.md](03-Lookup-Iteration-and-Keys/04-how-do-you-print-all-nested-object-keys-with-their-full.md)
5. [05-tocamelcasekeys.md](03-Lookup-Iteration-and-Keys/05-tocamelcasekeys.md)
6. [06-forin-1-using-for-in-with-arrays.md](03-Lookup-Iteration-and-Keys/06-forin-1-using-for-in-with-arrays.md)
7. [07-invert-key-value.md](03-Lookup-Iteration-and-Keys/07-invert-key-value.md)
8. [08-sortedkeys.md](03-Lookup-Iteration-and-Keys/08-sortedkeys.md)
9. [09-object-has-value-or-key.md](03-Lookup-Iteration-and-Keys/09-object-has-value-or-key.md)
10. [10-keystocamelcase.md](03-Lookup-Iteration-and-Keys/10-keystocamelcase.md)
- *…plus 20 more files inside [03-Lookup-Iteration-and-Keys/](03-Lookup-Iteration-and-Keys/README.md)*

### Lesson 4 — 04-Flatten-Path-and-Nested-Transforms
- **Folder Guide:** [04-Flatten-Path-and-Nested-Transforms/README.md](04-Flatten-Path-and-Nested-Transforms/README.md)
1. [01-multiplecriteria.md](04-Flatten-Path-and-Nested-Transforms/01-multiplecriteria.md)
2. [02-filterobjectbyvalueorindex.md](04-Flatten-Path-and-Nested-Transforms/02-filterobjectbyvalueorindex.md)
3. [03-recursive-object-filter.md](04-Flatten-Path-and-Nested-Transforms/03-recursive-object-filter.md)
4. [04-nest-objects.md](04-Flatten-Path-and-Nested-Transforms/04-nest-objects.md)
5. [05-match-object-properties.md](04-Flatten-Path-and-Nested-Transforms/05-match-object-properties.md)
6. [06-get.md](04-Flatten-Path-and-Nested-Transforms/06-get.md)
7. [07-flattenobject.md](04-Flatten-Path-and-Nested-Transforms/07-flattenobject.md)
8. [08-lodash-omit.md](04-Flatten-Path-and-Nested-Transforms/08-lodash-omit.md)
9. [09-validate-object-properties.md](04-Flatten-Path-and-Nested-Transforms/09-validate-object-properties.md)
10. [10-pick.md](04-Flatten-Path-and-Nested-Transforms/10-pick.md)
- *…plus 26 more files inside [04-Flatten-Path-and-Nested-Transforms/](04-Flatten-Path-and-Nested-Transforms/README.md)*
- **Subfolders:** [combineArrayOfObject/](04-Flatten-Path-and-Nested-Transforms/combineArrayOfObject/) · [compact/](04-Flatten-Path-and-Nested-Transforms/compact/)

### Lesson 5 — 05-Deep-Clone-Merge-and-Equality
1. [02-merge.md](05-Deep-Clone-Merge-and-Equality/02-merge.md)
2. [03-compare.md](05-Deep-Clone-Merge-and-Equality/03-compare.md)
- **Subfolders:** [01-isequal/](05-Deep-Clone-Merge-and-Equality/01-isequal/README.md) · [deep-clone/](05-Deep-Clone-Merge-and-Equality/deep-clone/README.md) · [deepEqual/](05-Deep-Clone-Merge-and-Equality/deepEqual/) · [deepMerge/](05-Deep-Clone-Merge-and-Equality/deepMerge/) · [difference/](05-Deep-Clone-Merge-and-Equality/difference/)

### Lesson 6 — 06-Maps-Sets-and-JSON
- **Folder Guide:** [06-Maps-Sets-and-JSON/README.md](06-Maps-Sets-and-JSON/README.md)
1. [01-sets.md](06-Maps-Sets-and-JSON/01-sets.md)
2. [02-object-vs-map.md](06-Maps-Sets-and-JSON/02-object-vs-map.md)
3. [03-json-and-object-manipulation.md](06-Maps-Sets-and-JSON/03-json-and-object-manipulation.md)
4. [04-map-vs-weak-map.md](06-Maps-Sets-and-JSON/04-map-vs-weak-map.md)
5. [05-convert-map-to-object.md](06-Maps-Sets-and-JSON/05-convert-map-to-object.md)
6. [06-map-vs-object.md](06-Maps-Sets-and-JSON/06-map-vs-object.md)
- **Subfolders:** [json/](06-Maps-Sets-and-JSON/json/README.md) · [maps-and-sets/](06-Maps-Sets-and-JSON/maps-and-sets/README.md)

### Lesson 7 — 07-Date-and-Time
- **Subfolders:** [date/](07-Date-and-Time/date/README.md)

### Lesson 8 — 08-Destructuring-Chaining-and-Proxy
- **Folder Guide:** [08-Destructuring-Chaining-and-Proxy/README.md](08-Destructuring-Chaining-and-Proxy/README.md)
1. [01-optionalchaining.md](08-Destructuring-Chaining-and-Proxy/01-optionalchaining.md)
2. [02-object-as-array-proxy.md](08-Destructuring-Chaining-and-Proxy/02-object-as-array-proxy.md)
3. [03-proxy.md](08-Destructuring-Chaining-and-Proxy/03-proxy.md)
4. [05-what-are-the-performance-and-capability-differences.md](08-Destructuring-Chaining-and-Proxy/05-what-are-the-performance-and-capability-differences.md)
5. [06-how-do-proxy-getownpropertydescriptor-and-defineproperty.md](08-Destructuring-Chaining-and-Proxy/06-how-do-proxy-getownpropertydescriptor-and-defineproperty.md)
- **Subfolders:** [04-chaining/](08-Destructuring-Chaining-and-Proxy/04-chaining/README.md) · [chaining/](08-Destructuring-Chaining-and-Proxy/chaining/) · [destructuring/](08-Destructuring-Chaining-and-Proxy/destructuring/) · [proxy/](08-Destructuring-Chaining-and-Proxy/proxy/README.md)

### Lesson 9 — 09-TSX-Interactive-Demos
1. [object-flattener.tsx](09-TSX-Interactive-Demos/object-flattener.tsx)
2. [object-immutability-demo.tsx](09-TSX-Interactive-Demos/object-immutability-demo.tsx)
3. [object-key-case-converter (1).tsx](09-TSX-Interactive-Demos/object-key-case-converter%20%281%29.tsx)
4. [object-key-sorter.tsx](09-TSX-Interactive-Demos/object-key-sorter.tsx)
5. [object-path-setter.tsx](09-TSX-Interactive-Demos/object-path-setter.tsx)
6. [object-utils-demo (1).tsx](09-TSX-Interactive-Demos/object-utils-demo%20%281%29.tsx)
7. [object-utils-demo.tsx](09-TSX-Interactive-Demos/object-utils-demo.tsx)
8. [unwind-demo.tsx](09-TSX-Interactive-Demos/unwind-demo.tsx)

### Lesson 10 — 10-Interview-and-Output
1. [01-quiz.md](10-Interview-and-Output/01-quiz.md)
2. [02-interview.md](10-Interview-and-Output/02-interview.md)
3. [image.png](10-Interview-and-Output/image.png)
- **Subfolders:** [what is output/](10-Interview-and-Output/what%20is%20output/)

### Lesson 11 — clone-and-references-series
- **Folder Guide:** [clone-and-references-series/README.md](clone-and-references-series/README.md)
1. [02-3-2-7-javascript-shallow-clone-vs-deep-clone.md](clone-and-references-series/02-3-2-7-javascript-shallow-clone-vs-deep-clone.md)
2. [03-2-5-correct.md](clone-and-references-series/03-2-5-correct.md)
3. [05-4-6-correct.md](clone-and-references-series/05-4-6-correct.md)
- **Subfolders:** [04-3-2-8-javascript-object-references-pass-by-value-vs/](clone-and-references-series/04-3-2-8-javascript-object-references-pass-by-value-vs/README.md)

---

## Navigation

⬅ **Previous Chapter:** [5. Function](../5.%20Function/README.md) &nbsp;|&nbsp; **All Chapters:** [01-Core-JavaScript](../README.md) &nbsp;|&nbsp; **Next Chapter:** [7. Array](../7.%20Array/README.md) ➡
