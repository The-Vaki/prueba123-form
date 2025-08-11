import React, { useState, useEffect } from 'react';
import { CompanyFormData, ValidationErrors, FormStep } from '../types';
import { validateField, isStepValid } from '../utils/validation';
import { useLanguage } from '../contexts/LanguageContext';
import { LanguageSelector } from './LanguageSelector';
import { ProgressBar } from './ProgressBar';
import { FormNavigation } from './FormNavigation';
import { BasicInformation } from './steps/BasicInformation';
import { ContactDetails } from './steps/ContactDetails';
import { CompanyRepresentative } from './steps/CompanyRepresentative';
import { BusinessClassification } from './steps/BusinessClassification';
import { SecurityConfirmation } from './steps/SecurityConfirmation';
import { ReviewSubmit } from './steps/ReviewSubmit';

const STORAGE_KEY = 'company-registration-form';

const initialFormData: CompanyFormData = {
  companyName: '',
  cuit: '',
  legalName: '',
  website: '',
  businessEmail: '',
  phoneNumber: '',
  address: '',
  city: '',
  state: '',
  postalCode: '',
  country: 'Argentina',
  representativeName: '',
  representativePosition: '',
  representativeId: '',
  representativeEmail: '',
  representativePhone: '',
  businessCategory: [],
  businessIndustry: [],
  description: '',
  keywords: [],
  password: '',
  confirmPassword: '',
  termsAccepted: false,
  privacyAccepted: false,
};

export const FormWizard: React.FC = () => {
  const { t, isRTL } = useLanguage();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<CompanyFormData>(initialFormData);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [touchedFields, setTouchedFields] = useState<Set<string>>(new Set());
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const formSteps: FormStep[] = [
    {
      id: 1,
      title: t('steps.basic.title'),
      subtitle: t('steps.basic.subtitle'),
      fields: ['companyName', 'cuit', 'legalName', 'website'],
    },
    {
      id: 2,
      title: t('steps.contact.title'),
      subtitle: t('steps.contact.subtitle'),
      fields: ['businessEmail', 'phoneNumber', 'address', 'city', 'state', 'postalCode', 'country'],
    },
    {
      id: 3,
      title: t('steps.representative.title'),
      subtitle: t('steps.representative.subtitle'),
      fields: ['representativeName', 'representativePosition', 'representativeId', 'representativeEmail', 'representativePhone'],
    },
    {
      id: 4,
      title: t('steps.classification.title'),
      subtitle: t('steps.classification.subtitle'),
      fields: ['businessCategory', 'businessIndustry', 'description', 'keywords'],
    },
    {
      id: 5,
      title: t('steps.security.title'),
      subtitle: t('steps.security.subtitle'),
      fields: ['password', 'confirmPassword', 'termsAccepted', 'privacyAccepted'],
    },
    {
      id: 6,
      title: t('steps.review.title'),
      subtitle: t('steps.review.subtitle'),
      fields: [],
    },
  ];

  // Load saved data on component mount
  useEffect(() => {
    const savedData = localStorage.getItem(STORAGE_KEY);
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData);
        setFormData(prev => ({ ...initialFormData, ...parsed }));
      } catch (error) {
        console.error('Failed to load saved form data:', error);
      }
    }
  }, []);

  // Auto-save form data
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
    }, 1000);

    return () => clearTimeout(timeoutId);
  }, [formData]);

  const updateFormData = (updates: Partial<CompanyFormData>) => {
    setFormData(prev => ({ ...prev, ...updates }));
  };

  // Handle field blur event for validation
  const handleFieldBlur = (fieldName: string) => {
    setTouchedFields(prev => new Set(prev).add(fieldName));
    
    // Validate the field only if it has been touched
    const fieldValue = (formData as any)[fieldName];
    const fieldError = validateField(fieldName, fieldValue, formData, t);
    
    setErrors(prev => ({
      ...prev,
      [fieldName]: fieldError
    }));
  };

  // Handle field focus event
  const handleFieldFocus = (fieldName: string) => {
    // Clear error when user focuses on the field again
    if (touchedFields.has(fieldName)) {
      setErrors(prev => ({
        ...prev,
        [fieldName]: ''
      }));
    }
  };

  // Real-time validation for touched fields only
  useEffect(() => {
    const newErrors: ValidationErrors = {};
    
    // Only validate fields that have been touched
    touchedFields.forEach(fieldName => {
      const fieldValue = (formData as any)[fieldName];
      const fieldError = validateField(fieldName, fieldValue, formData, t);
      if (fieldError) {
        newErrors[fieldName] = fieldError;
      }
    });
    
    setErrors(newErrors);
  }, [formData, touchedFields, t]);

  const validateCurrentStep = () => {
    try {
      // Mark all required fields in current step as touched for final validation
      const currentStepFields = formSteps[currentStep - 1].fields;
      const newTouchedFields = new Set(touchedFields);
      currentStepFields.forEach(field => newTouchedFields.add(field));
      setTouchedFields(newTouchedFields);

      // Validate all fields in current step
      const stepErrors: ValidationErrors = {};
      currentStepFields.forEach(fieldName => {
        const fieldValue = (formData as any)[fieldName];
        const fieldError = validateField(fieldName, fieldValue, formData, t);
        if (fieldError) {
          stepErrors[fieldName] = fieldError;
        }
      });

      setErrors(stepErrors);
      return Object.keys(stepErrors).length === 0;
    } catch (error) {
      console.error('Validation error:', error);
      setErrors({});
      return false;
    }
  };

  const handleNext = async () => {
    // Final validation before proceeding
    if (!validateCurrentStep()) {
      return;
    }

    setIsLoading(true);
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));
    setCurrentStep(prev => Math.min(prev + 1, formSteps.length));
    setIsLoading(false);
  };

  const handlePrevious = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const handleSave = async () => {
    setIsLoading(true);
    // Simulate save operation
    await new Promise(resolve => setTimeout(resolve, 1000));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
    setIsLoading(false);
    // You could show a toast notification here
  };

  const handleSubmit = async () => {
    if (!validateCurrentStep()) {
      return;
    }

    setIsLoading(true);
    try {
      // Simulate API submission with delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Simulate successful submission
      setIsSubmitted(true);
      // Clear saved data
      localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.error('Submission error:', error);
      // Handle error (show toast, etc.)
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    if (window.confirm(t('form.resetConfirm'))) {
      setFormData(initialFormData);
      setCurrentStep(1);
      setErrors({});
      setTouchedFields(new Set());
      localStorage.removeItem(STORAGE_KEY);
    }
  };

  const renderCurrentStep = () => {
    const commonProps = {
      data: formData,
      onChange: updateFormData,
      errors,
      onFieldBlur: handleFieldBlur,
      onFieldFocus: handleFieldFocus,
      touchedFields,
    };

    switch (currentStep) {
      case 1:
        return <BasicInformation {...commonProps} />;
      case 2:
        return <ContactDetails {...commonProps} />;
      case 3:
        return <CompanyRepresentative {...commonProps} />;
      case 4:
        return <BusinessClassification {...commonProps} />;
      case 5:
        return <SecurityConfirmation {...commonProps} />;
      case 6:
        return <ReviewSubmit data={formData} />;
      default:
        return null;
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
          <div className="w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">{t('success.title')}</h2>
          <p className="text-gray-600 mb-6">
            {t('success.message')}
          </p>
          <button
            onClick={() => window.location.reload()}
            className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors"
          >
            {t('success.submitAnother')}
          </button>
        </div>
      </div>
    );
  }

  // Check if current step is valid for navigation
  const canProceed = isStepValid(currentStep, formData, t);

  return (
    <div className={`min-h-screen relative overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 ${isRTL ? 'rtl' : 'ltr'}`}>
      {/* Professional Geometric Background Pattern */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/5 via-blue-900/10 to-indigo-900/15"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,rgba(59,130,246,0.1),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_75%,rgba(99,102,241,0.08),transparent_50%)]"></div>
        
        {/* Subtle Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: `linear-gradient(rgba(15,23,42,1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(15,23,42,1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }}></div>
      </div>
      
      {/* Content Overlay */}
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header with Language Selector */}
          <div className="flex items-center justify-between mb-8">
            <div className={`text-center ${isRTL ? 'text-right' : 'text-left'} flex-1`}>
              <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-2">{t('form.title')}</h1>
              <p className="text-white/80 text-lg font-medium">{t('form.subtitle')}</p>
            </div>
            <div className={`${isRTL ? 'ml-4' : 'mr-4'}`}>
              <LanguageSelector />
            </div>
          </div>

          {/* Form Card */}
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl border border-white/50 p-8">
            <ProgressBar
              currentStep={currentStep}
              totalSteps={formSteps.length}
              steps={formSteps}
            />

            <div className="min-h-[500px]">
              {renderCurrentStep()}
            </div>

            <FormNavigation
              currentStep={currentStep}
              totalSteps={formSteps.length}
              onPrevious={handlePrevious}
              onNext={handleNext}
              onSave={handleSave}
              onSubmit={handleSubmit}
              isLoading={isLoading}
              canProceed={canProceed}
            />
          </div>

          {/* Reset Button */}
          <div className="text-center mt-6">
            <button
              onClick={handleReset}
              className="text-sm text-white/60 hover:text-white/90 underline transition-colors duration-300"
            >
              {t('common.reset')}
            </button>
            </div>
        </div>
      </div>
    </div>
  );
};