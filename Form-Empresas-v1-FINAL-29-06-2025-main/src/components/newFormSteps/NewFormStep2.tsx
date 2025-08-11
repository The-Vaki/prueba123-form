import React from 'react';
import { NewFormData, NewFormValidationErrors } from '../../types/newForm';
import { TagSelector } from '../inputs/TagSelector';

interface NewFormStep2Props {
  data: NewFormData;
  onChange: (data: Partial<NewFormData>) => void;
  errors: NewFormValidationErrors;
  onFieldBlur: (fieldName: string) => void;
  onFieldFocus: (fieldName: string) => void;
  touchedFields: Set<string>;
}

export const NewFormStep2: React.FC<NewFormStep2Props> = ({
  data,
  onChange,
  errors,
  onFieldBlur,
  onFieldFocus,
  touchedFields,
}) => {
  const availableTags = [
    'Urgent', 'Strategic', 'Innovation', 'Customer-Focused', 'Cost-Saving',
    'Revenue-Generating', 'Process-Improvement', 'Digital-Transformation',
    'Compliance', 'Research', 'Development', 'Marketing', 'Sales', 'Support'
  ];

  const shouldShowError = (fieldName: string) => {
    return touchedFields.has(fieldName) && errors[fieldName];
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Timeline & Tags</h2>
        <p className="text-gray-600">Set your project schedule and add relevant tags for better organization.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Priority Level *
          </label>
          <select
            value={data.priority}
            onChange={(e) => onChange({ priority: e.target.value as 'low' | 'medium' | 'high' })}
            onBlur={() => onFieldBlur('priority')}
            onFocus={() => onFieldFocus('priority')}
            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
              shouldShowError('priority') ? 'border-red-300' : 'border-gray-300'
            }`}
          >
            <option value="low">🟢 Low Priority</option>
            <option value="medium">🟡 Medium Priority</option>
            <option value="high">🔴 High Priority</option>
          </select>
          {shouldShowError('priority') && (
            <p className="mt-1 text-sm text-red-600">{errors.priority}</p>
          )}
        </div>

        <div onBlur={() => onFieldBlur('tags')} onFocus={() => onFieldFocus('tags')}>
          <TagSelector
            label="Project Tags * (max 5)"
            selectedTags={data.tags}
            availableTags={availableTags}
            onChange={(tags) => onChange({ tags })}
            error={shouldShowError('tags') ? errors.tags : undefined}
            placeholder="Select relevant tags..."
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Start Date *
          </label>
          <input
            type="date"
            value={data.startDate}
            onChange={(e) => onChange({ startDate: e.target.value })}
            onBlur={() => onFieldBlur('startDate')}
            onFocus={() => onFieldFocus('startDate')}
            min={new Date().toISOString().split('T')[0]}
            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
              shouldShowError('startDate') ? 'border-red-300' : 'border-gray-300'
            }`}
          />
          {shouldShowError('startDate') && (
            <p className="mt-1 text-sm text-red-600">{errors.startDate}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            End Date *
          </label>
          <input
            type="date"
            value={data.endDate}
            onChange={(e) => onChange({ endDate: e.target.value })}
            onBlur={() => onFieldBlur('endDate')}
            onFocus={() => onFieldFocus('endDate')}
            min={data.startDate || new Date().toISOString().split('T')[0]}
            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
              shouldShowError('endDate') ? 'border-red-300' : 'border-gray-300'
            }`}
          />
          {shouldShowError('endDate') && (
            <p className="mt-1 text-sm text-red-600">{errors.endDate}</p>
          )}
        </div>
      </div>

      <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          ⏰ Timeline Planning
        </h3>
        <p className="text-gray-700">
          Set realistic timelines and use tags to help categorize and filter your projects effectively.
        </p>
      </div>
    </div>
  );
};