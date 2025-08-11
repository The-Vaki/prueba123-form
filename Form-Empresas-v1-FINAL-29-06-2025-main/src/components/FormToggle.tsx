import React from 'react';
import { Building, FileText, Briefcase } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface FormToggleProps {
  activeForm: 'company' | 'new' | 'nueva-plaza' | 'nueva-plaza-form';
  onToggle: (form: 'company' | 'new' | 'nueva-plaza' | 'nueva-plaza-form') => void;
}

export const FormToggle: React.FC<FormToggleProps> = ({ activeForm, onToggle }) => {
  const { t, isRTL } = useLanguage();

  return (
    <div className={`fixed top-4 ${isRTL ? 'left-4' : 'right-4'} z-50`}>
      <div className="bg-white rounded-lg shadow-lg border border-gray-200 p-2 flex space-x-1">
        <button
          onClick={() => onToggle('company')}
          className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${
            activeForm === 'company'
              ? 'bg-blue-500 text-white shadow-sm'
              : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
          } ${isRTL ? 'space-x-reverse' : ''}`}
        >
          <Building size={16} className={isRTL ? 'ml-2' : 'mr-2'} />
          Company
        </button>
        <button
          onClick={() => onToggle('new')}
          className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${
            activeForm === 'new'
              ? 'bg-purple-500 text-white shadow-sm'
              : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
          } ${isRTL ? 'space-x-reverse' : ''}`}
        >
          <FileText size={16} className={isRTL ? 'ml-2' : 'mr-2'} />
          Project
        </button>
        <button
          onClick={() => onToggle('nueva-plaza')}
          className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${
            activeForm === 'nueva-plaza' || activeForm === 'nueva-plaza-form'
              ? 'bg-emerald-500 text-white shadow-sm'
              : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
          } ${isRTL ? 'space-x-reverse' : ''}`}
        >
          <Briefcase size={16} className={isRTL ? 'ml-2' : 'mr-2'} />
          Nueva Plaza
        </button>
      </div>
    </div>
  );
};