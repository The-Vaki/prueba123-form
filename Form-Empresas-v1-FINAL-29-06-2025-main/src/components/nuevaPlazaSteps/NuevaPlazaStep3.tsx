import React from 'react';
import { NuevaPlazaData, NuevaPlazaValidationErrors } from '../../types/nuevaPlaza';
import { TagSelector } from '../inputs/TagSelector';
import { Clock, MapPin, Calendar, DollarSign } from 'lucide-react';

interface NuevaPlazaStep3Props {
  data: NuevaPlazaData;
  onChange: (data: Partial<NuevaPlazaData>) => void;
  errors: NuevaPlazaValidationErrors;
  onFieldBlur: (fieldName: string) => void;
  onFieldFocus: (fieldName: string) => void;
  touchedFields: Set<string>;
}

export const NuevaPlazaStep3: React.FC<NuevaPlazaStep3Props> = ({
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

  const diasSemana = [
    'lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado', 'domingo'
  ];

  const idiomasDisponibles = [
    'Español', 'Inglés', 'Portugués', 'Francés', 'Alemán', 'Italiano', 'Chino', 'Japonés'
  ];

  const handleDiaChange = (dia: string, checked: boolean) => {
    const newDias = checked 
      ? [...data.diasLaborales, dia]
      : data.diasLaborales.filter(d => d !== dia);
    onChange({ diasLaborales: newDias });
  };

  const handleTipoHorarioChange = (tipo: 'tradicional' | 'personalizado') => {
    onChange({ 
      tipoHorario: tipo,
      // Limpiar campos del otro tipo cuando se cambia
      ...(tipo === 'tradicional' ? {
        horasPersonalizadas: 0,
        periodoHoras: 'semanal'
      } : {
        diasLaborales: [],
        horaInicio: '',
        horaFin: ''
      })
    });
  };

  const formatSalary = (value: number) => {
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    }).format(value);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">3. Condiciones Laborales</h2>
        <p className="text-gray-600">Configure las condiciones de trabajo y el contexto operativo.</p>
      </div>

      <div className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-lg p-6">
        <div className="flex items-center mb-4">
          <MapPin className="h-5 w-5 text-blue-600 mr-2" />
          <h3 className="text-lg font-semibold text-gray-900">Modalidad de Trabajo</h3>
        </div>
        
        <div className="space-y-3">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Modalidad *
          </label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { value: 'presencial', label: 'Presencial', desc: 'Trabajo en oficina' },
              { value: 'remoto', label: 'Remoto', desc: 'Trabajo desde casa' },
              { value: 'hibrido', label: 'Híbrido', desc: 'Combinación de ambos' }
            ].map((modalidad) => (
              <label key={modalidad.value} className="relative">
                <input
                  type="radio"
                  name="modalidad"
                  value={modalidad.value}
                  checked={data.modalidad === modalidad.value}
                  onChange={(e) => onChange({ modalidad: e.target.value as any })}
                  onBlur={() => onFieldBlur('modalidad')}
                  onFocus={() => onFieldFocus('modalidad')}
                  className="sr-only"
                />
                <div className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                  data.modalidad === modalidad.value 
                    ? 'border-blue-500 bg-blue-50' 
                    : 'border-gray-200 hover:border-gray-300'
                }`}>
                  <div className="font-medium text-gray-900">{modalidad.label}</div>
                  <div className="text-sm text-gray-600">{modalidad.desc}</div>
                </div>
              </label>
            ))}
          </div>
          {shouldShowError('modalidad') && (
            <p className="mt-1 text-sm text-red-600">{errors.modalidad}</p>
          )}
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <div className="flex items-center mb-4">
          <Clock className="h-5 w-5 text-blue-600 mr-2" />
          <h3 className="text-lg font-semibold text-gray-900">Configuración de Horarios</h3>
        </div>

        <div className="space-y-6">
          {/* Selector de tipo de horario */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Tipo de horario *
            </label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className="relative">
                <input
                  type="radio"
                  name="tipoHorario"
                  value="tradicional"
                  checked={data.tipoHorario === 'tradicional'}
                  onChange={(e) => handleTipoHorarioChange(e.target.value as 'tradicional' | 'personalizado')}
                  onBlur={() => onFieldBlur('tipoHorario')}
                  onFocus={() => onFieldFocus('tipoHorario')}
                  className="sr-only"
                />
                <div className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                  data.tipoHorario === 'tradicional' 
                    ? 'border-green-500 bg-green-50' 
                    : 'border-gray-200 hover:border-gray-300'
                }`}>
                  <div className="font-medium text-gray-900">Horario Tradicional</div>
                  <div className="text-sm text-gray-600">Días y horas específicas</div>
                </div>
              </label>

              <label className="relative">
                <input
                  type="radio"
                  name="tipoHorario"
                  value="personalizado"
                  checked={data.tipoHorario === 'personalizado'}
                  onChange={(e) => handleTipoHorarioChange(e.target.value as 'tradicional' | 'personalizado')}
                  onBlur={() => onFieldBlur('tipoHorario')}
                  onFocus={() => onFieldFocus('tipoHorario')}
                  className="sr-only"
                />
                <div className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                  data.tipoHorario === 'personalizado' 
                    ? 'border-purple-500 bg-purple-50' 
                    : 'border-gray-200 hover:border-gray-300'
                }`}>
                  <div className="font-medium text-gray-900">Horas Personalizadas</div>
                  <div className="text-sm text-gray-600">Cantidad específica de horas</div>
                </div>
              </label>
            </div>
            {shouldShowError('tipoHorario') && (
              <p className="mt-1 text-sm text-red-600">{errors.tipoHorario}</p>
            )}
          </div>

          {/* Horario Tradicional */}
          {data.tipoHorario === 'tradicional' && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 space-y-4">
              <div className="flex items-center mb-2">
                <Calendar className="h-4 w-4 text-green-600 mr-2" />
                <h4 className="font-medium text-green-900">Configuración Tradicional</h4>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Días Laborales *
                </label>
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-2">
                  {diasSemana.map((dia) => (
                    <label key={dia} className="flex items-center">
                      <input
                        type="checkbox"
                        checked={data.diasLaborales.includes(dia)}
                        onChange={(e) => handleDiaChange(dia, e.target.checked)}
                        onBlur={() => onFieldBlur('diasLaborales')}
                        onFocus={() => onFieldFocus('diasLaborales')}
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                      />
                      <span className="ml-2 text-sm text-gray-700 capitalize">{dia}</span>
                    </label>
                  ))}
                </div>
                {shouldShowError('diasLaborales') && (
                  <p className="mt-1 text-sm text-red-600">{errors.diasLaborales}</p>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Hora de Inicio *
                  </label>
                  <input
                    type="time"
                    value={data.horaInicio}
                    onChange={(e) => onChange({ horaInicio: e.target.value })}
                    onBlur={() => onFieldBlur('horaInicio')}
                    onFocus={() => onFieldFocus('horaInicio')}
                    className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                      shouldShowError('horaInicio') ? 'border-red-300' : 'border-gray-300'
                    }`}
                  />
                  {shouldShowError('horaInicio') && (
                    <p className="mt-1 text-sm text-red-600">{errors.horaInicio}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Hora de Fin *
                  </label>
                  <input
                    type="time"
                    value={data.horaFin}
                    onChange={(e) => onChange({ horaFin: e.target.value })}
                    onBlur={() => onFieldBlur('horaFin')}
                    onFocus={() => onFieldFocus('horaFin')}
                    className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                      shouldShowError('horaFin') ? 'border-red-300' : 'border-gray-300'
                    }`}
                  />
                  {shouldShowError('horaFin') && (
                    <p className="mt-1 text-sm text-red-600">{errors.horaFin}</p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Horas Personalizadas */}
          {data.tipoHorario === 'personalizado' && (
            <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 space-y-4">
              <div className="flex items-center mb-2">
                <Clock className="h-4 w-4 text-purple-600 mr-2" />
                <h4 className="font-medium text-purple-900">Configuración Personalizada</h4>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Número de horas requeridas *
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="744"
                    value={data.horasPersonalizadas || ''}
                    onChange={(e) => onChange({ horasPersonalizadas: parseInt(e.target.value) || 0 })}
                    onBlur={() => onFieldBlur('horasPersonalizadas')}
                    onFocus={() => onFieldFocus('horasPersonalizadas')}
                    className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                      shouldShowError('horasPersonalizadas') ? 'border-red-300' : 'border-gray-300'
                    }`}
                    placeholder="Ej: 40"
                  />
                  {shouldShowError('horasPersonalizadas') && (
                    <p className="mt-1 text-sm text-red-600">{errors.horasPersonalizadas}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Periodo *
                  </label>
                  <select
                    value={data.periodoHoras}
                    onChange={(e) => onChange({ periodoHoras: e.target.value as 'semanal' | 'mensual' })}
                    onBlur={() => onFieldBlur('periodoHoras')}
                    onFocus={() => onFieldFocus('periodoHoras')}
                    className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                      shouldShowError('periodoHoras') ? 'border-red-300' : 'border-gray-300'
                    }`}
                  >
                    <option value="semanal">Semanal</option>
                    <option value="mensual">Mensual</option>
                  </select>
                  {shouldShowError('periodoHoras') && (
                    <p className="mt-1 text-sm text-red-600">{errors.periodoHoras}</p>
                  )}
                </div>
              </div>

              {data.horasPersonalizadas > 0 && (
                <div className="bg-white p-3 rounded-lg border border-purple-200">
                  <p className="text-sm text-gray-700">
                    <strong>Resumen:</strong> {data.horasPersonalizadas} horas {data.periodoHoras === 'semanal' ? 'por semana' : 'por mes'}
                    {data.periodoHoras === 'semanal' && data.horasPersonalizadas <= 40 && (
                      <span className="text-green-600 ml-2">✓ Dentro del rango estándar</span>
                    )}
                    {data.periodoHoras === 'semanal' && data.horasPersonalizadas > 40 && (
                      <span className="text-amber-600 ml-2">⚠ Horas extras requeridas</span>
                    )}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-6">
        <div className="flex items-center mb-4">
          <DollarSign className="h-5 w-5 text-blue-600 mr-2" />
          <h3 className="text-lg font-semibold text-gray-900">Condiciones Económicas</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Duración del contrato *
            </label>
            <select
              value={data.tipoContrato}
              onChange={(e) => onChange({ tipoContrato: e.target.value as any })}
              onBlur={() => onFieldBlur('tipoContrato')}
              onFocus={() => onFieldFocus('tipoContrato')}
              className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                shouldShowError('tipoContrato') ? 'border-red-300' : 'border-gray-300'
              }`}
            >
              <option value="permanente">Permanente</option>
              <option value="temporal">Temporal</option>
              <option value="proyecto">Proyecto específico</option>
            </select>
            {shouldShowError('tipoContrato') && (
              <p className="mt-1 text-sm text-red-600">{errors.tipoContrato}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Disponibilidad requerida *
            </label>
            <select
              value={data.disponibilidad}
              onChange={(e) => onChange({ disponibilidad: e.target.value as any })}
              onBlur={() => onFieldBlur('disponibilidad')}
              onFocus={() => onFieldFocus('disponibilidad')}
              className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                shouldShowError('disponibilidad') ? 'border-red-300' : 'border-gray-300'
              }`}
            >
              <option value="inmediata">Inmediata</option>
              <option value="15_dias">Dentro de 15 días</option>
              <option value="30_dias">Dentro de 30 días</option>
            </select>
            {shouldShowError('disponibilidad') && (
              <p className="mt-1 text-sm text-red-600">{errors.disponibilidad}</p>
            )}
          </div>
        </div>

        {/* Campo de duración para contrato temporal */}
        {data.tipoContrato === 'temporal' && (
          <div className="mt-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Duración del contrato Temporal *
            </label>
            <input
              type="text"
              value={data.duracionTemporal || ''}
              onChange={(e) => onChange({ duracionTemporal: e.target.value })}
              onBlur={() => onFieldBlur('duracionTemporal')}
              onFocus={() => onFieldFocus('duracionTemporal')}
              className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                shouldShowError('duracionTemporal') ? 'border-red-300' : 'border-gray-300'
              }`}
              placeholder="Ej: 6 meses, 1 año, hasta diciembre 2024"
            />
            {shouldShowError('duracionTemporal') && (
              <p className="mt-1 text-sm text-red-600">{errors.duracionTemporal}</p>
            )}
          </div>
        )}

        <div className="mt-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Honorarios / salario (USD) *
          </label>
          <div className="relative">
            <span className="absolute left-3 top-2 text-gray-500">$</span>
            <input
              type="number"
              min="0"
              step="1000"
              value={data.salario}
              onChange={(e) => onChange({ salario: parseInt(e.target.value) || 0 })}
              onBlur={() => onFieldBlur('salario')}
              onFocus={() => onFieldFocus('salario')}
              className={`w-full pl-8 pr-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                shouldShowError('salario') ? 'border-red-300' : 'border-gray-300'
              }`}
              placeholder="0"
            />
          </div>
          {data.salario > 0 && (
            <p className="mt-1 text-sm text-gray-600">
              Salario: {formatSalary(data.salario)}
            </p>
          )}
          {shouldShowError('salario') && (
            <p className="mt-1 text-sm text-red-600">{errors.salario}</p>
          )}
        </div>
      </div>

      <div onBlur={() => onFieldBlur('idiomas')} onFocus={() => onFieldFocus('idiomas')}>
        <TagSelector
          label="Idiomas Requeridos *"
          selectedTags={data.idiomas}
          availableTags={idiomasDisponibles}
          onChange={(idiomas) => onChange({ idiomas })}
          error={shouldShowError('idiomas') ? errors.idiomas : undefined}
          placeholder="Seleccionar idiomas requeridos..."
        />
      </div>

      <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
        <div className="flex">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-emerald-400" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-emerald-800">
              Configuración Flexible
            </h3>
            <div className="mt-2 text-sm text-emerald-700">
              <p>
                <strong>Horario Tradicional:</strong> Para puestos con días y horarios fijos.<br />
                <strong>Horas Personalizadas:</strong> Para puestos con flexibilidad horaria donde solo importa el total de horas.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};