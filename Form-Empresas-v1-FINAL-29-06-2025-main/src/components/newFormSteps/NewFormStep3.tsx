import React from 'react';
import { NewFormData, NewFormValidationErrors } from '../../types/newForm';
import { Slider } from '../inputs/Slider';

interface NewFormStep3Props {
  data: NewFormData;
  onChange: (data: Partial<NewFormData>) => void;
  errors: NewFormValidationErrors;
  onFieldBlur: (fieldName: string) => void;
  onFieldFocus: (fieldName: string) => void;
  touchedFields: Set<string>;
}

export const NewFormStep3: React.FC<NewFormStep3Props> = ({
  data,
  onChange,
  errors,
  onFieldBlur,
  onFieldFocus,
  touchedFields,
}) => {
  const shouldShowError = (fieldName: string) => {
    return touchedFields.has(fieldName) && errors[fieldName];
  };

  const formatBudget = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Assignment & Budget</h2>
        <p className="text-gray-600">Define project resources and assign responsibility.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Assigned To (Email) *
          </label>
          <input
            type="email"
            value={data.assignedTo}
            onChange={(e) => onChange({ assignedTo: e.target.value })}
            onBlur={() => onFieldBlur('assignedTo')}
            onFocus={() => onFieldFocus('assignedTo')}
            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
              shouldShowError('assignedTo') ? 'border-red-300' : 'border-gray-300'
            }`}
            placeholder="project.manager@company.com"
          />
          {shouldShowError('assignedTo') && (
            <p className="mt-1 text-sm text-red-600">{errors.assignedTo}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Project Status *
          </label>
          <select
            value={data.status}
            onChange={(e) => onChange({ status: e.target.value as 'draft' | 'active' | 'completed' })}
            onBlur={() => onFieldBlur('status')}
            onFocus={() => onFieldFocus('status')}
            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
              shouldShowError('status') ? 'border-red-300' : 'border-gray-300'
            }`}
          >
            <option value="draft">📝 Draft</option>
            <option value="active">🚀 Active</option>
            <option value="completed">✅ Completed</option>
          </select>
          {shouldShowError('status') && (
            <p className="mt-1 text-sm text-red-600">{errors.status}</p>
          )}
        </div>
      </div>

      <div>
        <Slider
          label="Project Budget"
          value={data.budget}
          onChange={(value) => onChange({ budget: value })}
          min={0}
          max={1000000}
          step={1000}
          formatValue={formatBudget}
          error={shouldShowError('budget') ? errors.budget : undefined}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Additional Notes
        </label>
        <textarea
          value={data.notes}
          onChange={(e) => onChange({ notes: e.target.value })}
          rows={4}
          maxLength={1000}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none transition-colors"
          placeholder="Add any additional notes, requirements, or special considerations..."
        />
        <p className="mt-1 text-xs text-gray-500">{data.notes.length}/1000</p>
      </div>

      <div className="flex items-start">
        <input
          type="checkbox"
          id="isPublic"
          checked={data.isPublic}
          onChange={(e) => onChange({ isPublic: e.target.checked })}
          className="mt-1 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
        />
        <div className="ml-3">
          <label htmlFor="isPublic" className="text-sm font-medium text-gray-700">
            Make this project publicly visible
          </label>
          <p className="text-xs text-gray-500 mt-1">
            Public projects can be viewed by all team members and stakeholders.
          </p>
        </div>
      </div>

      <div className="bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          💼 Resource Planning
        </h3>
        <p className="text-gray-700">
          Assign clear ownership and set appropriate budgets to ensure project success and accountability.
        </p>
      </div>
    </div>
  );
};