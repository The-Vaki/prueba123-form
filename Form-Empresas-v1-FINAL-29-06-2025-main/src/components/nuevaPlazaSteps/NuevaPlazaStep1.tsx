import React from 'react';
import { NuevaPlazaData, NuevaPlazaValidationErrors } from '../../types/nuevaPlaza';
import { Building } from 'lucide-react';
import { empresasRegistradas } from '../../data/mockPlazasData';

interface NuevaPlazaStep1Props {
  data: NuevaPlazaData;
  onChange: (data: Partial<NuevaPlazaData>) => void;
  errors: NuevaPlazaValidationErrors;
  onFieldBlur: (fieldName: string) => void;
  onFieldFocus: (fieldName: string) => void;
  touchedFields: Set<string>;
}

export const NuevaPlazaStep1: React.FC<NuevaPlazaStep1Props> = ({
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

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">1. Seleccionar Empresa</h2>
        <p className="text-gray-600">Seleccione la empresa para la cual desea crear la nueva plaza laboral.</p>
      </div>

      <div className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-lg p-6">
        <div className="flex items-center mb-4">
          <Building className="h-6 w-6 text-blue-600 mr-3" />
          <h3 className="text-lg font-semibold text-gray-900">Empresa Registrada</h3>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Selecciona una empresa *
          </label>
          <select
            value={data.empresa}
            onChange={(e) => onChange({ empresa: e.target.value })}
            onBlur={() => onFieldBlur('empresa')}
            onFocus={() => onFieldFocus('empresa')}
            className={`w-full px-3 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
              shouldShowError('empresa') ? 'border-red-300' : 'border-gray-300'
            }`}
          >
            <option value="" disabled>Selecciona una empresa</option>
            {empresasRegistradas.map((empresa) => (
              <option key={empresa.id} value={empresa.id}>
                {empresa.nombre} - CUIT: {empresa.cuit}
              </option>
            ))}
          </select>
          {shouldShowError('empresa') && (
            <p className="mt-1 text-sm text-red-600">{errors.empresa}</p>
          )}
        </div>

        {data.empresa && (
          <div className="mt-4 p-4 bg-white rounded-lg border border-gray-200">
            <h4 className="font-medium text-gray-900 mb-2">Empresa Seleccionada:</h4>
            {(() => {
              const empresaSeleccionada = empresasRegistradas.find(e => e.id === data.empresa);
              return empresaSeleccionada ? (
                <div className="text-sm text-gray-700">
                  <p><strong>Nombre:</strong> {empresaSeleccionada.nombre}</p>
                  <p><strong>CUIT:</strong> {empresaSeleccionada.cuit}</p>
                </div>
              ) : null;
            })()}
          </div>
        )}
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
        <div className="flex">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-amber-400" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-amber-800">
              Información Importante
            </h3>
            <div className="mt-2 text-sm text-amber-700">
              <p>
                Solo se muestran las empresas que están registradas en el sistema y tienen permisos activos para crear plazas laborales.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};