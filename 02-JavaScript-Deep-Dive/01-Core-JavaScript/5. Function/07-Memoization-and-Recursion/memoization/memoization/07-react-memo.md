# React.memo

Used for components.

According to interview evaluations, `React.memo` is typically applied to child components to avoid re-rendering when props have not changed. [\[AI_Intevie...d_00003240 \| PDF\]](https://persistentsystems.sharepoint.com/sites/PersistentLearningandDevelopment/ResponsiveAssets/SLF/SLF%20AI-interview%20reports/HLS-SLF%20AI-interview%20reports/Myriad/AI_Inteview_Evaluation_Tushar%20Rathod_00003240.pdf?web=1)

```jsx
const UserCard =
  React.memo(
    ({ user }) => {

      console.log(
        "Rendered"
      );

      return (
        <div>
          {user.name}
        </div>
      );
    }
  );
```

If parent renders but:

```javascript
user prop unchanged
```

then:

```text
UserCard won't re-render
```

***

