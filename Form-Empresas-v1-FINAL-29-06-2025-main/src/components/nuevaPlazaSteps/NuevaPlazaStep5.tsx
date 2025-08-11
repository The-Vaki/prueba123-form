import React from 'react';
import { NuevaPlazaData, NuevaPlazaValidationErrors } from '../../types/nuevaPlaza';
import { Users, Heart } from 'lucide-react';

interface NuevaPlazaStep5Props {
  data: NuevaPlazaData;
  onChange: (data: Partial<NuevaPlazaData>) => void;
  errors: NuevaPlazaValidationErrors;
  onFieldBlur: (fieldName: string) => void;
  onFieldFocus: (fieldName: string) => void;
  touchedFields: Set<string>;
}

export const NuevaPlazaStep5: React.FC<NuevaPlazaStep5Props> = ({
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

  const factores = [
    {
      key: 'trabajoEquipo' as keyof NuevaPlazaData,
      label: 'Trabajo en equipo',
      opciones: [
        { value: 'bajo', label: 'Bajo', desc: 'Trabajo principalmente individual' },
        { value: 'medio', label: 'Medio', desc: 'Colaboración ocasional' },
        { value: 'alto', label: 'Alto', desc: 'Colaboración constante' }
      ]
    },
    {
      key: 'autonomia' as keyof NuevaPlazaData,
      label: 'Autonomía',
      opciones: [
        { value: 'baja', label: 'Baja', desc: 'Supervisión constante' },
        { value: 'media', label: 'Media', desc: 'Supervisión periódica' },
        { value: 'alta', label: 'Alta', desc: 'Trabajo independiente' }
      ]
    },
    {
      key: 'relacionAutoridad' as keyof NuevaPlazaData,
      label: 'Relación con la autoridad',
      opciones: [
        { value: 'vertical', label: 'Vertical', desc: 'Jerarquía clara y definida' },
        { value: 'horizontal', label: 'Horizontal', desc: 'Estructura más plana' }
      ]
    },
    {
      key: 'estiloComunicacion' as keyof NuevaPlazaData,
      label: 'Estilo de comunicación',
      opciones: [
        { value: 'formal', label: 'Formal', desc: 'Protocolos establecidos' },
        { value: 'informal', label: 'Informal', desc: 'Comunicación más relajada' }
      ]
    },
    {
      key: 'motivacionPrincipal' as keyof NuevaPlazaData,
      label: 'Motivaciones principales',
      opciones: [
        { value: 'crecimiento', label: 'Crecimiento', desc: 'Desarrollo profesional' },
        { value: 'estabilidad', label: 'Estabilidad', desc: 'Seguridad laboral' },
        { value: 'desafio', label: 'Desafío', desc: 'Retos y proyectos complejos' }
      ]
    },
    {
      key: 'estiloLiderazgo' as keyof NuevaPlazaData,
      label: 'Estilo de liderazgo',
      opciones: [
        { value: 'directivo', label: 'Directivo', desc: 'Instrucciones claras y específicas' },
        { value: 'participativo', label: 'Participativo', desc: 'Decisiones colaborativas' },
        { value: 'coaching', label: 'Coaching', desc: 'Mentoría y desarrollo' }
      ]
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">5. Factores Humanos y Culturales</h2>
        <p className="text-gray-600">Define el perfil cultural y las características interpersonales deseadas.</p>
      </div>

      <div className="bg-gradient-to-r from-rose-50 to-pink-50 border border-rose-200 rounded-lg p-6">
        <div className="flex items-center mb-4">
          <Heart className="h-5 w-5 text-rose-600 mr-2" />
          <h3 className="text-lg font-semibold text-gray-900">Perfil Cultural</h3>
        </div>
        <p className="text-sm text-gray-700">
          Estos factores ayudan a identificar candidatos que se adapten mejor a la cultura organizacional y al estilo de trabajo del equipo.
        </p>
      </div>

      <div className="space-y-8">
        {factores.map((factor) => (
          <div key={factor.key} className="bg-white border border-gray-200 rounded-lg p-6">
            <h4 className="text-lg font-medium text-gray-900 mb-4">{factor.label} *</h4>
            
            <div className={`grid gap-4 ${factor.opciones.length === 2 ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1 md:grid-cols-3'}`}>
              {factor.opciones.map((opcion) => (
                <label key={opcion.value} className="relative">
                  <input
                    type="radio"
                    name={factor.key}
                    value={opcion.value}
                    checked={data[factor.key] === opcion.value}
                    onChange={(e) => onChange({ [factor.key]: e.target.value })}
                    onBlur={() => onFieldBlur(factor.key)}
                    onFocus={() => onFieldFocus(factor.key)}
                    className="sr-only"
                  />
                  <div className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                    data[factor.key] === opcion.value 
                      ? 'border-blue-500 bg-blue-50' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}>
                    <div className="font-medium text-gray-900">{opcion.label}</div>
                    <div className="text-sm text-gray-600 mt-1">{opcion.desc}</div>
                  </div>
                </label>
              ))}
            </div>
            
            {shouldShowError(factor.key) && (
              <p className="mt-2 text-sm text-red-600">{errors[factor.key]}</p>
            )}
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-6">
        <div className="flex items-center mb-3">
          <Users className="h-5 w-5 text-blue-600 mr-2" />
          <h3 className="text-lg font-semibold text-gray-900">
            Importancia del Fit Cultural
          </h3>
        </div>
        <div className="text-sm text-gray-700 space-y-2">
          <p>
            <strong>Trabajo en equipo:</strong> Determina el nivel de colaboración requerido.
          </p>
          <p>
            <strong>Autonomía:</strong> Define el grado de independencia en la toma de decisiones.
          </p>
          <p>
            <strong>Comunicación:</strong> Establece el tono y protocolo de interacciones.
          </p>
          <p>
            <strong>Motivación:</strong> Identifica qué impulsa al candidato ideal.
          </p>
        </div>
      </div>
    </div>
  );
};