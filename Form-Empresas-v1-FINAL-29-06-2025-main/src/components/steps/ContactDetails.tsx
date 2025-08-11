import React from 'react';
import { CompanyFormData, ValidationErrors } from '../../types';
import { useLanguage } from '../../contexts/LanguageContext';

interface ContactDetailsProps {
  data: CompanyFormData;
  onChange: (data: Partial<CompanyFormData>) => void;
  errors: ValidationErrors;
  onFieldBlur: (fieldName: string) => void;
  onFieldFocus: (fieldName: string) => void;
  touchedFields: Set<string>;
}

export const ContactDetails: React.FC<ContactDetailsProps> = ({
  data,
  onChange,
  errors,
  onFieldBlur,
  onFieldFocus,
  touchedFields,
}) => {
  const { t } = useLanguage();

  const argentineProvinces = [
    'Buenos Aires',
    'Catamarca',
    'Chaco',
    'Chubut',
    'Córdoba',
    'Corrientes',
    'Entre Ríos',
    'Formosa',
    'Jujuy',
    'La Pampa',
    'La Rioja',
    'Mendoza',
    'Misiones',
    'Neuquén',
    'Río Negro',
    'Salta',
    'San Juan',
    'San Luis',
    'Santa Cruz',
    'Santa Fe',
    'Santiago del Estero',
    'Tierra del Fuego',
    'Tucumán',
    'Ciudad Autónoma de Buenos Aires'
  ];

  const formatPhone = (value: string) => {
    const cleaned = value.replace(/\D/g, '');
    if (cleaned.length <= 2) return `+${cleaned}`;
    if (cleaned.length <= 5) return `+${cleaned.slice(0, 2)}-${cleaned.slice(2)}`;
    return `+${cleaned.slice(0, 2)}-${cleaned.slice(2, 5)}-${cleaned.slice(5, 12)}`;
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhone(e.target.value);
    onChange({ phoneNumber: formatted });
  };

  const shouldShowError = (fieldName: string) => {
    return touchedFields.has(fieldName) && errors[fieldName];
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">{t('steps.contact.heading')}</h2>
        <p className="text-gray-600">{t('steps.contact.description')}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('steps.contact.businessEmail')} *
          </label>
          <input
            type="email"
            value={data.businessEmail}
            onChange={(e) => onChange({ businessEmail: e.target.value })}
            onBlur={() => onFieldBlur('businessEmail')}
            onFocus={() => onFieldFocus('businessEmail')}
            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
              shouldShowError('businessEmail') ? 'border-red-300' : 'border-gray-300'
            }`}
            placeholder={t('steps.contact.placeholders.businessEmail')}
          />
          {shouldShowError('businessEmail') && (
            <p className="mt-1 text-sm text-red-600">{errors.businessEmail}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('steps.contact.phoneNumber')} *
          </label>
          <input
            type="tel"
            value={data.phoneNumber}
            onChange={handlePhoneChange}
            onBlur={() => onFieldBlur('phoneNumber')}
            onFocus={() => onFieldFocus('phoneNumber')}
            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
              shouldShowError('phoneNumber') ? 'border-red-300' : 'border-gray-300'
            }`}
            placeholder={t('steps.contact.placeholders.phoneNumber')}
          />
          {shouldShowError('phoneNumber') && (
            <p className="mt-1 text-sm text-red-600">{errors.phoneNumber}</p>
          )}
          <p className="mt-1 text-xs text-gray-500">{t('steps.contact.phoneFormat')}</p>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">{t('steps.contact.address')}</h3>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t('steps.contact.street')} *
            </label>
            <input
              type="text"
              value={data.address}
              onChange={(e) => onChange({ address: e.target.value })}
              onBlur={() => onFieldBlur('address')}
              onFocus={() => onFieldFocus('address')}
              maxLength={200}
              className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                shouldShowError('address') ? 'border-red-300' : 'border-gray-300'
              }`}
              placeholder={t('steps.contact.placeholders.street')}
            />
            {shouldShowError('address') && (
              <p className="mt-1 text-sm text-red-600">{errors.address}</p>
            )}
            <p className="mt-1 text-xs text-gray-500">{data.address.length}/200</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t('steps.contact.city')} *
              </label>
              <input
                type="text"
                value={data.city}
                onChange={(e) => onChange({ city: e.target.value })}
                onBlur={() => onFieldBlur('city')}
                onFocus={() => onFieldFocus('city')}
                maxLength={100}
                className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                  shouldShowError('city') ? 'border-red-300' : 'border-gray-300'
                }`}
                placeholder={t('steps.contact.placeholders.city')}
              />
              {shouldShowError('city') && (
                <p className="mt-1 text-sm text-red-600">{errors.city}</p>
              )}
              <p className="mt-1 text-xs text-gray-500">{data.city.length}/100</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t('steps.contact.state')} *
              </label>
              <select
                value={data.state}
                onChange={(e) => onChange({ state: e.target.value })}
                onBlur={() => onFieldBlur('state')}
                onFocus={() => onFieldFocus('state')}
                className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                  shouldShowError('state') ? 'border-red-300' : 'border-gray-300'
                }`}
              >
                <option value="">{t('steps.contact.placeholders.state')}</option>
                {argentineProvinces.map((province) => (
                  <option key={province} value={province}>
                    {province}
                  </option>
                ))}
              </select>
              {shouldShowError('state') && (
                <p className="mt-1 text-sm text-red-600">{errors.state}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t('steps.contact.postalCode')} *
              </label>
              <input
                type="text"
                value={data.postalCode}
                onChange={(e) => onChange({ postalCode: e.target.value })}
                onBlur={() => onFieldBlur('postalCode')}
                onFocus={() => onFieldFocus('postalCode')}
                maxLength={10}
                className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                  shouldShowError('postalCode') ? 'border-red-300' : 'border-gray-300'
                }`}
                placeholder={t('steps.contact.placeholders.postalCode')}
              />
              {shouldShowError('postalCode') && (
                <p className="mt-1 text-sm text-red-600">{errors.postalCode}</p>
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t('steps.contact.country')}
            </label>
            <select
              value={data.country}
              onChange={(e) => onChange({ country: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
            >
              <option value="Argentina">Argentina</option>
              <option value="Chile">Chile</option>
              <option value="Uruguay">Uruguay</option>
              <option value="Paraguay">Paraguay</option>
              <option value="Bolivia">Bolivia</option>
              <option value="Brasil">Brasil</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};