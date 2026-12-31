Have you ever Testing any Website through Screen Readers or Voiceovers utility ?

This is an interview experience-based question. The interviewer wants to know whether you have practically tested a website using assistive technologies such as **NVDA, JAWS or VoiceOver**, rather than relying only on Lighthouse or automated tools.

## **1. Interview-ready answer**

Yes, I understand how to test web applications using screen readers and accessibility tools.

I have knowledge of testing with screen readers such as NVDA on Windows and VoiceOver on macOS.

During accessibility testing, I focus on checking whether screen readers correctly announce page headings, navigation menus, buttons, form labels, error messages, dropdowns and modal dialogs.

I also test keyboard navigation using Tab, Shift + Tab, Enter, Space and Escape.

For example, in a banking application, I would verify whether a visually impaired user can navigate to the account balance, access transaction history, fill out a money transfer form and understand validation messages without using a mouse.

Along with manual testing, I use tools such as Lighthouse, axe DevTools and accessibility testing libraries.

My objective is to ensure that the application is usable for people who depend on assistive technologies.

**Important:** If you haven't personally performed screen-reader testing, don't claim hands-on experience. Say that you understand the process and are currently building practical experience.

## **2. Common screen readers**

[Getting Started | Hadley](https://images.openai.com/static-rsc-4/Nr_BBBBMPvo8jMtAJuQVxJIshN25vEfqDHu4Ij8wGsJpkN8IZCUWzwuqMYdIZCLpywot-wId1T-oBtc5mAGYfsbvi9rCRpN4WUM5-UA20dJaBT5rslp_caeh8su8tq-XjHhGh5HLdFUrriMvhpUZrqvkmYqOIUETLhLyG_R_gW8?purpose=inline)

**NVDA**

Free screen reader for Windows.

[Official NVDA website](https://www.nvaccess.org/?utm_source=chatgpt.com)

[VoiceOver User Guide for Mac – Apple Support (AU)](https://images.openai.com/static-rsc-4/oc7T_GNnzqdbO9DR0ktG0SAQnhBWbXvMEhfgbGHfn6s1du7-wmY3G5uk3MGGOCxM6_CH90XZinXcfeg7sO9U0ZuoB9o6W3Xxf7gJ7L269iqwprSOCt6t57nDgO-sDlghEtYSnzTwiZ-cUc3wPBDS5ZK3TEm5SzQhQpbmu7VbQvI?purpose=inline)

**VoiceOver**

Built into macOS, iPhone and iPad.

[Apple Accessibility](https://www.apple.com/accessibility/?utm_source=chatgpt.com)

[JAWS – Freedom Scientific eStore](https://images.openai.com/static-rsc-4/c_0xqxv0ax5TmXyz9QUuThfLHqfZnswjvadbzFdQQ0K2d6tPsTEm5Zs2NuIUKDIubExgKFt1Tp_PnJ313xXj73OgHfWyzZDMrQy8LaoS6nLpo4KNiTPPw27mC4UyhgVg7g5sPqFiQJK98yqmwRd578OelHyAuw5aNGgw22F9lW4?purpose=inline)

**JAWS**

Commercial screen reader for Windows.

[Official JAWS website](https://www.freedomscientific.com/products/software/jaws/?utm_source=chatgpt.com)

## **3. What should you practically test?**

For a React banking dashboard:

| Component  | What should screen reader announce?                  |
| ---------- | ---------------------------------------------------- |
| Button     | Button name and role                                 |
| Input      | Label, input type and required state                 |
| Dropdown   | Label, expanded state and selected option            |
| Modal      | Dialog name and appropriate focus                    |
| Table      | Table structure, column headers and cell information |
| Error      | Validation message and invalid field                 |
| Loading    | Loading status                                       |
| Navigation | Navigation landmark and link names                   |

## **4. Practical interview follow-up**

**Interviewer:** How do you test a login page using VoiceOver?

Expected approach:

1. Enable VoiceOver.
2. Open the login page.
3. Navigate through the page using keyboard commands.
4. Verify username and password labels.
5. Verify the Login button is announced correctly.
6. Submit invalid credentials.
7. Verify that the error message is announced.
8. Verify that keyboard focus moves appropriately.

**My recommendation:** Since you are preparing for a Senior React Developer role, practise one complete workflow using VoiceOver on your Mac: Login → Dashboard → Transaction History → Transfer Money Modal. This will give you a concrete example to discuss in an interview.

# **How to Test a Login Page Using VoiceOver (Mac)**

Let's take a real-world React banking login page and test it step by step using Apple's VoiceOver screen reader.

## **1. Enable VoiceOver**

On your Mac, use the keyboard shortcut:

**VoiceOver shortcut**

# **⌘**

Command

# **F5**

F5

On some Mac keyboards, use Fn + Command + F5.

Alternatively:

1. Open System Settings.
2. Select Accessibility.
3. Select VoiceOver.
4. Enable VoiceOver.

VoiceOver should start speaking the content it encounters.

## **2. Open your React login page**

Example login page:

# **MyBank**

Secure Internet Banking

## **Login to your account**

Username

Password

Remember me

Forgot password?

**Login**

Illustrative login page – not an active banking form.

## **3. Navigate using VoiceOver**

Useful VoiceOver commands:

| Keyboard shortcut                | Action                                   |
| -------------------------------- | ---------------------------------------- |
| `Control + Option + Right Arrow` | Move to next item                        |
| `Control + Option + Left Arrow`  | Move to previous item                    |
| `Control + Option + Space`       | Activate selected item                   |
| `Tab`                            | Move through keyboard-focusable controls |
| `Control + Option + U`           | Open the rotor                           |
| `Control + Option + A`           | Start reading from current position      |

VoiceOver uses Control + Option as its default modifier keys, commonly called VO keys.

## **4. Verify username and password labels**

When navigating to the username field, VoiceOver should announce something similar to:

**Expected VoiceOver announcement**

"Username, edit text.""Password, secure text field."

Check:

- Is the field label announced?
- Is the field identified as an input?
- Is the password identified as a secure field?
- Can you enter text without using a mouse?

React implementation:

```javascript
function LoginForm() {
  return (
    <form>
      <label htmlFor="username">
        Username
      </label>

      <input
        id="username"
        name="username"
        type="text"
        autoComplete="username"
      />

      <label htmlFor="password">
        Password
      </label>

      <input
        id="password"
        name="password"
        type="password"
        autoComplete="current-password"
      />

      <button type="submit">
        Login
      </button>
    </form>
  );
}
```

## **5. Verify the Login button**

Navigate to the Login button.

Expected announcement:

**Expected announcement**

"Login, button."

Check whether:

- The button has an accessible name.
- VoiceOver identifies it as a button.
- It can be activated using keyboard controls.
- It performs the expected login action.

## **6. Submit invalid credentials**

Now enter invalid credentials and submit the form.

Expected error announcement:

**Expected announcement**

"Invalid username or password. Please try again."

React implementation:

```javascript
{error && (
  <p role="alert">
    {error}
  </p>
)}
```

For a validation error associated with an individual field:

```javascript
<input
  id="username"
  aria-invalid={Boolean(error)}
  aria-describedby={
    error ? "username-error" : undefined
  }
/>

{error && (
  <p id="username-error">
    {error}
  </p>
)}
```

Check whether:

- Error messages are announced.
- The error is associated with the correct field.
- Focus is not unexpectedly lost.
- Users can understand how to correct the problem.

For authentication failures, avoid revealing whether a username or password specifically was incorrect.

## **7. Verify keyboard focus**

This is especially important.

Test the following sequence:

1. Open login page.
2. Press Tab to reach Username.
3. Press Tab to reach Password.
4. Press Tab to reach Remember Me and Forgot Password, if present.
5. Press Tab to reach Login.
6. Press Enter to submit.
7. Verify that the error is announced and focus remains in a sensible location.

## **8. Final accessibility testing checklist**

**Login page testing**

0/10 passed

VoiceOver announces the page heading correctly

Username field has an accessible label

Password field is identified correctly

Login button is announced as a button

All controls work using keyboard only

Keyboard focus is clearly visible

Invalid login error is announced

Error message is understandable

Focus is not lost after submission

No important information is communicated by color alone

## **9. How to explain this in your interview**

I test login pages using VoiceOver on macOS to verify the accessibility experience for visually impaired users.

First, I enable VoiceOver and navigate through the login page using keyboard commands.

I verify that the username and password fields have proper accessible labels, the Login button is announced correctly, and all interactive elements are keyboard accessible.

Next, I submit invalid credentials and verify that the error message is announced through appropriate ARIA live regions.

I also check keyboard focus, visible focus indicators and whether users can complete the entire login workflow without using a mouse.

Apart from manual testing, I use automated accessibility tools such as axe DevTools and Lighthouse.

**Senior-level tip:** Don't just check whether VoiceOver reads the text. Check whether the user can actually complete the entire login journey independently. That is the real purpose of accessibility testing.
