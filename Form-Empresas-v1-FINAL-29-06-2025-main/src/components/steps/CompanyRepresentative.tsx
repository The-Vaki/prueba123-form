import React from 'react';
import { CompanyFormData, ValidationErrors } from '../../types';
import { useLanguage } from '../../contexts/LanguageContext';

interface CompanyRepresentativeProps {
  data: CompanyFormData;
  onChange: (data: Partial<CompanyFormData>) => void;
  errors: ValidationErrors;
  onFieldBlur: (fieldName: string) => void;
  onFieldFocus: (fieldName: string) => void;
  touchedFields: Set<string>;
}

export const CompanyRepresentative: React.FC<CompanyRepresentativeProps> = ({
  data,
  onChange,
  errors,
  onFieldBlur,
  onFieldFocus,
  touchedFields,
}) => {
  const { t } = useLanguage();

  const formatDNI = (value: string) => {
    const cleaned = value.replace(/\D/g, '');
    if (cleaned.length <= 2) return cleaned;
    if (cleaned.length <= 5) return `${cleaned.slice(0, 2)}.${cleaned.slice(2)}`;
    return `${cleaned.slice(0, 2)}.${cleaned.slice(2, 5)}.${cleaned.slice(5, 8)}`;
  };

  const formatPhone = (value: string) => {
    const cleaned = value.replace(/\D/g, '');
    if (cleaned.length <= 2) return `+${cleaned}`;
    if (cleaned.length <= 5) return `+${cleaned.slice(0, 2)}-${cleaned.slice(2)}`;
    return `+${cleaned.slice(0, 2)}-${cleaned.slice(2, 5)}-${cleaned.slice(5, 12)}`;
  };

  const handleDNIChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatDNI(e.target.value);
    onChange({ representativeId: formatted });
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhone(e.target.value);
    onChange({ representativePhone: formatted });
  };

  const shouldShowError = (fieldName: string) => {
    return touchedFields.has(fieldName) && errors[fieldName];
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">{t('steps.representative.heading')}</h2>
        <p className="text-gray-600">{t('steps.representative.description')}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('steps.representative.name')} *
          </label>
          <input
            type="text"
            value={data.representativeName}
            onChange={(e) => onChange({ representativeName: e.target.value })}
            onBlur={() => onFieldBlur('representativeName')}
            onFocus={() => onFieldFocus('representativeName')}
            maxLength={150}
            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
              shouldShowError('representativeName') ? 'border-red-300' : 'border-gray-300'
            }`}
            placeholder={t('steps.representative.placeholders.name')}
          />
          {shouldShowError('representativeName') && (
            <p className="mt-1 text-sm text-red-600">{errors.representativeName}</p>
          )}
          <p className="mt-1 text-xs text-gray-500">{data.representativeName.length}/150</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('steps.representative.position')} *
          </label>
          <input
            type="text"
            value={data.representativePosition}
            onChange={(e) => onChange({ representativePosition: e.target.value })}
            onBlur={() => onFieldBlur('representativePosition')}
            onFocus={() => onFieldFocus('representativePosition')}
            maxLength={100}
            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
              shouldShowError('representativePosition') ? 'border-red-300' : 'border-gray-300'
            }`}
            placeholder={t('steps.representative.placeholders.position')}
          />
          {shouldShowError('representativePosition') && (
            <p className="mt-1 text-sm text-red-600">{errors.representativePosition}</p>
          )}
          <p className="mt-1 text-xs text-gray-500">{data.representativePosition.length}/100</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('steps.representative.dni')} *
          </label>
          <input
            type="text"
            value={data.representativeId}
            onChange={handleDNIChange}
            onBlur={() => onFieldBlur('representativeId')}
            onFocus={() => onFieldFocus('representativeId')}
            maxLength={10}
            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
              shouldShowError('representativeId') ? 'border-red-300' : 'border-gray-300'
            }`}
            placeholder={t('steps.representative.placeholders.dni')}
          />
          {shouldShowError('representativeId') && (
            <p className="mt-1 text-sm text-red-600">{errors.representativeId}</p>
          )}
          <p className="mt-1 text-xs text-gray-500">{t('steps.representative.dniFormat')}</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('steps.representative.email')} *
          </label>
          <input
            type="email"
            value={data.representativeEmail}
            onChange={(e) => onChange({ representativeEmail: e.target.value })}
            onBlur={() => onFieldBlur('representativeEmail')}
            onFocus={() => onFieldFocus('representativeEmail')}
            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
              shouldShowError('representativeEmail') ? 'border-red-300' : 'border-gray-300'
            }`}
            placeholder={t('steps.representative.placeholders.email')}
          />
          {shouldShowError('representativeEmail') && (
            <p className="mt-1 text-sm text-red-600">{errors.representativeEmail}</p>
          )}
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('steps.representative.phone')} *
          </label>
          <input
            type="tel"
            value={data.representativePhone}
            onChange={handlePhoneChange}
            onBlur={() => onFieldBlur('representativePhone')}
            onFocus={() => onFieldFocus('representativePhone')}
            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
              shouldShowError('representativePhone') ? 'border-red-300' : 'border-gray-300'
            }`}
            placeholder={t('steps.representative.placeholders.phone')}
          />
          {shouldShowError('representativePhone') && (
            <p className="mt-1 text-sm text-red-600">{errors.representativePhone}</p>
          )}
          <p className="mt-1 text-xs text-gray-500">{t('steps.representative.phoneFormat')}</p>
        </div>
      </div>
    </div>
  );
};