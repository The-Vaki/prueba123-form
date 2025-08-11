import React from 'react';
import { NewFormData, NewFormValidationErrors } from '../../types/newForm';
import { Calendar, User, DollarSign, Tag, AlertCircle } from 'lucide-react';

interface NewFormStep4Props {
  data: NewFormData;
  onChange: (data: Partial<NewFormData>) => void;
  errors: NewFormValidationErrors;
  onFieldBlur: (fieldName: string) => void;
  onFieldFocus: (fieldName: string) => void;
  touchedFields: Set<string>;
}

export const NewFormStep4: React.FC<NewFormStep4Props> = ({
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

  const formatDate = (dateString: string) => {
    if (!dateString) return 'Not set';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-blue-100 text-blue-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'draft': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Review & Submit</h2>
        <p className="text-gray-600">Please review all information before submitting your project.</p>
      </div>

      <div className="space-y-6">
        {/* Basic Information */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center mb-4">
            <Tag className="h-5 w-5 text-blue-600 mr-2" />
            <h3 className="text-lg font-semibold text-gray-900">Basic Information</h3>
          </div>
          <div className="space-y-3 text-sm">
            <div>
              <span className="font-medium text-gray-700">Project Title:</span>
              <p className="text-gray-900 mt-1">{data.title}</p>
            </div>
            <div>
              <span className="font-medium text-gray-700">Description:</span>
              <p className="text-gray-900 mt-1">{data.description}</p>
            </div>
            <div>
              <span className="font-medium text-gray-700">Category:</span>
              <p className="text-gray-900 mt-1">{data.category}</p>
            </div>
          </div>
        </div>

        {/* Timeline & Priority */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center mb-4">
            <Calendar className="h-5 w-5 text-blue-600 mr-2" />
            <h3 className="text-lg font-semibold text-gray-900">Timeline & Priority</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <span className="font-medium text-gray-700">Priority:</span>
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium mt-1 ${getPriorityColor(data.priority)}`}>
                {data.priority.charAt(0).toUpperCase() + data.priority.slice(1)}
              </span>
            </div>
            <div>
              <span className="font-medium text-gray-700">Status:</span>
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium mt-1 ${getStatusColor(data.status)}`}>
                {data.status.charAt(0).toUpperCase() + data.status.slice(1)}
              </span>
            </div>
            <div>
              <span className="font-medium text-gray-700">Start Date:</span>
              <p className="text-gray-900 mt-1">{formatDate(data.startDate)}</p>
            </div>
            <div>
              <span className="font-medium text-gray-700">End Date:</span>
              <p className="text-gray-900 mt-1">{formatDate(data.endDate)}</p>
            </div>
          </div>
          {data.tags.length > 0 && (
            <div className="mt-4">
              <span className="font-medium text-gray-700">Tags:</span>
              <div className="flex flex-wrap gap-2 mt-1">
                {data.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Assignment & Budget */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center mb-4">
            <User className="h-5 w-5 text-blue-600 mr-2" />
            <h3 className="text-lg font-semibold text-gray-900">Assignment & Budget</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <span className="font-medium text-gray-700">Assigned To:</span>
              <p className="text-gray-900 mt-1">{data.assignedTo}</p>
            </div>
            <div>
              <span className="font-medium text-gray-700">Budget:</span>
              <p className="text-gray-900 mt-1">{formatBudget(data.budget)}</p>
            </div>
            <div className="md:col-span-2">
              <span className="font-medium text-gray-700">Visibility:</span>
              <p className="text-gray-900 mt-1">{data.isPublic ? 'Public' : 'Private'}</p>
            </div>
          </div>
          {data.notes && (
            <div className="mt-4">
              <span className="font-medium text-gray-700">Additional Notes:</span>
              <p className="text-gray-900 mt-1">{data.notes}</p>
            </div>
          )}
        </div>
      </div>

      {/* Terms and Conditions */}
      <div className="bg-gray-50 p-6 rounded-lg">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Terms and Conditions</h3>
        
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
              I accept the Terms and Conditions *
            </label>
            <p className="text-xs text-gray-500 mt-1">
              By checking this box, you agree to our Terms of Service and acknowledge that you have read and understood our terms.
            </p>
            {shouldShowError('termsAccepted') && (
              <p className="mt-1 text-sm text-red-600">{errors.termsAccepted}</p>
            )}
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          🚀 Ready to Submit!
        </h3>
        <p className="text-gray-700">
          Your project form is complete and ready for submission. Once submitted, you'll receive a confirmation and the project will be created in the system.
        </p>
      </div>
    </div>
  );
};