import React, { useState, useEffect } from 'react';
import { NewFormData, NewFormValidationErrors, NewFormStep } from '../types/newForm';
import { validateNewFormField, isNewFormStepValid } from '../utils/newFormValidation';
import { useLanguage } from '../contexts/LanguageContext';
import { LanguageSelector } from './LanguageSelector';
import { ProgressBar } from './ProgressBar';
import { FormNavigation } from './FormNavigation';
import { NewFormStep1 } from './newFormSteps/NewFormStep1';
import { NewFormStep2 } from './newFormSteps/NewFormStep2';
import { NewFormStep3 } from './newFormSteps/NewFormStep3';
import { NewFormStep4 } from './newFormSteps/NewFormStep4';

const NEW_FORM_STORAGE_KEY = 'new-form-data';

const initialNewFormData: NewFormData = {
  title: '',
  description: '',
  category: '',
  priority: 'medium',
  tags: [],
  startDate: '',
  endDate: '',
  budget: 0,
  assignedTo: '',
  status: 'draft',
  notes: '',
  attachments: [],
  isPublic: false,
  termsAccepted: false,
};

export const NewFormWizard: React.FC = () => {
  const { t, isRTL } = useLanguage();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<NewFormData>(initialNewFormData);
  const [errors, setErrors] = useState<NewFormValidationErrors>({});
  const [touchedFields, setTouchedFields] = useState<Set<string>>(new Set());
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const formSteps: NewFormStep[] = [
    {
      id: 1,
      title: 'Basic Information',
      subtitle: 'Project basics',
      fields: ['title', 'description', 'category'],
    },
    {
      id: 2,
      title: 'Timeline & Tags',
      subtitle: 'Schedule and categorization',
      fields: ['priority', 'tags', 'startDate', 'endDate'],
    },
    {
      id: 3,
      title: 'Assignment & Budget',
      subtitle: 'Resources and responsibility',
      fields: ['budget', 'assignedTo', 'status'],
    },
    {
      id: 4,
      title: 'Review & Submit',
      subtitle: 'Final confirmation',
      fields: ['termsAccepted'],
    },
  ];

  // Load saved data on component mount
  useEffect(() => {
    const savedData = localStorage.getItem(NEW_FORM_STORAGE_KEY);
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData);
        setFormData(prev => ({ ...initialNewFormData, ...parsed }));
      } catch (error) {
        console.error('Failed to load saved form data:', error);
      }
    }
  }, []);

  // Auto-save form data
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      localStorage.setItem(NEW_FORM_STORAGE_KEY, JSON.stringify(formData));
    }, 1000);

    return () => clearTimeout(timeoutId);
  }, [formData]);

  const updateFormData = (updates: Partial<NewFormData>) => {
    setFormData(prev => ({ ...prev, ...updates }));
  };

  const handleFieldBlur = (fieldName: string) => {
    setTouchedFields(prev => new Set(prev).add(fieldName));
    
    const fieldValue = (formData as any)[fieldName];
    const fieldError = validateNewFormField(fieldName, fieldValue, formData, t);
    
    setErrors(prev => ({
      ...prev,
      [fieldName]: fieldError
    }));
  };

  const handleFieldFocus = (fieldName: string) => {
    if (touchedFields.has(fieldName)) {
      setErrors(prev => ({
        ...prev,
        [fieldName]: ''
      }));
    }
  };

  // Real-time validation for touched fields only
  useEffect(() => {
    const newErrors: NewFormValidationErrors = {};
    
    touchedFields.forEach(fieldName => {
      const fieldValue = (formData as any)[fieldName];
      const fieldError = validateNewFormField(fieldName, fieldValue, formData, t);
      if (fieldError) {
        newErrors[fieldName] = fieldError;
      }
    });
    
    setErrors(newErrors);
  }, [formData, touchedFields, t]);

  const validateCurrentStep = () => {
    try {
      const currentStepFields = formSteps[currentStep - 1].fields;
      const newTouchedFields = new Set(touchedFields);
      currentStepFields.forEach(field => newTouchedFields.add(field));
      setTouchedFields(newTouchedFields);

      const stepErrors: NewFormValidationErrors = {};
      currentStepFields.forEach(fieldName => {
        const fieldValue = (formData as any)[fieldName];
        const fieldError = validateNewFormField(fieldName, fieldValue, formData, t);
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
    if (!validateCurrentStep()) {
      return;
    }

    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    setCurrentStep(prev => Math.min(prev + 1, formSteps.length));
    setIsLoading(false);
  };

  const handlePrevious = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const handleSave = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    localStorage.setItem(NEW_FORM_STORAGE_KEY, JSON.stringify(formData));
    setIsLoading(false);
  };

  const handleSubmit = async () => {
    if (!validateCurrentStep()) {
      return;
    }

    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setIsSubmitted(true);
      localStorage.removeItem(NEW_FORM_STORAGE_KEY);
    } catch (error) {
      console.error('Submission error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset the form? All data will be lost.')) {
      setFormData(initialNewFormData);
      setCurrentStep(1);
      setErrors({});
      setTouchedFields(new Set());
      localStorage.removeItem(NEW_FORM_STORAGE_KEY);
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
        return <NewFormStep1 {...commonProps} />;
      case 2:
        return <NewFormStep2 {...commonProps} />;
      case 3:
        return <NewFormStep3 {...commonProps} />;
      case 4:
        return <NewFormStep4 {...commonProps} />;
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
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Form Submitted Successfully!</h2>
          <p className="text-gray-600 mb-6">
            Your form has been submitted successfully. You'll receive a confirmation email shortly.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Submit Another Form
          </button>
        </div>
      </div>
    );
  }

  const canProceed = isNewFormStepValid(currentStep, formData, t);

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
              <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-2">New Form Wizard</h1>
              <p className="text-white/80 text-lg font-medium">Complete your form in 4 easy steps</p>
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
              Reset Form
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};