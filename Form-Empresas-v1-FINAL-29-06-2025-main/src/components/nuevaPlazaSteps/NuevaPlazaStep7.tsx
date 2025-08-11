import React from 'react';
import { NuevaPlazaData, NuevaPlazaValidationErrors } from '../../types/nuevaPlaza';
import { Play, Clock } from 'lucide-react';

interface NuevaPlazaStep7Props {
  data: NuevaPlazaData;
  onChange: (data: Partial<NuevaPlazaData>) => void;
  errors: NuevaPlazaValidationErrors;
  onFieldBlur: (fieldName: string) => void;
  onFieldFocus: (fieldName: string) => void;
  touchedFields: Set<string>;
}

export const NuevaPlazaStep7: React.FC<NuevaPlazaStep7Props> = ({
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

  const duracionOpciones = [
    { value: 15, label: '15 días' },
    { value: 30, label: '30 días' },
    { value: 60, label: '60 días' },
    { value: 90, label: '90 días' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">6. Activación de la Plaza</h2>
        <p className="text-gray-600">Configure cómo y cuándo se publicará la plaza laboral.</p>
      </div>

      <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-lg p-6">
        <div className="flex items-center mb-4">
          <Play className="h-5 w-5 text-green-600 mr-2" />
          <h3 className="text-lg font-semibold text-gray-900">Estado de Publicación</h3>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              ¿Activar plaza al finalizar? *
            </label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className="relative">
                <input
                  type="radio"
                  name="activar"
                  value="true"
                  checked={data.activarPlaza === true}
                  onChange={(e) => onChange({ activarPlaza: e.target.value === 'true' })}
                  className="sr-only"
                />
                <div className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                  data.activarPlaza === true 
                    ? 'border-green-500 bg-green-50' 
                    : 'border-gray-200 hover:border-gray-300'
                }`}>
                  <div className="font-medium text-gray-900">Sí - Publicar inmediatamente</div>
                  <div className="text-sm text-gray-600 mt-1">La plaza estará disponible para candidatos</div>
                </div>
              </label>

              <label className="relative">
                <input
                  type="radio"
                  name="activar"
                  value="false"
                  checked={data.activarPlaza === false}
                  onChange={(e) => onChange({ activarPlaza: e.target.value === 'true' })}
                  className="sr-only"
                />
                <div className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                  data.activarPlaza === false 
                    ? 'border-orange-500 bg-orange-50' 
                    : 'border-gray-200 hover:border-gray-300'
                }`}>
                  <div className="font-medium text-gray-900">No - Guardar como borrador</div>
                  <div className="text-sm text-gray-600 mt-1">Podrá activarla más tarde</div>
                </div>
              </label>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-6">
        <div className="flex items-center mb-4">
          <Clock className="h-5 w-5 text-blue-600 mr-2" />
          <h3 className="text-lg font-semibold text-gray-900">Duración de Publicación</h3>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Duración activa de la plaza (en días) *
          </label>
          <select
            value={data.duracionActiva}
            onChange={(e) => onChange({ duracionActiva: parseInt(e.target.value) })}
            onBlur={() => onFieldBlur('duracionActiva')}
            onFocus={() => onFieldFocus('duracionActiva')}
            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
              shouldShowError('duracionActiva') ? 'border-red-300' : 'border-gray-300'
            }`}
          >
            {duracionOpciones.map((opcion) => (
              <option key={opcion.value} value={opcion.value}>
                {opcion.label}
              </option>
            ))}
          </select>
          {shouldShowError('duracionActiva') && (
            <p className="mt-1 text-sm text-red-600">{errors.duracionActiva}</p>
          )}
          
          {data.duracionActiva && (
            <div className="mt-3 p-3 bg-white rounded-lg border border-gray-200">
              <p className="text-sm text-gray-700">
                <strong>Fecha de vencimiento estimada:</strong>{' '}
                {new Date(Date.now() + data.duracionActiva * 24 * 60 * 60 * 1000).toLocaleDateString('es-AR', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Resumen de Activación</h3>
        
        <div className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="font-medium text-gray-700">Estado inicial:</span>
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
              data.activarPlaza 
                ? 'bg-green-100 text-green-800' 
                : 'bg-orange-100 text-orange-800'
            }`}>
              {data.activarPlaza ? 'Activa' : 'Borrador'}
            </span>
          </div>
          
          <div className="flex justify-between">
            <span className="font-medium text-gray-700">Duración:</span>
            <span className="text-gray-900">{data.duracionActiva} días</span>
          </div>
          
          {data.activarPlaza && (
            <div className="flex justify-between">
              <span className="font-medium text-gray-700">Vencimiento:</span>
              <span className="text-gray-900">
                {new Date(Date.now() + data.duracionActiva * 24 * 60 * 60 * 1000).toLocaleDateString('es-AR')}
              </span>
            </div>
          )}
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
              Información sobre la Activación
            </h3>
            <div className="mt-2 text-sm text-blue-700">
              <p>
                • Las plazas activas aparecerán inmediatamente en el portal de empleos<br />
                • Los borradores pueden editarse y activarse posteriormente<br />
                • Recibirá notificaciones sobre postulaciones y vencimientos
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};