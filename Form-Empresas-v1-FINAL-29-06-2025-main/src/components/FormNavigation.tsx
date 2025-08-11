import React from 'react';
import { ChevronLeft, ChevronRight, Save, Send } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface FormNavigationProps {
  currentStep: number;
  totalSteps: number;
  onPrevious: () => void;
  onNext: () => void;
  onSave: () => void;
  onSubmit: () => void;
  isLoading: boolean;
  canProceed: boolean;
}

export const FormNavigation: React.FC<FormNavigationProps> = ({
  currentStep,
  totalSteps,
  onPrevious,
  onNext,
  onSave,
  onSubmit,
  isLoading,
  canProceed,
}) => {
  const { t, isRTL } = useLanguage();

  return (
    <div className={`flex items-center justify-between pt-6 border-t border-gray-200 ${isRTL ? 'flex-row-reverse' : ''}`}>
      <div className={`flex space-x-3 ${isRTL ? 'space-x-reverse' : ''}`}>
        {currentStep > 1 && (
          <button
            type="button"
            onClick={onPrevious}
            className={`flex items-center px-6 py-3 text-sm font-semibold text-slate-800 bg-white/95 border-2 border-slate-400/60 rounded-xl hover:bg-white hover:border-slate-500 focus:outline-none focus:ring-4 focus:ring-blue-500/50 focus:ring-offset-2 transition-all duration-300 shadow-lg hover:shadow-xl backdrop-blur-sm ${isRTL ? 'flex-row-reverse' : ''}`}
          >
            {isRTL ? <ChevronRight size={16} className="ml-1" /> : <ChevronLeft size={16} className="mr-1" />}
            {t('common.previous')}
          </button>
        )}
        <button
          type="button"
          onClick={onSave}
          className={`flex items-center px-6 py-3 text-sm font-semibold text-slate-800 bg-white/95 border-2 border-slate-400/60 rounded-xl hover:bg-white hover:border-slate-500 focus:outline-none focus:ring-4 focus:ring-blue-500/50 focus:ring-offset-2 transition-all duration-300 shadow-lg hover:shadow-xl backdrop-blur-sm ${isRTL ? 'flex-row-reverse' : ''}`}
        >
          <Save size={16} className={isRTL ? 'ml-1' : 'mr-1'} />
          {t('common.save')}
        </button>
      </div>

      <div className={`flex space-x-3 ${isRTL ? 'space-x-reverse' : ''}`}>
        {currentStep < totalSteps ? (
          <button
            type="button"
            onClick={onNext}
            disabled={!canProceed || isLoading}
            className={`flex items-center px-8 py-3 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-700 rounded-xl hover:from-blue-700 hover:to-indigo-800 focus:outline-none focus:ring-4 focus:ring-blue-400/60 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-[1.02] backdrop-blur-sm ${isRTL ? 'flex-row-reverse' : ''}`}
          >
            {isLoading ? (
              <div className={`w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin ${isRTL ? 'ml-2' : 'mr-2'}`} />
            ) : (
              <>
                {t('common.next')}
                {isRTL ? <ChevronLeft size={18} className="mr-2" /> : <ChevronRight size={18} className="ml-2" />}
              </>
            )}
          </button>
        ) : (
          <button
            type="button"
            onClick={onSubmit}
            disabled={!canProceed || isLoading}
            className={`flex items-center px-8 py-3 text-sm font-semibold text-white bg-gradient-to-r from-emerald-600 to-teal-700 rounded-xl hover:from-emerald-700 hover:to-teal-800 focus:outline-none focus:ring-4 focus:ring-emerald-400/60 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-[1.02] backdrop-blur-sm ${isRTL ? 'flex-row-reverse' : ''}`}
          >
            {isLoading ? (
              <div className={`w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin ${isRTL ? 'ml-2' : 'mr-2'}`} />
            ) : (
              <>
                <Send size={18} className={isRTL ? 'ml-2' : 'mr-2'} />
                {t('common.submit')}
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
};