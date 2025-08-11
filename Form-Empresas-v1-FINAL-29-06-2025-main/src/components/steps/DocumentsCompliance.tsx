import React from 'react';
import { CompanyFormData, ValidationErrors } from '../../types';
import { FileUpload } from '../inputs/FileUpload';
import { useLanguage } from '../../contexts/LanguageContext';

interface DocumentsComplianceProps {
  data: CompanyFormData;
  onChange: (data: Partial<CompanyFormData>) => void;
  errors: ValidationErrors;
}

export const DocumentsCompliance: React.FC<DocumentsComplianceProps> = ({
  data,
  onChange,
  errors,
}) => {
  const { t } = useLanguage();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">{t('steps.documents.heading')}</h2>
        <p className="text-gray-600">{t('steps.documents.description')}</p>
      </div>

      <FileUpload
        label={t('steps.documents.upload')}
        files={data.documents}
        onChange={(files) => onChange({ documents: files })}
        accept=".pdf,.doc,.docx,.jpg,.png"
        multiple={true}
      />

      <div className="bg-gray-50 p-6 rounded-lg">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">{t('steps.documents.compliance')}</h3>
        
        <div className="space-y-4">
          <div className="flex items-start">
            <input
              type="checkbox"
              id="terms"
              checked={data.termsAccepted}
              onChange={(e) => onChange({ termsAccepted: e.target.checked })}
              className="mt-1 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
            <div className="ml-3">
              <label htmlFor="terms" className="text-sm font-medium text-gray-700">
                {t('steps.documents.terms')} *
              </label>
              <p className="text-xs text-gray-500 mt-1">
                {t('steps.documents.termsText')}
              </p>
              {errors.termsAccepted && (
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
              className="mt-1 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
            <div className="ml-3">
              <label htmlFor="privacy" className="text-sm font-medium text-gray-700">
                {t('steps.documents.privacy')} *
              </label>
              <p className="text-xs text-gray-500 mt-1">
                {t('steps.documents.privacyText')}
              </p>
              {errors.privacyAccepted && (
                <p className="mt-1 text-sm text-red-600">{errors.privacyAccepted}</p>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-blue-400" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-blue-800">
              {t('steps.documents.requirements.title')}
            </h3>
            <div className="mt-2 text-sm text-blue-700">
              <ul className="list-disc pl-5 space-y-1">
                {t('steps.documents.requirements.items', {}, { returnObjects: true }).map((item: string, index: number) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};