import React from 'react';
import { NuevaPlazaData, NuevaPlazaValidationErrors } from '../../types/nuevaPlaza';
import { CheckCircle, Building, MapPin, Clock, DollarSign, Users, Code, Edit } from 'lucide-react';

interface NuevaPlazaStep8Props {
  data: NuevaPlazaData;
  onChange: (data: Partial<NuevaPlazaData>) => void;
  errors: NuevaPlazaValidationErrors;
  onFieldBlur: (fieldName: string) => void;
  onFieldFocus: (fieldName: string) => void;
  touchedFields: Set<string>;
  onEditSection?: (step: number) => void;
}

export const NuevaPlazaStep8: React.FC<NuevaPlazaStep8Props> = ({
  data,
  onChange,
  errors,
  onFieldBlur,
  onFieldFocus,
  touchedFields,
  onEditSection,
}) => {
  const shouldShowError = (fieldName: string) => {
    return touchedFields.has(fieldName) && errors[fieldName];
  };

  const formatSalary = (value: number) => {
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    }).format(value) + ' USD';
  };

  const getModalidadLabel = (modalidad: string) => {
    const labels = {
      'presencial': 'Presencial',
      'remoto': 'Remoto',
      'hibrido': 'Híbrido'
    };
    return labels[modalidad as keyof typeof labels] || modalidad;
  };

  const getContratoLabel = (contrato: string) => {
    const labels = {
      'permanente': 'Permanente',
      'temporal': 'Temporal',
      'proyecto': 'Proyecto específico'
    };
    return labels[contrato as keyof typeof labels] || contrato;
  };

  const getDisponibilidadLabel = (disponibilidad: string) => {
    const labels = {
      'inmediata': 'Inmediata',
      '15_dias': 'Dentro de 15 días',
      '30_dias': 'Dentro de 30 días'
    };
    return labels[disponibilidad as keyof typeof labels] || disponibilidad;
  };

  const getHorarioInfo = () => {
    if (data.tipoHorario === 'tradicional') {
      return {
        tipo: 'Horario Tradicional',
        detalle: `${data.horaInicio} - ${data.horaFin}`,
        dias: data.diasLaborales.join(', ')
      };
    } else {
      return {
        tipo: 'Horas Personalizadas',
        detalle: `${data.horasPersonalizadas} horas ${data.periodoHoras === 'semanal' ? 'por semana' : 'por mes'}`,
        dias: 'Flexible según necesidades'
      };
    }
  };

  const horarioInfo = getHorarioInfo();

  const handleEditClick = (step: number) => {
    if (onEditSection) {
      onEditSection(step);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">7. Revisión Final</h2>
        <p className="text-gray-600">Verifique todos los datos antes de publicar la plaza o guardarla como borrador.</p>
      </div>

      <div className="space-y-6">
        {/* Información Básica */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center">
              <Building className="h-5 w-5 text-blue-600 mr-2" />
              <h3 className="text-lg font-semibold text-gray-900">Información Básica</h3>
            </div>
            <button
              onClick={() => handleEditClick(2)}
              className="flex items-center px-3 py-1.5 text-sm font-medium text-blue-600 bg-blue-50 border border-blue-200 rounded-md hover:bg-blue-100 hover:border-blue-300 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              <Edit size={14} className="mr-1" />
              Editar
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <span className="font-medium text-gray-700">Empresa:</span>
              <p className="text-gray-900 mt-1">Empresa seleccionada (ID: {data.empresa})</p>
            </div>
            <div>
              <span className="font-medium text-gray-700">Puesto:</span>
              <p className="text-gray-900 mt-1">{data.nombrePuesto}</p>
            </div>
            <div>
              <span className="font-medium text-gray-700">Área/Departamento:</span>
              <p className="text-gray-900 mt-1">{data.areaDepartamento}</p>
            </div>
            <div>
              <span className="font-medium text-gray-700">Jerarquía:</span>
              <p className="text-gray-900 mt-1">{data.jerarquia}</p>
            </div>
            <div className="md:col-span-2">
              <span className="font-medium text-gray-700">Descripción:</span>
              <p className="text-gray-900 mt-1 text-sm">{data.descripcionLarga}</p>
            </div>
          </div>
        </div>

        {/* Modalidad y Contexto */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center">
              <MapPin className="h-5 w-5 text-blue-600 mr-2" />
              <h3 className="text-lg font-semibold text-gray-900">Modalidad y Contexto</h3>
            </div>
            <button
              onClick={() => handleEditClick(3)}
              className="flex items-center px-3 py-1.5 text-sm font-medium text-blue-600 bg-blue-50 border border-blue-200 rounded-md hover:bg-blue-100 hover:border-blue-300 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              <Edit size={14} className="mr-1" />
              Editar
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <span className="font-medium text-gray-700">Modalidad:</span>
              <p className="text-gray-900 mt-1">{getModalidadLabel(data.modalidad)}</p>
            </div>
            <div>
              <span className="font-medium text-gray-700">Tipo de horario:</span>
              <p className="text-gray-900 mt-1">{horarioInfo.tipo}</p>
            </div>
            <div>
              <span className="font-medium text-gray-700">
                {data.tipoHorario === 'tradicional' ? 'Horario:' : 'Horas requeridas:'}
              </span>
              <p className="text-gray-900 mt-1">{horarioInfo.detalle}</p>
            </div>
            <div>
              <span className="font-medium text-gray-700">
                {data.tipoHorario === 'tradicional' ? 'Días laborales:' : 'Flexibilidad:'}
              </span>
              <p className="text-gray-900 mt-1">{horarioInfo.dias}</p>
            </div>
            <div className="md:col-span-2">
              <span className="font-medium text-gray-700">Idiomas:</span>
              <div className="flex flex-wrap gap-1 mt-1">
                {data.idiomas.map((idioma) => (
                  <span key={idioma} className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    {idioma}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Condiciones Económicas */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center">
              <DollarSign className="h-5 w-5 text-blue-600 mr-2" />
              <h3 className="text-lg font-semibold text-gray-900">Condiciones Económicas</h3>
            </div>
            <button
              onClick={() => handleEditClick(3)}
              className="flex items-center px-3 py-1.5 text-sm font-medium text-blue-600 bg-blue-50 border border-blue-200 rounded-md hover:bg-blue-100 hover:border-blue-300 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              <Edit size={14} className="mr-1" />
              Editar
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <span className="font-medium text-gray-700">Tipo de contrato:</span>
              <p className="text-gray-900 mt-1">{getContratoLabel(data.tipoContrato)}</p>
            </div>
            <div>
              <span className="font-medium text-gray-700">Disponibilidad:</span>
              <p className="text-gray-900 mt-1">{getDisponibilidadLabel(data.disponibilidad)}</p>
            </div>
            <div className="md:col-span-2">
              <span className="font-medium text-gray-700">Salario:</span>
              <p className="text-gray-900 mt-1 font-semibold">{formatSalary(data.salario)}</p>
            </div>
          </div>
        </div>

        {/* Tecnologías */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center">
              <Code className="h-5 w-5 text-blue-600 mr-2" />
              <h3 className="text-lg font-semibold text-gray-900">Tecnologías y Herramientas</h3>
            </div>
            <button
              onClick={() => handleEditClick(4)}
              className="flex items-center px-3 py-1.5 text-sm font-medium text-blue-600 bg-blue-50 border border-blue-200 rounded-md hover:bg-blue-100 hover:border-blue-300 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              <Edit size={14} className="mr-1" />
              Editar
            </button>
          </div>
          <div className="space-y-3">
            <div>
              <span className="font-medium text-gray-700">Tecnologías requeridas:</span>
              <div className="flex flex-wrap gap-2 mt-1">
                {data.tecnologias.map((tech) => (
                  <span key={tech} className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            {data.detalleTecnologias.length > 0 && (
              <div className="mt-4">
                <span className="font-medium text-gray-700">Detalles técnicos:</span>
                <div className="mt-2 space-y-2">
                  {data.detalleTecnologias.map((detalle) => (
                    <div key={detalle.nombre} className="bg-gray-50 p-3 rounded-lg">
                      <div className="flex justify-between items-start">
                        <span className="font-medium text-gray-900">{detalle.nombre}</span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          detalle.importancia === 'excluyente' 
                            ? 'bg-red-100 text-red-800' 
                            : 'bg-green-100 text-green-800'
                        }`}>
                          {detalle.importancia}
                        </span>
                      </div>
                      <div className="text-sm text-gray-600 mt-1">
                        {detalle.tiempoMinimo} años • {detalle.porcentajeDominio}% dominio
                        {detalle.proyectosAplicados > 0 && ` • ${detalle.proyectosAplicados} proyectos`}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Factores Humanos */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center">
              <Users className="h-5 w-5 text-blue-600 mr-2" />
              <h3 className="text-lg font-semibold text-gray-900">Factores Humanos y Culturales</h3>
            </div>
            <button
              onClick={() => handleEditClick(5)}
              className="flex items-center px-3 py-1.5 text-sm font-medium text-blue-600 bg-blue-50 border border-blue-200 rounded-md hover:bg-blue-100 hover:border-blue-300 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              <Edit size={14} className="mr-1" />
              Editar
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <span className="font-medium text-gray-700">Trabajo en equipo:</span>
              <p className="text-gray-900 mt-1 capitalize">{data.trabajoEquipo}</p>
            </div>
            <div>
              <span className="font-medium text-gray-700">Autonomía:</span>
              <p className="text-gray-900 mt-1 capitalize">{data.autonomia}</p>
            </div>
            <div>
              <span className="font-medium text-gray-700">Relación con autoridad:</span>
              <p className="text-gray-900 mt-1 capitalize">{data.relacionAutoridad}</p>
            </div>
            <div>
              <span className="font-medium text-gray-700">Comunicación:</span>
              <p className="text-gray-900 mt-1 capitalize">{data.estiloComunicacion}</p>
            </div>
            <div>
              <span className="font-medium text-gray-700">Motivación:</span>
              <p className="text-gray-900 mt-1 capitalize">{data.motivacionPrincipal}</p>
            </div>
            <div>
              <span className="font-medium text-gray-700">Liderazgo:</span>
              <p className="text-gray-900 mt-1 capitalize">{data.estiloLiderazgo}</p>
            </div>
          </div>
        </div>

        {/* Configuración de Activación */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center">
              <Clock className="h-5 w-5 text-blue-600 mr-2" />
              <h3 className="text-lg font-semibold text-gray-900">Configuración de Activación</h3>
            </div>
            <button
              onClick={() => handleEditClick(6)}
              className="flex items-center px-3 py-1.5 text-sm font-medium text-blue-600 bg-blue-50 border border-blue-200 rounded-md hover:bg-blue-100 hover:border-blue-300 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              <Edit size={14} className="mr-1" />
              Editar
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <span className="font-medium text-gray-700">Estado inicial:</span>
              <span className={`ml-2 px-2 py-1 rounded-full text-xs font-medium ${
                data.activarPlaza 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-orange-100 text-orange-800'
              }`}>
                {data.activarPlaza ? 'Activa' : 'Borrador'}
              </span>
            </div>
            <div>
              <span className="font-medium text-gray-700">Duración activa:</span>
              <p className="text-gray-900 mt-1">{data.duracionActiva} días</p>
            </div>
          </div>
        </div>
      </div>

      {/* Términos y Condiciones */}
      <div className="bg-gray-50 p-6 rounded-lg">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Términos y Condiciones</h3>
        
        <div className="flex items-start">
          <input
            type="checkbox"
            id="terms"
            checked={data.terminosAceptados}
            onChange={(e) => onChange({ terminosAceptados: e.target.checked })}
            onBlur={() => onFieldBlur('terminosAceptados')}
            onFocus={() => onFieldFocus('terminosAceptados')}
            className="mt-1 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
          />
          <div className="ml-3">
            <label htmlFor="terms" className="text-sm font-medium text-gray-700">
              Acepto los términos y condiciones para la creación de plazas laborales *
            </label>
            <p className="text-xs text-gray-500 mt-1">
              Al marcar esta casilla, confirmo que toda la información proporcionada es veraz y que acepto las condiciones del sistema de gestión de plazas laborales.
            </p>
            {shouldShowError('terminosAceptados') && (
              <p className="mt-1 text-sm text-red-600">{errors.terminosAceptados}</p>
            )}
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 rounded-lg p-6">
        <div className="flex items-center mb-2">
          <CheckCircle className="h-6 w-6 text-emerald-600 mr-2" />
          <h3 className="text-lg font-semibold text-gray-900">
            ¡Lista para {data.activarPlaza ? 'Publicar' : 'Guardar'}!
          </h3>
        </div>
        <p className="text-gray-700">
          {data.activarPlaza 
            ? 'Su plaza laboral está completa y lista para ser publicada. Los candidatos podrán verla y postularse inmediatamente.'
            : 'Su plaza laboral será guardada como borrador. Podrá editarla y activarla cuando esté listo.'
          }
        </p>
      </div>
    </div>
  );
};