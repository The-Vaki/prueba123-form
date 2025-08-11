import React from 'react';
import { Check } from 'lucide-react';

interface ProgressBarProps {
  currentStep: number;
  totalSteps: number;
  steps: { title: string; subtitle: string }[];
  onStepClick?: (step: number) => void;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ 
  currentStep, 
  totalSteps, 
  steps, 
  onStepClick 
}) => {
  const handleStepClick = (stepNumber: number) => {
    if (onStepClick) {
      onStepClick(stepNumber);
    }
  };

  return (
    <div className="w-full mb-8">
      <div className="flex items-center justify-between mb-4">
        {steps.map((step, index) => {
          const stepNumber = index + 1;
          const isCompleted = stepNumber < currentStep;
          const isCurrent = stepNumber === currentStep;
          const isClickable = onStepClick !== undefined;
          
          return (
            <div key={stepNumber} className="flex items-center">
              <div className="flex flex-col items-center">
                <button
                  onClick={() => handleStepClick(stepNumber)}
                  disabled={!isClickable}
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-all duration-300 transform ${
                    isCompleted
                      ? 'bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-xl hover:from-emerald-600 hover:to-emerald-700 hover:scale-110'
                      : isCurrent
                      ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-xl ring-4 ring-blue-200/50 hover:from-blue-600 hover:to-indigo-700 hover:scale-110'
                      : 'bg-white border-2 border-slate-300 text-slate-500 hover:bg-slate-50 hover:border-slate-400 hover:scale-105 shadow-lg'
                  } ${
                    isClickable 
                      ? 'cursor-pointer hover:shadow-2xl focus:outline-none focus:ring-4 focus:ring-offset-2 focus:ring-blue-500/50' 
                      : 'cursor-default'
                  }`}
                  title={isClickable ? `Ir a: ${step.title}` : step.title}
                >
                  {isCompleted ? <Check size={16} /> : stepNumber}
                </button>
                <button
                  onClick={() => handleStepClick(stepNumber)}
                  disabled={!isClickable}
                  className={`mt-2 text-center transition-all duration-200 ${
                    isClickable ? 'cursor-pointer hover:scale-105' : 'cursor-default'
                  }`}
                  title={isClickable ? `Ir a: ${step.title}` : step.title}
                >
                  <div className={`text-xs font-medium transition-colors duration-200 ${
                    isCurrent 
                      ? 'text-blue-700 font-semibold' 
                      : isCompleted 
                      ? 'text-emerald-700 hover:text-emerald-800 font-semibold' 
                      : 'text-slate-600 hover:text-slate-800 font-medium'
                  }`}>
                    {step.title}
                  </div>
                </button>
              </div>
              {stepNumber < totalSteps && (
                <div
                  className={`flex-1 h-0.5 mx-4 transition-all duration-300 ${
                    isCompleted ? 'bg-gradient-to-r from-emerald-500 to-emerald-600 shadow-sm' : 'bg-slate-300'
                  }`}
                  style={{ minWidth: '40px' }}
                />
              )}
            </div>
          );
        })}
      </div>
      <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden shadow-inner">
        <div
          className="bg-gradient-to-r from-blue-500 via-indigo-600 to-purple-600 h-3 rounded-full transition-all duration-700 ease-out shadow-lg"
          style={{ width: `${((currentStep - 1) / (totalSteps - 1)) * 100}%` }}
        />
      </div>
    </div>
  );
};