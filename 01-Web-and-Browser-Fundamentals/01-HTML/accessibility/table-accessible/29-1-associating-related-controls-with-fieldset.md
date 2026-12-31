# 1. Associating Related Controls with `<fieldset>`

Use `<fieldset>` and `<legend>` when multiple inputs belong to the same question or category.

## Example: Radio Buttons

✅ Accessible

&lt;fieldset&gt;&nbsp; &lt;legend&gt;&nbsp;&nbsp;&nbsp; Preferred Contact Method&nbsp; &lt;/legend&gt;&nbsp; &lt;label&gt;&nbsp;&nbsp;&nbsp; &lt;input&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; type="radio"&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; name="contact"&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; value="email"&nbsp;&nbsp;&nbsp; /&gt;&nbsp;&nbsp;&nbsp; Email&nbsp; &lt;/label&gt;&nbsp; &lt;label&gt;&nbsp;&nbsp;&nbsp; &lt;input&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; type="radio"&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; name="contact"&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; value="phone"&nbsp;&nbsp;&nbsp; /&gt;&nbsp;&nbsp;&nbsp; Phone&nbsp; &lt;/label&gt;&lt;/fieldset&gt;![Visualization](../../../../Assets/images/extracted/29-1-associating-related-controls-with-fieldset-98f6caf0-01.png)

### Screen Reader Output

```text
Preferred Contact Method

Email radio button
Phone radio button
```

Without `fieldset`, users may not understand what the radio buttons belong to.

***

