import React from 'react';
import { CompanyFormData, ValidationErrors } from '../../types';
import { PasswordInput } from '../inputs/PasswordInput';
import { useLanguage } from '../../contexts/LanguageContext';

interface SecurityConfirmationProps {
  data: CompanyFormData;
  onChange: (data: Partial<CompanyFormData>) => void;
  errors: ValidationErrors;
  onFieldBlur: (fieldName: string) => void;
  onFieldFocus: (fieldName: string) => void;
  touchedFields: Set<string>;
}

export const SecurityConfirmation: React.FC<SecurityConfirmationProps> = ({
  data,
  onChange,
  errors,
  onFieldBlur,
  onFieldFocus,
  touchedFields,
}) => {
  const { t } = useLanguage();

  const shouldShowError = (fieldName: string) => {
    return touchedFields.has(fieldName) && errors[fieldName];
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">{t('steps.security.heading')}</h2>
        <p className="text-gray-600">{t('steps.security.description')}</p>
      </div>

      <div className="border-t border-gray-200 pt-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">{t('steps.security.accountSetup')}</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div onBlur={() => onFieldBlur('password')} onFocus={() => onFieldFocus('password')}>
            <PasswordInput
              label={`${t('steps.security.password')} *`}
              value={data.password}
              onChange={(value) => onChange({ password: value })}
              error={shouldShowError('password') ? errors.password : undefined}
              showStrength={true}
              placeholder={t('steps.security.placeholders.password')}
            />
          </div>

          <div onBlur={() => onFieldBlur('confirmPassword')} onFocus={() => onFieldFocus('confirmPassword')}>
            <PasswordInput
              label={`${t('steps.security.confirmPassword')} *`}
              value={data.confirmPassword}
              onChange={(value) => onChange({ confirmPassword: value })}
              error={shouldShowError('confirmPassword') ? errors.confirmPassword : undefined}
              placeholder={t('steps.security.placeholders.confirmPassword')}
            />
          </div>
        </div>

        <div className="mt-6 bg-gray-50 p-4 rounded-lg">
          <h4 className="text-sm font-medium text-gray-900 mb-2">{t('steps.security.passwordRequirements.title')}</h4>
          <ul className="text-sm text-gray-600 space-y-1">
            <li>• {t('steps.security.passwordRequirements.minLength')}</li>
            <li>• {t('steps.security.passwordRequirements.uppercase')}</li>
            <li>• {t('steps.security.passwordRequirements.lowercase')}</li>
            <li>• {t('steps.security.passwordRequirements.numbers')}</li>
            <li>• {t('steps.security.passwordRequirements.special')}</li>
          </ul>
        </div>
      </div>

      <div className="bg-gray-50 p-6 rounded-lg">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">{t('steps.security.compliance')}</h3>
        
        <div className="space-y-4">
          <div className="flex items-start">
            <input
              type="checkbox"
              id="terms"
              checked={data.termsAccepted}
              onChange={(e) => onChange({ termsAccepted: e.target.checked })}
              onBlur={() => onFieldBlur('termsAccepted')}
              onFocus={() => onFieldFocus('termsAccepted')}
              className="mt-1 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
            <div className="ml-3">
              <label htmlFor="terms" className="text-sm font-medium text-gray-700">
                {t('steps.security.terms')} *
              </label>
              <p className="text-xs text-gray-500 mt-1">
                {t('steps.security.termsText')}
              </p>
              {shouldShowError('termsAccepted') && (
                <p className="mt-1 text-sm text-red-600">{errors.termsAccepted}</p>
              )}
            </div>
          </div>

          <div className="flex items-start">
            <input
              type="checkbox"
              id="privacy"
              checked={data.privacyAccepted}
              onChange={(e) => onChange({ privacyAccepted: e.target.checked })}
              onBlur={() => onFieldBlur('privacyAccepted')}
              onFocus={() => onFieldFocus('privacyAccepted')}
              className="mt-1 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
            <div className="ml-3">
              <label htmlFor="privacy" className="text-sm font-medium text-gray-700">
                {t('steps.security.privacy')} *
              </label>
              <p className="text-xs text-gray-500 mt-1">
                {t('steps.security.privacyText')}
              </p>
              {shouldShowError('privacyAccepted') && (
                <p className="mt-1 text-sm text-red-600">{errors.privacyAccepted}</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};