import React from 'react';
import { NewFormData, NewFormValidationErrors } from '../../types/newForm';

interface NewFormStep1Props {
  data: NewFormData;
  onChange: (data: Partial<NewFormData>) => void;
  errors: NewFormValidationErrors;
  onFieldBlur: (fieldName: string) => void;
  onFieldFocus: (fieldName: string) => void;
  touchedFields: Set<string>;
}

export const NewFormStep1: React.FC<NewFormStep1Props> = ({
  data,
  onChange,
  errors,
  onFieldBlur,
  onFieldFocus,
  touchedFields,
}) => {
  const categories = [
    'Technology',
    'Marketing',
    'Finance',
    'Operations',
    'Human Resources',
    'Research & Development',
    'Customer Service',
    'Sales',
  ];

  const shouldShowError = (fieldName: string) => {
    return touchedFields.has(fieldName) && errors[fieldName];
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Basic Information</h2>
        <p className="text-gray-600">Let's start with the essential details about your project.</p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Project Title *
          </label>
          <input
            type="text"
            value={data.title}
            onChange={(e) => onChange({ title: e.target.value })}
            onBlur={() => onFieldBlur('title')}
            onFocus={() => onFieldFocus('title')}
            maxLength={100}
            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
              shouldShowError('title') ? 'border-red-300' : 'border-gray-300'
            }`}
            placeholder="Enter your project title"
          />
          {shouldShowError('title') && (
            <p className="mt-1 text-sm text-red-600">{errors.title}</p>
          )}
          <p className="mt-1 text-xs text-gray-500">{data.title.length}/100</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Project Description *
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
            placeholder="Describe your project goals, objectives, and key deliverables..."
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

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Category *
          </label>
          <select
            value={data.category}
            onChange={(e) => onChange({ category: e.target.value })}
            onBlur={() => onFieldBlur('category')}
            onFocus={() => onFieldFocus('category')}
            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
              shouldShowError('category') ? 'border-red-300' : 'border-gray-300'
            }`}
          >
            <option value="">Select a category</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          {shouldShowError('category') && (
            <p className="mt-1 text-sm text-red-600">{errors.category}</p>
          )}
        </div>
      </div>

      <div className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          📋 Getting Started
        </h3>
        <p className="text-gray-700">
          Provide clear and detailed information to help stakeholders understand your project scope and objectives.
        </p>
      </div>
    </div>
  );
};