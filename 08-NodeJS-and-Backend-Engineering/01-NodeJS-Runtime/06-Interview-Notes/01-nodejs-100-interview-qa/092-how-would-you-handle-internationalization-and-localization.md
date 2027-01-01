# How would you handle internationalization and localization?

### 92. How would you handle internationalization and localization?

Use libraries like `i18next`. Determine the client's preferred language from the `Accept-Language` HTTP header or user profile, and load the corresponding translation bundle.

```javascript
const i18next = require('i18next');

i18next.init({
  lng: 'es',
  resources: {
    en: { translation: { welcome: 'Welcome' } },
    es: { translation: { welcome: 'Bienvenido' } }
  }
});

console.log(i18next.t('welcome')); // 'Bienvenido'

```

---

