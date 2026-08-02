// DOM Elements
const form = document.getElementById('contact-form');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const subjectSelect = document.getElementById('subject');
const messageInput = document.getElementById('message');
const termsCheckbox = document.getElementById('terms');
const charCounter = document.getElementById('char-counter');

const successBanner = document.getElementById('success-banner');
const successNameDisplay = document.getElementById('success-name-display');
const btnResetForm = document.getElementById('btn-reset-form');

// Regular Expressions for Validation
// Rule #8: Use regex for email validation
const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
// Name regex: Allows letters, spaces, hyphens, apostrophes (2 to 50 chars)
const NAME_REGEX = /^[a-zA-Z\s'-]{2,50}$/;

/* ==========================================================================
   Helper Functions: Displaying & Clearing Errors
   ========================================================================== */

function showError(inputEl, errorMessage) {
  const group = inputEl.closest('.form-group');
  const errorSpan = group.querySelector('.error-msg');
  
  group.classList.add('invalid');
  group.classList.remove('valid');
  errorSpan.textContent = errorMessage;
  inputEl.setAttribute('aria-invalid', 'true');
}

function clearError(inputEl) {
  const group = inputEl.closest('.form-group');
  const errorSpan = group.querySelector('.error-msg');
  
  group.classList.remove('invalid');
  group.classList.add('valid');
  errorSpan.textContent = '';
  inputEl.removeAttribute('aria-invalid');
}

/* ==========================================================================
   Field Validation Functions
   ========================================================================== */

function validateName() {
  const value = nameInput.value.trim();
  
  if (!value) {
    showError(nameInput, 'Full Name is required.');
    return false;
  }
  
  if (value.length < 2) {
    showError(nameInput, 'Name must be at least 2 characters long.');
    return false;
  }

  if (!NAME_REGEX.test(value)) {
    showError(nameInput, 'Name can only contain letters, spaces, hyphens, and apostrophes.');
    return false;
  }

  clearError(nameInput);
  return true;
}

function validateEmail() {
  const value = emailInput.value.trim();
  
  if (!value) {
    showError(emailInput, 'Email address is required.');
    return false;
  }

  if (!EMAIL_REGEX.test(value)) {
    showError(emailInput, 'Please enter a valid email address (e.g. user@domain.com).');
    return false;
  }

  clearError(emailInput);
  return true;
}

function validateSubject() {
  const value = subjectSelect.value;
  
  if (!value) {
    showError(subjectSelect, 'Please select an inquiry subject.');
    return false;
  }

  clearError(subjectSelect);
  return true;
}

function validateMessage() {
  const value = messageInput.value.trim();
  
  if (!value) {
    showError(messageInput, 'Message content is required.');
    return false;
  }

  if (value.length < 10) {
    showError(messageInput, `Message must be at least 10 characters (currently ${value.length}).`);
    return false;
  }

  clearError(messageInput);
  return true;
}

function validateTerms() {
  if (!termsCheckbox.checked) {
    showError(termsCheckbox, 'You must accept the terms of service to proceed.');
    return false;
  }

  clearError(termsCheckbox);
  return true;
}

/* ==========================================================================
   Event Listeners
   ========================================================================== */

// Message character counter update
messageInput.addEventListener('input', () => {
  const length = messageInput.value.length;
  charCounter.textContent = `${length} / 500`;
  
  if (length >= 10 && length <= 500) {
    charCounter.style.color = '#34d399';
  } else {
    charCounter.style.color = 'var(--text-muted)';
  }
});

// Dynamic Blur Event Validation (fires when user leaves an input field)
nameInput.addEventListener('blur', validateName);
emailInput.addEventListener('blur', validateEmail);
subjectSelect.addEventListener('change', validateSubject);
messageInput.addEventListener('blur', validateMessage);
termsCheckbox.addEventListener('change', validateTerms);

// Form Submit Listener (Rule #5: Prevent form submission if invalid)
form.addEventListener('submit', (e) => {
  e.preventDefault(); // Stop native page reload

  // Validate all fields simultaneously
  const isNameValid = validateName();
  const isEmailValid = validateEmail();
  const isSubjectValid = validateSubject();
  const isMessageValid = validateMessage();
  const isTermsValid = validateTerms();

  const isFormValid = isNameValid && isEmailValid && isSubjectValid && isMessageValid && isTermsValid;

  if (isFormValid) {
    // Rule #6: Show success message on valid submission (no actual sending)
    successNameDisplay.textContent = nameInput.value.trim();
    form.style.display = 'none';
    successBanner.style.display = 'flex';
  } else {
    // Focus the first invalid field for better accessibility
    const firstInvalid = form.querySelector('.form-group.invalid input, .form-group.invalid select, .form-group.invalid textarea');
    if (firstInvalid) {
      firstInvalid.focus();
    }
  }
});

// Reset Form & Return to Form View
btnResetForm.addEventListener('click', () => {
  form.reset();
  
  // Clear all validation classes
  const groups = form.querySelectorAll('.form-group');
  groups.forEach(g => {
    g.classList.remove('invalid', 'valid');
    const err = g.querySelector('.error-msg');
    if (err) err.textContent = '';
  });

  charCounter.textContent = '0 / 500';
  charCounter.style.color = 'var(--text-muted)';

  successBanner.style.display = 'none';
  form.style.display = 'block';
  nameInput.focus();
});
