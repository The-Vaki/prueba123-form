export interface CompanyFormData {
  // Basic Company Information
  companyName: string;
  cuit: string;
  legalName: string;
  website: string;
  
  // Contact Details
  businessEmail: string;
  phoneNumber: string;
  address: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  
  // Company Representative
  representativeName: string;
  representativePosition: string;
  representativeId: string;
  representativeEmail: string;
  representativePhone: string;
  
  // Business Classification
  businessCategory: string[];
  businessIndustry: string[];
  description: string;
  keywords: string[];
  
  // Security & Confirmation
  password: string;
  confirmPassword: string;
  termsAccepted: boolean;
  privacyAccepted: boolean;
}

export interface FormStep {
  id: number;
  title: string;
  subtitle: string;
  fields: string[];
}

export interface ValidationErrors {
  [key: string]: string;
}