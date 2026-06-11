const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+]?[\d\s()-]{7,20}$/;

export function validateContact(body) {
  const errors = {};
  const { fullName, email, phone, subject, message } = body || {};

  if (!fullName?.trim()) errors.fullName = 'Full name is required';
  if (!email?.trim()) errors.email = 'Email is required';
  else if (!EMAIL_REGEX.test(email)) errors.email = 'Invalid email address';
  if (!phone?.trim()) errors.phone = 'Phone is required';
  else if (!PHONE_REGEX.test(phone)) errors.phone = 'Invalid phone number format';
  if (!subject?.trim()) errors.subject = 'Subject is required';
  if (!message?.trim()) errors.message = 'Message is required';

  return { valid: Object.keys(errors).length === 0, errors };
}

export function validateLogin(body) {
  const errors = {};
  const { email, password } = body || {};

  if (!email?.trim()) errors.email = 'Email is required';
  if (!password) errors.password = 'Password is required';

  return { valid: Object.keys(errors).length === 0, errors };
}
