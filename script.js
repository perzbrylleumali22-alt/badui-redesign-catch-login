// DOM refs
const form = document.getElementById('loginForm');
const email = document.getElementById('loginEmail');
const password = document.getElementById('loginPassword');
const togglePwd = document.getElementById('togglePwd');
const loginBtn = document.getElementById('loginBtn');
const status = document.getElementById('loginStatus');
const statusText = document.getElementById('loginStatusText');
const spinner = document.getElementById('loginSpinner');

const emailError = document.getElementById('emailError');
const emailSuccess = document.getElementById('emailSuccess');
const pwdError = document.getElementById('pwdError');
const pwdSuccess = document.getElementById('pwdSuccess');

// Toggle password visibility
let pwdVisible = false;
togglePwd.addEventListener('click', () => {
  pwdVisible = !pwdVisible;
  password.type = pwdVisible ? 'text' : 'password';
  togglePwd.textContent = pwdVisible ? '🙈' : '👁️';
});

// Email validation
function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

email.addEventListener('input', function() {
  const val = this.value.trim();
  if (val && isValidEmail(val)) {
    this.classList.remove('error'); this.classList.add('success');
    emailError.classList.remove('show'); emailSuccess.classList.add('show');
  } else if (val) {
    this.classList.remove('success'); this.classList.add('error');
    emailError.classList.add('show'); emailSuccess.classList.remove('show');
  } else {
    this.classList.remove('error', 'success');
    emailError.classList.remove('show'); emailSuccess.classList.remove('show');
  }
});
email.addEventListener('blur', function() {
  if (this.value.trim() && !isValidEmail(this.value.trim())) {
    this.classList.add('error'); emailError.classList.add('show');
    emailSuccess.classList.remove('show');
  }
});

// Password validation
password.addEventListener('input', function() {
  const len = this.value.length;
  if (len >= 6) {
    this.classList.remove('error'); this.classList.add('success');
    pwdError.classList.remove('show'); pwdSuccess.classList.add('show');
  } else if (len > 0) {
    this.classList.remove('success'); this.classList.add('error');
    pwdError.classList.add('show'); pwdSuccess.classList.remove('show');
  } else {
    this.classList.remove('error', 'success');
    pwdError.classList.remove('show'); pwdSuccess.classList.remove('show');
  }
});
password.addEventListener('blur', function() {
  if (this.value.length > 0 && this.value.length < 6) {
    this.classList.add('error'); pwdError.classList.add('show');
    pwdSuccess.classList.remove('show');
  }
});

// Submit
form.addEventListener('submit', function(e) {
  e.preventDefault();
  const emailVal = email.value.trim();
  const pwdVal = password.value;

  status.classList.remove('success', 'error');
  statusText.textContent = 'Validating…';
  spinner.classList.add('active');
  loginBtn.disabled = true;

  setTimeout(() => {
    spinner.classList.remove('active');
    loginBtn.disabled = false;

    const emailOk = isValidEmail(emailVal);
    const pwdOk = pwdVal.length >= 6;

    if (emailOk && pwdOk) {
      status.classList.add('success'); status.classList.remove('error');
      statusText.textContent = '✅ Login successful! Welcome back.';
      email.classList.add('success'); email.classList.remove('error');
      password.classList.add('success'); password.classList.remove('error');
      emailError.classList.remove('show'); emailSuccess.classList.add('show');
      pwdError.classList.remove('show'); pwdSuccess.classList.add('show');
    } else {
      status.classList.add('error'); status.classList.remove('success');
      let msg = '❌ Please fix:';
      if (!emailOk) msg += ' • invalid email';
      if (!pwdOk) msg += ' • password too short';
      statusText.textContent = msg;
      if (!emailOk) {
        email.classList.add('error'); email.classList.remove('success');
        emailError.classList.add('show'); emailSuccess.classList.remove('show');
      }
      if (!pwdOk) {
        password.classList.add('error'); password.classList.remove('success');
        pwdError.classList.add('show'); pwdSuccess.classList.remove('show');
      }
    }
  }, 1200);
});

// Reset
form.querySelector('button[type="reset"]').addEventListener('click', function() {
  status.classList.remove('success', 'error');
  statusText.textContent = 'Enter your credentials and click Log In.';
  spinner.classList.remove('active');
  loginBtn.disabled = false;
  [email, password].forEach(el => el.classList.remove('error', 'success'));
  [emailError, pwdError].forEach(el => el.classList.remove('show'));
  [emailSuccess, pwdSuccess].forEach(el => el.classList.remove('show'));
  email.value = ''; password.value = '';
  if (pwdVisible) { pwdVisible = false; password.type = 'password'; togglePwd.textContent = '👁️'; }
});