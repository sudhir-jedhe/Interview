# Error Handling

### Network Errors

```tsx
try {
   await apiCall();
}
catch(error){
   showToast();
}
```

***

### Retry Strategy

```tsx
Retry 3 times

1s
2s
4s
```

Exponential backoff.

***

