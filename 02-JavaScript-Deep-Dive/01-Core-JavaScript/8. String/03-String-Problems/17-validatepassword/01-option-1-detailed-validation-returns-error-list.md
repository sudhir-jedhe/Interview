# Option 1: Detailed Validation (Returns Error List)

### Option 1: Detailed Validation (Returns Error List)

This approach returns an object containing an overall `isValid` boolean along with individual test results. This is best for giving users real-time feedback on forms.

```javascript
function validatePassword(password, minLength = 8) {
  const checks = {
    hasMinLength: password.length >= minLength,
    hasUppercase: /[A-Z]/.test(password),
    hasLowercase: /[a-z]/.test(password),
    hasNumber: /[0-9]/.test(password),
    // Matches common special characters / symbols
    hasSymbol: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~`]/.test(password),
  };

  // True if every requirement is satisfied
  const isValid = Object.values(checks).every(Boolean);

  return {
    isValid,
    checks
  };
}

// Example usage:
const result = validatePassword("P@ssword123");
console.log(result);
/*
Output:
{
  isValid: true,
  checks: {
    hasMinLength: true,
    hasUppercase: true,
    hasLowercase: true,
    hasNumber: true,
    hasSymbol: true
  }
}
*/

```

---

