# Question 44 . How to set a default parameter value ?

## Question 44 . How to set a default parameter value ?

<details><summary><b>Answer</b></summary>

If you are coming from python/c# you might be using default value for function parameter incase value(formal parameter) has not been passed. For instance :

```python
// Define sentEmail function
// configuration : Configuration object
// provider : Email Service provider, Default would be gmail
def sentEmail(configuration, provider = 'Gmail'):
 # Your code logic
```

**In Pre ES6/ES2015**

There are a lot of ways by which you can achieve this in pre ES2015.

Let's understand the code below by which we achieved setting default parameter value.

**Method 1: Setting default parameter value**

```javascript
function sentEmail(configuration, provider) {
  // Set default value if user has not passed value for provider
  provider = typeof provider !== "undefined" ? provider : "Gmail";
  // Your code logic
}
// In this call we are not passing provider parameter value
sentEmail({
  from: "xyz@gmail.com",
  subject: "Test Email",
});
// Here we are passing Yahoo Mail as a provider value
sentEmail(
  {
    from: "xyz@gmail.com",
    subject: "Test Email",
  },
  "Yahoo Mail",
);
```

**Method 2: Setting default parameter value**

```javascript
function sentEmail(configuration, provider) {
  // Set default value if user has not passed value for provider
  provider = provider || "Gmail";
  // Your code logic
}
// In this call we are not passing provider parameter value
sentEmail({
  from: "xyz@gmail.com",
  subject: "Test Email",
});
// Here we are passing Yahoo Mail as a provider value
sentEmail(
  {
    from: "xyz@gmail.com",
    subject: "Test Email",
  },
  "Yahoo Mail",
);
```

**Method 3: Setting default parameter value in ES6**

```javascript
function sendEmail(configuration, provider = "Gmail") {
  // Set default value if user has not passed value for provider

  // Value of provider can be accessed directly
  console.log(`Provider: ${provider}`);
}

// In this call we are not passing provider parameter value
sentEmail({
  from: "xyz@gmail.com",
  subject: "Test Email",
});
// Here we are passing Yahoo Mail as a provider value
sentEmail(
  {
    from: "xyz@gmail.com",
    subject: "Test Email",
  },
  "Yahoo Mail",
);
```

</details>

