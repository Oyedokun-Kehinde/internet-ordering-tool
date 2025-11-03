/**
 * Validate email format
 * @param {string} email
 * @returns {boolean}
 */
export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Validate Australian phone number (mobile and landline)
 * @param {string} phone
 * @returns {boolean}
 */
export const validatePhone = (phone) => {
  // Remove all spaces, hyphens, and parentheses
  const cleaned = phone.replace(/[\s\-()]/g, '');
  
  // Check mobile: 04XX XXX XXX or 04XXXXXXXX
  const mobileRegex = /^04\d{8}$/;
  
  // Check landline: 0X XXXX XXXX or 0XXXXXXXX (must be 10 digits starting with 0)
  const landlineRegex = /^0[2-9]\d{8}$/;
  
  return mobileRegex.test(cleaned) || landlineRegex.test(cleaned);
};

/**
 * Validate name (minimum 2 characters, allow hyphens, apostrophes, spaces)
 * @param {string} name
 * @returns {boolean}
 */
export const validateName = (name) => {
  if (!name || name.trim().length < 2) {
    return false;
  }
  
  // Allow letters, spaces, hyphens, and apostrophes only
  const nameRegex = /^[a-zA-Z\s\-']+$/;
  return nameRegex.test(name);
};

/**
 * Format phone number for display
 * @param {string} phone
 * @returns {string}
 */
export const formatPhone = (phone) => {
  const cleaned = phone.replace(/[\s\-()]/g, '');
  
  // Format mobile: 04XX XXX XXX
  if (cleaned.startsWith('04') && cleaned.length === 10) {
    return `${cleaned.slice(0, 4)} ${cleaned.slice(4, 7)} ${cleaned.slice(7)}`;
  }
  
  // Format landline: (0X) XXXX XXXX
  if (cleaned.startsWith('0') && cleaned.length === 10) {
    return `(${cleaned.slice(0, 2)}) ${cleaned.slice(2, 6)} ${cleaned.slice(6)}`;
  }
  
  return phone;
};

/**
 * Validate all customer form fields
 * @param {Object} customer
 * @returns {Object} errors object
 */
export const validateCustomerForm = (customer) => {
  const errors = {};
  
  if (!customer.firstName || !validateName(customer.firstName)) {
    errors.firstName = customer.firstName ? 'Please enter a valid first name' : 'First name is required';
  }
  
  if (!customer.lastName || !validateName(customer.lastName)) {
    errors.lastName = customer.lastName ? 'Please enter a valid last name' : 'Last name is required';
  }
  
  if (!customer.email) {
    errors.email = 'Email is required';
  } else if (!validateEmail(customer.email)) {
    errors.email = 'Please enter a valid email address';
  }
  
  if (!customer.phone) {
    errors.phone = 'Phone number is required';
  } else if (!validatePhone(customer.phone)) {
    errors.phone = 'Please enter a valid Australian phone number';
  }
  
  return errors;
};
