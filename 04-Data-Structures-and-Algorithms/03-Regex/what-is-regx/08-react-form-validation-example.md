# React Form Validation Example

function validateForm(values) {

  const errors = {};

  const emailRegex =

    /^[^\s@]+@[^\s@]+.[^\s@]+$/;

  const mobileRegex =

    /^[6-9]\d{9}$/;

  if (!emailRegex.test(values.email)) {

    errors.email = "Invalid email";

  }

  if (!mobileRegex.test(values.mobile)) {

    errors.mobile = "Invalid mobile number";

  }

  return errors;

}

---

