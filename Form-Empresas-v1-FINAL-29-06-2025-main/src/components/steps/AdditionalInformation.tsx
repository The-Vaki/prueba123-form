import React from 'react';
import { CompanyFormData, ValidationErrors } from '../../types';
import { PasswordInput } from '../inputs/PasswordInput';
import { Slider } from '../inputs/Slider';
import { useLanguage } from '../../contexts/LanguageContext';

interface AdditionalInformationProps {
  data: CompanyFormData;
  onChange: (data: Partial<CompanyFormData>) => void;
  errors: ValidationErrors;
}

export const AdditionalInformation: React.FC<AdditionalInformationProps> = ({
  data,
  onChange,
  errors,
}) => {
  const { t } = useLanguage();

  const formatEmployeeCount = (count: number) => {
    if (count === 1000) return '1000+';
    return count.toString();
  };

  const formatRevenue = (revenue: number) => {
    const ranges = t('steps.additional.revenueRanges', { returnObjects: true }) as string[];
    return ranges[revenue] || ranges[0];
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">{t('steps.additional.heading')}</h2>
        <p className="text-gray-600">{t('steps.additional.description')}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Slider
          label={t('steps.additional.employeeCount')}
          value={data.employeeCount}
          onChange={(value) => onChange({ employeeCount: value })}
          min={1}
          max={1000}
          step={1}
          formatValue={formatEmployeeCount}
        />

        <Slider
          label={t('steps.additional.revenueRange')}
          value={data.revenueRange}
          onChange={(value) => onChange({ revenueRange: value })}
          min={0}
          max={7}
          step={1}
          formatValue={formatRevenue}
        />
      </div>

      <div className="border-t border-gray-200 pt-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">{t('steps.additional.accountSetup')}</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <PasswordInput
            label={`${t('steps.additional.password')} *`}
            value={data.password}
            onChange={(value) => onChange({ password: value })}
            error={errors.password}
            showStrength={true}
            placeholder={t('steps.additional.placeholders.password')}
          />

          <PasswordInput
            label={`${t('steps.additional.confirmPassword')} *`}
            value={data.confirmPassword}
            onChange={(value) => onChange({ confirmPassword: value })}
            error={errors.confirmPassword}
            placeholder={t('steps.additional.placeholders.confirmPassword')}
          />
        </div>
      </div>

      <div className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          {t('steps.additional.almostThere')}
        </h3>
        <p className="text-gray-700">
          {t('steps.additional.almostThereText')}
        </p>
      </div>
    </div>
  );
};