import React from 'react';
import { NuevaPlazaData, NuevaPlazaValidationErrors } from '../../types/nuevaPlaza';
import { FileText } from 'lucide-react';

interface NuevaPlazaStep2Props {
  data: NuevaPlazaData;
  onChange: (data: Partial<NuevaPlazaData>) => void;
  errors: NuevaPlazaValidationErrors;
  onFieldBlur: (fieldName: string) => void;
  onFieldFocus: (fieldName: string) => void;
  touchedFields: Set<string>;
}

export const NuevaPlazaStep2: React.FC<NuevaPlazaStep2Props> = ({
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

  const jerarquias = [
    'Trainee',
    'Junior',
    'Semi-Senior',
    'Senior',
    'Líder Técnico',
    'Arquitecto',
    'Gerente',
    'Director',
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">2. Descripción del Puesto</h2>
        <p className="text-gray-600">Defina los aspectos fundamentales del puesto de trabajo.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Nombre del Puesto *
          </label>
          <input
            type="text"
            value={data.nombrePuesto}
            onChange={(e) => onChange({ nombrePuesto: e.target.value })}
            onBlur={() => onFieldBlur('nombrePuesto')}
            onFocus={() => onFieldFocus('nombrePuesto')}
            maxLength={100}
            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
              shouldShowError('nombrePuesto') ? 'border-red-300' : 'border-gray-300'
            }`}
            placeholder="Ej: Backend Developer Mid-Level"
          />
          {shouldShowError('nombrePuesto') && (
            <p className="mt-1 text-sm text-red-600">{errors.nombrePuesto}</p>
          )}
          <p className="mt-1 text-xs text-gray-500">{data.nombrePuesto.length}/100</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Área / Departamento *
          </label>
          <input
            type="text"
            value={data.areaDepartamento}
            onChange={(e) => onChange({ areaDepartamento: e.target.value })}
            onBlur={() => onFieldBlur('areaDepartamento')}
            onFocus={() => onFieldFocus('areaDepartamento')}
            maxLength={100}
            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
              shouldShowError('areaDepartamento') ? 'border-red-300' : 'border-gray-300'
            }`}
            placeholder="Ej: IT, Recursos Humanos, Marketing"
          />
          {shouldShowError('areaDepartamento') && (
            <p className="mt-1 text-sm text-red-600">{errors.areaDepartamento}</p>
          )}
          <p className="mt-1 text-xs text-gray-500">{data.areaDepartamento.length}/100</p>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Jerarquía *
        </label>
        <select
          value={data.jerarquia}
          onChange={(e) => onChange({ jerarquia: e.target.value })}
          onBlur={() => onFieldBlur('jerarquia')}
          onFocus={() => onFieldFocus('jerarquia')}
          className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
            shouldShowError('jerarquia') ? 'border-red-300' : 'border-gray-300'
          }`}
        >
          <option value="">Seleccionar jerarquía</option>
          {jerarquias.map((jerarquia) => (
            <option key={jerarquia} value={jerarquia}>
              {jerarquia}
            </option>
          ))}
        </select>
        {shouldShowError('jerarquia') && (
          <p className="mt-1 text-sm text-red-600">{errors.jerarquia}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Descripción del Puesto *
        </label>
        <textarea
          value={data.descripcionLarga}
          onChange={(e) => onChange({ descripcionLarga: e.target.value })}
          onBlur={() => onFieldBlur('descripcionLarga')}
          onFocus={() => onFieldFocus('descripcionLarga')}
          rows={6}
          maxLength={1000}
          className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none transition-colors ${
            shouldShowError('descripcionLarga') ? 'border-red-300' : 'border-gray-300'
          }`}
          placeholder="Describa las responsabilidades principales, objetivos del puesto, y cualquier información relevante sobre las tareas a realizar..."
        />
        <div className="flex justify-between items-center mt-1">
          {shouldShowError('descripcionLarga') && (
            <p className="text-sm text-red-600">{errors.descripcionLarga}</p>
          )}
          <p className="text-xs text-gray-500 ml-auto">
            {data.descripcionLarga.length}/1000
          </p>
        </div>
      </div>

      <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 rounded-lg p-6">
        <div className="flex items-center mb-3">
          <FileText className="h-5 w-5 text-emerald-600 mr-2" />
          <h3 className="text-lg font-semibold text-gray-900">
            Consejos para una buena descripción
          </h3>
        </div>
        <ul className="text-sm text-gray-700 space-y-1">
          <li>• Sea específico sobre las responsabilidades principales</li>
          <li>• Incluya objetivos medibles cuando sea posible</li>
          <li>• Mencione el nivel de autonomía esperado</li>
          <li>• Describa el impacto del puesto en la organización</li>
        </ul>
      </div>
    </div>
  );
};