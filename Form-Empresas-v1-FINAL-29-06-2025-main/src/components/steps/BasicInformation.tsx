import React from 'react';
import { CompanyFormData, ValidationErrors } from '../../types';
import { useLanguage } from '../../contexts/LanguageContext';

interface BasicInformationProps {
  data: CompanyFormData;
  onChange: (data: Partial<CompanyFormData>) => void;
  errors: ValidationErrors;
  onFieldBlur: (fieldName: string) => void;
  onFieldFocus: (fieldName: string) => void;
  touchedFields: Set<string>;
}

export const BasicInformation: React.FC<BasicInformationProps> = ({
  data,
  onChange,
  errors,
  onFieldBlur,
  onFieldFocus,
  touchedFields,
}) => {
  const { t } = useLanguage();

  const formatCUIT = (value: string) => {
    const cleaned = value.replace(/\D/g, '');
    if (cleaned.length <= 2) return cleaned;
    if (cleaned.length <= 10) return `${cleaned.slice(0, 2)}-${cleaned.slice(2)}`;
    return `${cleaned.slice(0, 2)}-${cleaned.slice(2, 10)}-${cleaned.slice(10, 11)}`;
  };

  const handleCUITChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCUIT(e.target.value);
    onChange({ cuit: formatted });
  };

  const shouldShowError = (fieldName: string) => {
    return touchedFields.has(fieldName) && errors[fieldName];
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">{t('steps.basic.heading')}</h2>
        <p className="text-gray-600">{t('steps.basic.description')}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('steps.basic.companyName')} *
          </label>
          <input
            type="text"
            value={data.companyName}
            onChange={(e) => onChange({ companyName: e.target.value })}
            onBlur={() => onFieldBlur('companyName')}
            onFocus={() => onFieldFocus('companyName')}
            maxLength={100}
            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
              shouldShowError('companyName') ? 'border-red-300' : 'border-gray-300'
            }`}
            placeholder={t('steps.basic.placeholders.companyName')}
          />
          {shouldShowError('companyName') && (
            <p className="mt-1 text-sm text-red-600">{errors.companyName}</p>
          )}
          <p className="mt-1 text-xs text-gray-500">{data.companyName.length}/100</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('steps.basic.cuit')} *
          </label>
          <input
            type="text"
            value={data.cuit}
            onChange={handleCUITChange}
            onBlur={() => onFieldBlur('cuit')}
            onFocus={() => onFieldFocus('cuit')}
            maxLength={13}
            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
              shouldShowError('cuit') ? 'border-red-300' : 'border-gray-300'
            }`}
            placeholder={t('steps.basic.placeholders.cuit')}
          />
          {shouldShowError('cuit') && (
            <p className="mt-1 text-sm text-red-600">{errors.cuit}</p>
          )}
          <p className="mt-1 text-xs text-gray-500">{t('steps.basic.cuitFormat')}</p>
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('steps.basic.legalName')} *
          </label>
          <input
            type="text"
            value={data.legalName}
            onChange={(e) => onChange({ legalName: e.target.value })}
            onBlur={() => onFieldBlur('legalName')}
            onFocus={() => onFieldFocus('legalName')}
            maxLength={150}
            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
              shouldShowError('legalName') ? 'border-red-300' : 'border-gray-300'
            }`}
            placeholder={t('steps.basic.placeholders.legalName')}
          />
          {shouldShowError('legalName') && (
            <p className="mt-1 text-sm text-red-600">{errors.legalName}</p>
          )}
          <p className="mt-1 text-xs text-gray-500">{data.legalName.length}/150</p>
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('steps.basic.website')} ({t('common.optional')})
          </label>
          <input
            type="url"
            value={data.website}
            onChange={(e) => onChange({ website: e.target.value })}
            onBlur={() => onFieldBlur('website')}
            onFocus={() => onFieldFocus('website')}
            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
              shouldShowError('website') ? 'border-red-300' : 'border-gray-300'
            }`}
            placeholder={t('steps.basic.placeholders.website')}
          />
          {shouldShowError('website') && (
            <p className="mt-1 text-sm text-red-600">{errors.website}</p>
          )}
        </div>
      </div>
    </div>
  );
};