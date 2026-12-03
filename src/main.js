const form = document.querySelector('#registrationForm');
const overlay = document.querySelector('#successOverlay');
const closeSuccess = document.querySelector('#closeSuccess');

const showError = (name, message = '') => {
  const node = document.querySelector(`[data-error="${name}"]`);
  if (node) node.textContent = message;
};

const clearErrors = () => {
  document.querySelectorAll('.error').forEach(node => node.textContent = '');
  form.querySelectorAll('.invalid').forEach(node => node.classList.remove('invalid'));
};

function validate() {
  clearErrors();
  let valid = true;
  const value = id => document.querySelector(`#${id}`).value.trim();
  const fail = (id, message) => {
    valid = false;
    showError(id, message);
    document.querySelector(`#${id}`)?.classList.add('invalid');
  };

  if (value('fullName').length < 3) fail('fullName', 'Please enter your full name (at least 3 characters).');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value('email'))) fail('email', 'Enter a valid email address.');
  if (!/^\d{10}$/.test(value('phone').replace(/[\s-]/g, ''))) fail('phone', 'Enter a 10-digit mobile number.');
  if (!value('dob')) fail('dob', 'Please select your date of birth.');
  else if (new Date(value('dob')) >= new Date()) fail('dob', 'Date of birth must be in the past.');
  if (!value('registerNo')) fail('registerNo', 'Register number is required.');
  if (!value('department')) fail('department', 'Please select your department.');
  if (!value('year')) fail('year', 'Please select your year of study.');
  if (!value('college')) fail('college', 'Please enter your institution name.');
  if (value('pincode') && !/^\d{6}$/.test(value('pincode'))) fail('pincode', 'PIN code must contain 6 digits.');
  if (!document.querySelector('#consent').checked) {
    showError('consent', 'Please confirm that the information is accurate.');
    valid = false;
  }
  return valid;
}

form.addEventListener('submit', event => {
  event.preventDefault();
  if (!validate()) {
    form.querySelector('.invalid, #consent:not(:checked)')?.focus();
    return;
  }

  const data = Object.fromEntries(new FormData(form).entries());
  // Demo-only persistence in this browser. No data is transmitted.
  const registrations = JSON.parse(localStorage.getItem('campusflow-registrations') || '[]');
  registrations.push({ ...data, submittedAt: new Date().toISOString() });
  localStorage.setItem('campusflow-registrations', JSON.stringify(registrations));

  document.querySelector('#successName').textContent = data.fullName;
  document.querySelector('#successReg').textContent = data.registerNo;
  overlay.classList.remove('hidden');
});

closeSuccess.addEventListener('click', () => {
  overlay.classList.add('hidden');
  form.reset();
  clearErrors();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

form.addEventListener('reset', () => setTimeout(clearErrors, 0));
form.querySelectorAll('input, select, textarea').forEach(field => {
  field.addEventListener('input', () => {
    field.classList.remove('invalid');
    if (field.id) showError(field.id);
  });
  field.addEventListener('change', () => {
    field.classList.remove('invalid');
    if (field.id) showError(field.id);
  });
});
