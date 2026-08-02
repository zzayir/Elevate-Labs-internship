# Task 6: Contact Form with JavaScript Client-Side Validation

A clean, responsive contact form featuring robust client-side validation built with HTML5, CSS3, and modern vanilla JavaScript.

---

## 📁 File Overview

```
Task 6/
├── index.html               # Accessible HTML5 form structure with ARIA attributes
├── style.css                # Custom glassmorphic styling & input state indicators
├── script.js                # JS validation engine (RegEx, blur/input handlers, feedback)
├── FORM_VALIDATION_GUIDE.md # Complete educational guide on RegEx, UX, and accessibility
└── README.md                # Documentation overview
```

---

## ⚡ Features & Validation Rules

1. **Full Name**:
   - Required non-empty check.
   - Minimum 2 characters, maximum 50 characters.
   - Regex validation (`/^[a-zA-Z\s'-]{2,50}$/`) allowing only letters, spaces, hyphens, and apostrophes.
2. **Email Address**:
   - Required non-empty check.
   - RFC 5322 compliant Regex validation (`/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/`).
3. **Inquiry Subject**:
   - Required dropdown select choice.
4. **Message Textarea**:
   - Required non-empty check.
   - Minimum 10 characters length restriction.
   - Real-time character counter (`0 / 500`).
5. **Terms Agreement**:
   - Required checkbox agreement.
6. **User Feedback**:
   - Clear red error message displayed directly below failing inputs.
   - Inputs turn green when valid and red when invalid.
   - On successful submit, shows a success feedback card with personalized confirmation.

---

## 🌐 How to Test

1. Open `index.html` directly in your browser (Google Chrome, Firefox, Edge, Safari).
2. Click **Submit Message** with empty fields to verify error messages and prevent form submission.
3. Test invalid email patterns (e.g. `test@com`, `user@domain`, `invalid-email`).
4. Type short messages (< 10 chars) to see the minimum length error.
5. Fill all fields validly and submit to view the success banner.
