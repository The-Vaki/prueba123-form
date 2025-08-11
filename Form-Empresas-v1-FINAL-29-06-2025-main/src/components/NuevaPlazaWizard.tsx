import React, { useState, useEffect } from 'react';
import { NuevaPlazaData, NuevaPlazaValidationErrors, NuevaPlazaStep } from '../types/nuevaPlaza';
import { validateNuevaPlazaField, isNuevaPlazaStepValid } from '../utils/nuevaPlazaValidation';
import { useLanguage } from '../contexts/LanguageContext';
import { LanguageSelector } from './LanguageSelector';
import { ProgressBar } from './ProgressBar';
import { FormNavigation } from './FormNavigation';
import { NuevaPlazaStep1 } from './nuevaPlazaSteps/NuevaPlazaStep1';
import { NuevaPlazaStep2 } from './nuevaPlazaSteps/NuevaPlazaStep2';
import { NuevaPlazaStep3 } from './nuevaPlazaSteps/NuevaPlazaStep3';
import { NuevaPlazaStep4 } from './nuevaPlazaSteps/NuevaPlazaStep4';
import { NuevaPlazaStep5 } from './nuevaPlazaSteps/NuevaPlazaStep5';
import { NuevaPlazaStep7 } from './nuevaPlazaSteps/NuevaPlazaStep7';
import { NuevaPlazaStep8 } from './nuevaPlazaSteps/NuevaPlazaStep8';
import { Briefcase } from 'lucide-react';
import { mockPlazasData } from '../data/mockPlazasData';

const NUEVA_PLAZA_STORAGE_KEY = 'nueva-plaza-data';

const initialNuevaPlazaData: NuevaPlazaData = {
  empresa: '',
  nombrePuesto: '',
  areaDepartamento: '',
  descripcionLarga: '',
  jerarquia: '',
  modalidad: 'presencial',
  tipoHorario: 'tradicional',
  diasLaborales: [],
  horaInicio: '',
  horaFin: '',
  horasPersonalizadas: 0,
  periodoHoras: 'semanal',
  tipoContrato: 'permanente',
  duracionTemporal: '',
  disponibilidad: 'inmediata',
  salario: 0,
  idiomas: [],
  tecnologias: [],
  detalleTecnologias: [],
  trabajoEquipo: 'medio',
  autonomia: 'media',
  relacionAutoridad: 'horizontal',
  estiloComunicacion: 'formal',
  motivacionPrincipal: 'crecimiento',
  estiloLiderazgo: 'participativo',
  jornada: 'tiempo_completo',
  inicioJornada: '',
  finJornada: '',
  diasJornada: '',
  activarPlaza: true,
  duracionActiva: 30,
  terminosAceptados: false,
};

interface NuevaPlazaWizardProps {
  onBack: () => void;
  editPlazaId?: string;
}

export const NuevaPlazaWizard: React.FC<NuevaPlazaWizardProps> = ({ onBack, editPlazaId }) => {
  const { t, isRTL } = useLanguage();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<NuevaPlazaData>(initialNuevaPlazaData);
  const [errors, setErrors] = useState<NuevaPlazaValidationErrors>({});
  const [touchedFields, setTouchedFields] = useState<Set<string>>(new Set());
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);

  const formSteps: NuevaPlazaStep[] = [
    {
      id: 1,
      title: 'Selección de Empresa',
      subtitle: 'Empresa registrada',
      fields: ['empresa'],
    },
    {
      id: 2,
      title: 'Descripción del Puesto',
      subtitle: 'Información básica',
      fields: ['nombrePuesto', 'areaDepartamento', 'descripcionLarga', 'jerarquia'],
    },
    {
      id: 3,
      title: 'Condiciones Laborales',
      subtitle: 'Condiciones de trabajo',
      fields: ['modalidad', 'tipoHorario', 'tipoContrato', 'disponibilidad', 'salario', 'idiomas'],
    },
    {
      id: 4,
      title: 'Tecnologías y Herramientas',
      subtitle: 'Requisitos técnicos',
      fields: ['tecnologias'],
    },
    {
      id: 5,
      title: 'Factores Humanos',
      subtitle: 'Cultura organizacional',
      fields: ['trabajoEquipo', 'autonomia', 'relacionAutoridad', 'estiloComunicacion', 'motivacionPrincipal', 'estiloLiderazgo'],
    },
    {
      id: 6,
      title: 'Activación de Plaza',
      subtitle: 'Configuración final',
      fields: ['duracionActiva'],
    },
    {
      id: 7,
      title: 'Revisión Final',
      subtitle: 'Confirmación',
      fields: ['terminosAceptados'],
    },
  ];

  // Load saved data on component mount
  useEffect(() => {
    // If editing an existing plaza, load its data
    if (editPlazaId) {
      const existingPlaza = mockPlazasData.find(plaza => plaza.id === editPlazaId);
      if (existingPlaza) {
        // Remove metadata fields that aren't part of the form
        const { id, fechaCreacion, estado, fechaVencimiento, ...plazaFormData } = existingPlaza;
        setFormData(prev => ({ ...initialNuevaPlazaData, ...plazaFormData }));
        setIsEditMode(true);
        return;
      }
    }
    
    // Otherwise, load from localStorage if available
    const savedData = localStorage.getItem(NUEVA_PLAZA_STORAGE_KEY);
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData);
        setFormData(prev => ({ ...initialNuevaPlazaData, ...parsed }));
      } catch (error) {
        console.error('Failed to load saved form data:', error);
      }
    }
  }, [editPlazaId]);

  // Auto-save form data
  useEffect(() => {
    // Don't auto-save when in edit mode to avoid overwriting localStorage
    if (isEditMode) return;
    
    const timeoutId = setTimeout(() => {
      localStorage.setItem(NUEVA_PLAZA_STORAGE_KEY, JSON.stringify(formData));
    }, 1000);

    return () => clearTimeout(timeoutId);
  }, [formData, isEditMode]);

  const updateFormData = (updates: Partial<NuevaPlazaData>) => {
    setFormData(prev => ({ ...prev, ...updates }));
  };

  const handleFieldBlur = (fieldName: string) => {
    setTouchedFields(prev => new Set(prev).add(fieldName));
    
    const fieldValue = (formData as any)[fieldName];
    const fieldError = validateNuevaPlazaField(fieldName, fieldValue, formData, t);
    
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
    const newErrors: NuevaPlazaValidationErrors = {};
    
    touchedFields.forEach(fieldName => {
      const fieldValue = (formData as any)[fieldName];
      const fieldError = validateNuevaPlazaField(fieldName, fieldValue, formData, t);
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
      
      // Add conditional fields based on tipoHorario
      if (currentStep === 3) {
        if (formData.tipoHorario === 'tradicional') {
          newTouchedFields.add('diasLaborales');
          newTouchedFields.add('horaInicio');
          newTouchedFields.add('horaFin');
        } else if (formData.tipoHorario === 'personalizado') {
          newTouchedFields.add('horasPersonalizadas');
          newTouchedFields.add('periodoHoras');
        }
        
        // Add conditional field for temporal contract
        if (formData.tipoContrato === 'temporal') {
          newTouchedFields.add('duracionTemporal');
        }
      }
      
      setTouchedFields(newTouchedFields);

      const stepErrors: NuevaPlazaValidationErrors = {};
      newTouchedFields.forEach(fieldName => {
        const fieldValue = (formData as any)[fieldName];
        const fieldError = validateNuevaPlazaField(fieldName, fieldValue, formData, t);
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
    localStorage.setItem(NUEVA_PLAZA_STORAGE_KEY, JSON.stringify(formData));
    setIsLoading(false);
  };

  const handleSubmit = async () => {
    if (!validateCurrentStep()) {
      return;
    }

    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      if (isEditMode) {
        // Update existing plaza in mockPlazasData
        const plazaIndex = mockPlazasData.findIndex(plaza => plaza.id === editPlazaId);
        if (plazaIndex !== -1) {
          mockPlazasData[plazaIndex] = {
            ...mockPlazasData[plazaIndex],
            ...formData,
            // Keep original metadata
            id: editPlazaId!,
            fechaCreacion: mockPlazasData[plazaIndex].fechaCreacion,
            estado: formData.activarPlaza ? 'activa' : 'borrador'
          };
        }
      }
      
      setIsSubmitted(true);
      
      // Only remove localStorage data if not in edit mode
      if (!isEditMode) {
        localStorage.removeItem(NUEVA_PLAZA_STORAGE_KEY);
      }
    } catch (error) {
      console.error('Submission error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    const confirmMessage = isEditMode 
      ? '¿Está seguro de que desea descartar los cambios? Se perderán todas las modificaciones.'
      : '¿Está seguro de que desea restablecer el formulario? Se perderán todos los datos.';
      
    if (window.confirm(confirmMessage)) {
      if (isEditMode && editPlazaId) {
        // Reload original data
        const existingPlaza = mockPlazasData.find(plaza => plaza.id === editPlazaId);
        if (existingPlaza) {
          const { id, fechaCreacion, estado, fechaVencimiento, ...plazaFormData } = existingPlaza;
          setFormData({ ...initialNuevaPlazaData, ...plazaFormData });
        }
      } else {
        setFormData(initialNuevaPlazaData);
        localStorage.removeItem(NUEVA_PLAZA_STORAGE_KEY);
      }
      setFormData(initialNuevaPlazaData);
      setCurrentStep(1);
      setErrors({});
      setTouchedFields(new Set());
    }
  };

  // Handle step navigation from progress bar
  const handleStepClick = (step: number) => {
    // Add smooth transition effect
    setIsLoading(true);
    
    // Simulate a brief loading state for smooth transition
    setTimeout(() => {
      setCurrentStep(step);
      setIsLoading(false);
    }, 200);
  };

  // Handle edit section navigation from review page
  const handleEditSection = (step: number) => {
    setCurrentStep(step);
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
        return <NuevaPlazaStep1 {...commonProps} />;
      case 2:
        return <NuevaPlazaStep2 {...commonProps} />;
      case 3:
        return <NuevaPlazaStep3 {...commonProps} />;
      case 4:
        return <NuevaPlazaStep4 {...commonProps} />;
      case 5:
        return <NuevaPlazaStep5 {...commonProps} />;
      case 6:
        return <NuevaPlazaStep7 {...commonProps} />;
      case 7:
        return <NuevaPlazaStep8 {...commonProps} onEditSection={handleEditSection} />;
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
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            {isEditMode ? '¡Plaza Actualizada Exitosamente!' : '¡Plaza Creada Exitosamente!'}
          </h2>
          <p className="text-gray-600 mb-6">
            La plaza laboral ha sido {formData.activarPlaza ? 'publicada' : 'guardada como borrador'} correctamente.
          </p>
          <div className="space-y-3">
            <button
              onClick={() => window.location.reload()}
              className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors"
            >
              {isEditMode ? 'Editar Otra Plaza' : 'Crear Otra Plaza'}
            </button>
            <button
              onClick={onBack}
              className="w-full bg-gray-100 text-gray-700 py-3 px-4 rounded-lg hover:bg-gray-200 transition-colors"
            >
              Volver al Inicio
            </button>
          </div>
        </div>
      </div>
    );
  }

  const canProceed = isNuevaPlazaStepValid(currentStep, formData, t);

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
              <div className="flex items-center mb-2">
                <button
                  onClick={onBack}
                  className="mr-4 p-3 text-white bg-slate-800/90 hover:text-white hover:bg-slate-700/95 rounded-xl transition-all duration-300 backdrop-blur-sm border border-slate-600/50 shadow-lg hover:shadow-xl"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
                  {isEditMode ? 'Editar Plaza Laboral' : 'Nueva Plaza Laboral'}
                </h1>
              </div>
              <p className="text-gray-700 text-lg font-medium text-left ml-16">
                {isEditMode ? 'Modifique la información de la plaza en 7 pasos' : 'Complete la información de la nueva plaza en 7 pasos'}
              </p>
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
              onStepClick={handleStepClick}
            />

            <div className={`min-h-[500px] transition-all duration-300 ${isLoading ? 'opacity-50' : 'opacity-100'}`}>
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
              {isEditMode ? 'Descartar Cambios' : 'Restablecer Formulario'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};