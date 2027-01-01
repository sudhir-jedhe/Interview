# Snippet: Default value is used only when there's no Provider above

```js
const LocaleContext = createContext("en-US");

function LanguageLabel() {
  const locale = useContext(LocaleContext); // 'en-US' if rendered outside a Provider
  return <span>{locale}</span>;
}
```
