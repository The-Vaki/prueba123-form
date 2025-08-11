import { NewFormData } from '../types/newForm';

// Reusing validation patterns from existing form
export const validateEmail = (email: string): boolean => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

export const validateRequired = (value: any): boolean => {
  if (typeof value === 'string') return value.trim().length > 0;
  if (Array.isArray(value)) return value.length > 0;
  if (typeof value === 'boolean') return value === true;
  return value !== null && value !== undefined;
};

export const validateNewFormField = (
  fieldName: string, 
  value: any, 
  data: NewFormData, 
  t: (key: string) => string
): string => {
  switch (fieldName) {
    case 'title':
      if (!validateRequired(value)) return t('form.validation.required');
      if (value.length > 100) return 'Maximum 100 characters allowed';
      return '';
      
    case 'description':
      if (!validateRequired(value)) return t('form.validation.required');
      if (value.length > 500) return 'Maximum 500 characters allowed';
      return '';
      
    case 'category':
      if (!validateRequired(value)) return t('form.validation.required');
      return '';
      
    case 'priority':
      if (!validateRequired(value)) return t('form.validation.required');
      return '';
      
    case 'tags':
      if (!Array.isArray(value) || value.length === 0) return 'At least one tag is required';
      if (value.length > 5) return 'Maximum 5 tags allowed';
      return '';
      
    case 'startDate':
      if (!validateRequired(value)) return t('form.validation.required');
      return '';
      
    case 'endDate':
      if (!validateRequired(value)) return t('form.validation.required');
      if (data.startDate && new Date(value) <= new Date(data.startDate)) {
        return 'End date must be after start date';
      }
      return '';
      
    case 'budget':
      if (value === null || value === undefined || value < 0) return 'Budget must be a positive number';
      return '';
      
    case 'assignedTo':
      if (!validateRequired(value)) return t('form.validation.required');
      if (!validateEmail(value)) return t('form.validation.email');
      return '';
      
    case 'termsAccepted':
      if (!value) return t('form.validation.terms');
      return '';
      
    default:
      return '';
  }
};

export const isNewFormStepValid = (step: number, data: NewFormData, t: (key: string) => string): boolean => {
  const requiredFields = getRequiredFieldsForNewFormStep(step);
  
  for (const field of requiredFields) {
    const error = validateNewFormField(field, getNewFormFieldValue(data, field), data, t);
    if (error) return false;
  }
  
  return true;
};

const getRequiredFieldsForNewFormStep = (step: number): string[] => {
  switch (step) {
    case 1:
      return ['title', 'description', 'category'];
    case 2:
      return ['priority', 'tags', 'startDate', 'endDate'];
    case 3:
      return ['budget', 'assignedTo', 'status'];
    case 4:
      return ['termsAccepted'];
    default:
      return [];
  }
};

const getNewFormFieldValue = (data: NewFormData, fieldName: string): any => {
  return (data as any)[fieldName];
};