import React from 'react';
import { CompanyFormData, ValidationErrors } from '../../types';
import { TagSelector } from '../inputs/TagSelector';
import { useLanguage } from '../../contexts/LanguageContext';

interface BusinessClassificationProps {
  data: CompanyFormData;
  onChange: (data: Partial<CompanyFormData>) => void;
  errors: ValidationErrors;
  onFieldBlur: (fieldName: string) => void;
  onFieldFocus: (fieldName: string) => void;
  touchedFields: Set<string>;
}

export const BusinessClassification: React.FC<BusinessClassificationProps> = ({
  data,
  onChange,
  errors,
  onFieldBlur,
  onFieldFocus,
  touchedFields,
}) => {
  const { t } = useLanguage();

  const businessCategories = [
    'Tecnología', 'Salud', 'Finanzas', 'Educación', 'Comercio', 'Manufactura',
    'Consultoría', 'Marketing', 'Inmobiliario', 'Alimentos y Bebidas', 'Transporte',
    'Energía', 'Entretenimiento', 'Agricultura', 'Construcción', 'Servicios Legales',
    'Turismo', 'Telecomunicaciones', 'Seguros', 'Logística'
  ];

  const businessIndustries = [
    'B2B', 'B2C', 'SaaS', 'E-commerce', 'Fintech', 'Healthtech', 'Edtech',
    'Aplicaciones Móviles', 'Desarrollo Web', 'IA/ML', 'IoT', 'Blockchain', 'Ciberseguridad',
    'Servicios en la Nube', 'Análisis de Datos', 'Marketing Digital', 'Biotecnología',
    'Energías Renovables', 'Robótica', 'Realidad Virtual', 'Impresión 3D'
  ];

  const keywordSuggestions = [
    'Innovación', 'Transformación Digital', 'Sostenibilidad', 'Centrado en el Cliente',
    'Escalable', 'Nativo en la Nube', 'Basado en Datos', 'Ágil', 'Mobile-First',
    'API-First', 'Enfocado en Seguridad', 'Experiencia de Usuario', 'Rendimiento',
    'Automatización', 'Integración', 'Analítica', 'Calidad', 'Eficiencia'
  ];

  const shouldShowError = (fieldName: string) => {
    return touchedFields.has(fieldName) && errors[fieldName];
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">{t('steps.classification.heading')}</h2>
        <p className="text-gray-600">{t('steps.classification.description')}</p>
      </div>

      <div onBlur={() => onFieldBlur('businessCategory')} onFocus={() => onFieldFocus('businessCategory')}>
        <TagSelector
          label={`${t('steps.classification.categories')} * (${t('steps.classification.maxCategories')})`}
          selectedTags={data.businessCategory}
          availableTags={businessCategories}
          onChange={(tags) => onChange({ businessCategory: tags })}
          error={shouldShowError('businessCategory') ? errors.businessCategory : undefined}
          placeholder={t('steps.classification.placeholders.categories')}
        />
      </div>

      <div onBlur={() => onFieldBlur('businessIndustry')} onFocus={() => onFieldFocus('businessIndustry')}>
        <TagSelector
          label={`${t('steps.classification.industries')} * (${t('steps.classification.maxIndustries')})`}
          selectedTags={data.businessIndustry}
          availableTags={businessIndustries}
          onChange={(tags) => onChange({ businessIndustry: tags })}
          error={shouldShowError('businessIndustry') ? errors.businessIndustry : undefined}
          placeholder={t('steps.classification.placeholders.industries')}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {t('steps.classification.description_field')} *
        </label>
        <textarea
          value={data.description}
          onChange={(e) => onChange({ description: e.target.value })}
          onBlur={() => onFieldBlur('description')}
          onFocus={() => onFieldFocus('description')}
          rows={4}
          maxLength={500}
          className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none transition-colors ${
            shouldShowError('description') ? 'border-red-300' : 'border-gray-300'
          }`}
          placeholder={t('steps.classification.placeholders.description')}
        />
        <div className="flex justify-between items-center mt-1">
          {shouldShowError('description') && (
            <p className="text-sm text-red-600">{errors.description}</p>
          )}
          <p className="text-xs text-gray-500 ml-auto">
            {data.description.length}/500
          </p>
        </div>
      </div>

      <div onBlur={() => onFieldBlur('keywords')} onFocus={() => onFieldFocus('keywords')}>
        <TagSelector
          label={`${t('steps.classification.keywords')} (${t('steps.classification.maxKeywords')})`}
          selectedTags={data.keywords}
          availableTags={keywordSuggestions}
          onChange={(tags) => onChange({ keywords: tags })}
          error={shouldShowError('keywords') ? errors.keywords : undefined}
          placeholder={t('steps.classification.placeholders.keywords')}
        />
      </div>
    </div>
  );
};