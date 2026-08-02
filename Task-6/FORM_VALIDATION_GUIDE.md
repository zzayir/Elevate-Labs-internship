# Task 6 Guide: JavaScript Client-Side Form Validation & RegEx

This guide explains the architectural principles, regular expressions, user experience patterns, and accessibility standards used in client-side form validation.

---

## 💡 1. Client-Side vs Server-Side Validation

| Validation Type | Execution Location | Primary Purpose | Examples |
| :--- | :--- | :--- | :--- |
| **Client-Side** | User Browser (JavaScript) | Instant UX feedback, preventing unnecessary network requests | Checking email format, non-empty fields, character counts |
| **Server-Side** | Server / Backend (Node.js/Database) | Security, data integrity, database constraints | Checking if email is taken, password strength hashing, sanitization |

> [!IMPORTANT]
> **Security Rule**: Never rely *solely* on client-side validation for security. Users can bypass browser JavaScript. Always validate and sanitize inputs on the server as well.

---

## 🔍 2. Email Regular Expression (RegEx) Breakdown

```javascript
const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
```

### RegEx Component Explanation:
- `^`: Asserts the start of the string.
- `[a-zA-Z0-9._%+-]+`: Matches one or more valid username characters (letters, numbers, dots, underscores, percents, pluses, hyphens).
- `@`: Matches the mandatory `@` symbol.
- `[a-zA-Z0-9.-]+`: Matches the domain name (e.g. `gmail`, `yahoo`, `my-company`).
- `\.`: Matches the literal dot (`.`) separating domain and top-level domain (TLD).
- `[a-zA-Z]{2,}`: Matches TLD extension containing at least 2 letters (e.g. `com`, `org`, `io`, `edu`).
- `$`: Asserts the end of the string.

---

## ⚡ 3. Validation Event Lifecycle

Form validation is most user-friendly when executed across three distinct browser events:

1. **`submit` Event**:
   - Triggers when the user clicks the submit button.
   - Calls `e.preventDefault()` to stop automatic page reload.
   - Runs validation across all fields simultaneously.
   - Focuses the first invalid input if validation fails.

2. **`blur` Event**:
   - Triggers when the user clicks away from an input field after typing.
   - Provides immediate feedback per field without distracting the user while typing.

3. **`input` Event**:
   - Triggers continuously as the user types.
   - Used for live character counters (e.g. `0 / 500` characters) and clearing error messages once corrected.

---

## ♿ 4. Accessibility (a11y) Best Practices for Forms

1. **`novalidate` Attribute on `<form>`**: Disables ugly default browser validation popups so your custom JavaScript error UI takes over consistently across all browsers.
2. **`aria-invalid="true"`**: Programmatically notifies screen readers that a specific field contains an error.
3. **`aria-describedby="email-error"`**: Links the input element to its corresponding error message element.
4. **`aria-live="polite"`**: Ensures screen readers announce error messages dynamically as they appear.

---

## 🧪 5. Testing Edge Cases Checklist

| Edge Case | Tested Input | Expected Behavior |
| :--- | :--- | :--- |
| **Empty Inputs** | Submit with blank fields | Prevents submit, displays "Field is required" errors under all empty inputs |
| **Invalid Email Format** | `alex@domain` (no TLD) | Displays "Please enter a valid email address" |
| **Single Character Name** | `A` | Displays "Name must be at least 2 characters long" |
| **Short Message** | `Hello` (< 10 chars) | Displays "Message must be at least 10 characters" |
| **Special Characters in Name** | `<script>alert(1)</script>` | Displays "Name can only contain letters, spaces, hyphens, and apostrophes" |
| **Unchecked Terms** | Checkbox left unselected | Displays "You must accept the terms of service" |
