import { CompanyFormData, ValidationErrors } from '../types';

// CUIT validation for Argentina
export const validateCUIT = (cuit: string): boolean => {
  const cleanCuit = cuit.replace(/[-\s]/g, '');
  if (cleanCuit.length !== 11) return false;
  
  const digits = cleanCuit.split('').map(Number);
  const multipliers = [5, 4, 3, 2, 7, 6, 5, 4, 3, 2];
  
  let sum = 0;
  for (let i = 0; i < 10; i++) {
    sum += digits[i] * multipliers[i];
  }
  
  const remainder = sum % 11;
  const checkDigit = remainder < 2 ? remainder : 11 - remainder;
  
  return checkDigit === digits[10];
};

// DNI validation for Argentina
export const validateDNI = (dni: string): boolean => {
  const cleanDni = dni.replace(/[.\s]/g, '');
  return /^\d{7,8}$/.test(cleanDni);
};

// Phone validation for international format
export const validatePhone = (phone: string): boolean => {
  return /^\+\d{1,3}-\d{3}-\d{6,7}$/.test(phone);
};

// Email validation
export const validateEmail = (email: string): boolean => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

// URL validation
export const validateURL = (url: string): boolean => {
  return /^https?:\/\/.+\..+/.test(url);
};

// Password validation
export const validatePassword = (password: string): boolean => {
  return password.length >= 8 && 
         /(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/.test(password);
};

// Real-time validation for individual fields
export const validateField = (fieldName: string, value: any, data: CompanyFormData, t: (key: string) => string): string => {
  switch (fieldName) {
    case 'companyName':
      if (!value || !value.trim()) return t('form.validation.required');
      if (value.length > 100) return t('form.validation.maxLength').replace('{{max}}', '100');
      return '';
      
    case 'cuit':
      if (!value || !value.trim()) return t('form.validation.required');
      if (!validateCUIT(value)) return t('form.validation.cuit');
      return '';
      
    case 'legalName':
      if (!value || !value.trim()) return t('form.validation.required');
      if (value.length > 150) return t('form.validation.maxLength').replace('{{max}}', '150');
      return '';
      
    case 'website':
      if (value && !validateURL(value)) return t('form.validation.url');
      return '';
      
    case 'businessEmail':
      if (!value || !value.trim()) return t('form.validation.required');
      if (!validateEmail(value)) return t('form.validation.email');
      return '';
      
    case 'phoneNumber':
      if (!value || !value.trim()) return t('form.validation.required');
      if (!validatePhone(value)) return t('form.validation.phone');
      return '';
      
    case 'address':
      if (!value || !value.trim()) return t('form.validation.required');
      if (value.length > 200) return t('form.validation.maxLength').replace('{{max}}', '200');
      return '';
      
    case 'city':
      if (!value || !value.trim()) return t('form.validation.required');
      if (value.length > 100) return t('form.validation.maxLength').replace('{{max}}', '100');
      return '';
      
    case 'state':
      if (!value) return t('form.validation.required');
      return '';
      
    case 'postalCode':
      if (!value || !value.trim()) return t('form.validation.required');
      if (value.length > 10) return t('form.validation.maxLength').replace('{{max}}', '10');
      return '';
      
    case 'representativeName':
      if (!value || !value.trim()) return t('form.validation.required');
      if (value.length > 150) return t('form.validation.maxLength').replace('{{max}}', '150');
      return '';
      
    case 'representativePosition':
      if (!value || !value.trim()) return t('form.validation.required');
      if (value.length > 100) return t('form.validation.maxLength').replace('{{max}}', '100');
      return '';
      
    case 'representativeId':
      if (!value || !value.trim()) return t('form.validation.required');
      if (!validateDNI(value)) return t('form.validation.dni');
      return '';
      
    case 'representativeEmail':
      if (!value || !value.trim()) return t('form.validation.required');
      if (!validateEmail(value)) return t('form.validation.email');
      return '';
      
    case 'representativePhone':
      if (!value || !value.trim()) return t('form.validation.required');
      if (!validatePhone(value)) return t('form.validation.phone');
      return '';
      
    case 'businessCategory':
      if (!value || value.length === 0) return t('form.validation.categories');
      if (value.length > 3) return t('form.validation.maxCategories').replace('{{max}}', '3');
      return '';
      
    case 'businessIndustry':
      if (!value || value.length === 0) return t('form.validation.industries');
      if (value.length > 5) return t('form.validation.maxIndustries').replace('{{max}}', '5');
      return '';
      
    case 'description':
      if (!value || !value.trim()) return t('form.validation.required');
      if (value.length > 500) return t('form.validation.maxLength').replace('{{max}}', '500');
      return '';
      
    case 'keywords':
      if (value && value.length > 10) return t('form.validation.maxKeywords').replace('{{max}}', '10');
      return '';
      
    case 'password':
      if (!value) return t('form.validation.required');
      if (value.length < 8) return t('form.validation.password.minLength');
      if (!validatePassword(value)) return t('form.validation.password.complexity');
      return '';
      
    case 'confirmPassword':
      if (value !== data.password) return t('form.validation.password.noMatch');
      return '';
      
    case 'termsAccepted':
      if (!value) return t('form.validation.terms');
      return '';
      
    case 'privacyAccepted':
      if (!value) return t('form.validation.privacy');
      return '';
      
    default:
      return '';
  }
};

// Check if current step is valid for navigation
export const isStepValid = (step: number, data: CompanyFormData, t: (key: string) => string): boolean => {
  const requiredFields = getRequiredFieldsForStep(step);
  
  for (const field of requiredFields) {
    const error = validateField(field, getFieldValue(data, field), data, t);
    if (error) return false;
  }
  
  return true;
};

// Get required fields for each step
export const getRequiredFieldsForStep = (step: number): string[] => {
  switch (step) {
    case 1:
      return ['companyName', 'cuit', 'legalName'];
    case 2:
      return ['businessEmail', 'phoneNumber', 'address', 'city', 'state', 'postalCode'];
    case 3:
      return ['representativeName', 'representativePosition', 'representativeId', 'representativeEmail', 'representativePhone'];
    case 4:
      return ['businessCategory', 'businessIndustry', 'description'];
    case 5:
      return ['password', 'confirmPassword', 'termsAccepted', 'privacyAccepted'];
    default:
      return [];
  }
};

// Get field value from form data
const getFieldValue = (data: CompanyFormData, fieldName: string): any => {
  return (data as any)[fieldName];
};

// Validate all fields in current step and return errors
export const validateCurrentStepFields = (step: number, data: CompanyFormData, t: (key: string) => string): ValidationErrors => {
  const errors: ValidationErrors = {};
  const requiredFields = getRequiredFieldsForStep(step);
  
  // Validate required fields
  for (const field of requiredFields) {
    const error = validateField(field, getFieldValue(data, field), data, t);
    if (error) {
      errors[field] = error;
    }
  }
  
  // Validate optional fields that have values
  const optionalFields = getOptionalFieldsForStep(step);
  for (const field of optionalFields) {
    const value = getFieldValue(data, field);
    if (value) {
      const error = validateField(field, value, data, t);
      if (error) {
        errors[field] = error;
      }
    }
  }
  
  return errors;
};

// Get optional fields for each step
const getOptionalFieldsForStep = (step: number): string[] => {
  switch (step) {
    case 1:
      return ['website'];
    case 4:
      return ['keywords'];
    default:
      return [];
  }
};

export const validateStep = (step: number, data: CompanyFormData, t: (key: string) => string): ValidationErrors => {
  return validateCurrentStepFields(step, data, t);
};

export const getPasswordStrength = (password: string): number => {
  let strength = 0;
  if (password.length >= 8) strength += 20;
  if (/[a-z]/.test(password)) strength += 20;
  if (/[A-Z]/.test(password)) strength += 20;
  if (/[0-9]/.test(password)) strength += 20;
  if (/[@$!%*?&]/.test(password)) strength += 20;
  return strength;
};

export const getPasswordStrengthLabel = (strength: number, t: (key: string) => string): string => {
  if (strength < 40) return t('steps.security.passwordStrengthLabels.veryWeak');
  if (strength < 60) return t('steps.security.passwordStrengthLabels.weak');
  if (strength < 80) return t('steps.security.passwordStrengthLabels.good');
  return t('steps.security.passwordStrengthLabels.strong');
};

export const getPasswordStrengthColor = (strength: number): string => {
  if (strength < 40) return 'bg-red-500';
  if (strength < 60) return 'bg-orange-500';
  if (strength < 80) return 'bg-yellow-500';
  return 'bg-green-500';
};