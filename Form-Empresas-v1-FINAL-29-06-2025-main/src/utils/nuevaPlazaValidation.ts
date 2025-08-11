import { NuevaPlazaData } from '../types/nuevaPlaza';

export const validateNuevaPlazaField = (
  fieldName: string, 
  value: any, 
  data: NuevaPlazaData, 
  t: (key: string) => string
): string => {
  switch (fieldName) {
    case 'empresa':
      if (!value || !value.trim()) return 'Debe seleccionar una empresa';
      return '';
      
    case 'nombrePuesto':
      if (!value || !value.trim()) return 'El nombre del puesto es requerido';
      if (value.length > 100) return 'Máximo 100 caracteres permitidos';
      return '';
      
    case 'areaDepartamento':
      if (!value || !value.trim()) return 'El área/departamento es requerido';
      if (value.length > 100) return 'Máximo 100 caracteres permitidos';
      return '';
      
    case 'descripcionLarga':
      if (!value || !value.trim()) return 'La descripción del puesto es requerida';
      if (value.length > 1000) return 'Máximo 1000 caracteres permitidos';
      return '';
      
    case 'jerarquia':
      if (!value || !value.trim()) return 'La jerarquía es requerida';
      return '';
      
    case 'modalidad':
      if (!value) return 'Debe seleccionar una modalidad';
      return '';
      
    case 'tipoHorario':
      if (!value) return 'Debe seleccionar un tipo de horario';
      return '';
      
    case 'diasLaborales':
      if (data.tipoHorario === 'tradicional' && (!Array.isArray(value) || value.length === 0)) {
        return 'Debe seleccionar al menos un día laboral';
      }
      return '';
      
    case 'horaInicio':
      if (data.tipoHorario === 'tradicional' && !value) return 'La hora de inicio es requerida';
      return '';
      
    case 'horaFin':
      if (data.tipoHorario === 'tradicional') {
        if (!value) return 'La hora de fin es requerida';
        if (data.horaInicio && value <= data.horaInicio) {
          return 'La hora de fin debe ser posterior a la hora de inicio';
        }
      }
      return '';
      
    case 'horasPersonalizadas':
      if (data.tipoHorario === 'personalizado') {
        if (value === null || value === undefined || value <= 0) {
          return 'El número de horas debe ser mayor a 0';
        }
        if (!Number.isInteger(value)) {
          return 'El número de horas debe ser un número entero';
        }
        // Validaciones según el periodo
        if (data.periodoHoras === 'semanal' && value > 168) {
          return 'Las horas semanales no pueden exceder 168 (24h x 7 días)';
        }
        if (data.periodoHoras === 'mensual' && value > 744) {
          return 'Las horas mensuales no pueden exceder 744 (31 días x 24h)';
        }
      }
      return '';
      
    case 'periodoHoras':
      if (data.tipoHorario === 'personalizado' && !value) {
        return 'Debe seleccionar el periodo (semanal o mensual)';
      }
      return '';
      
    case 'tipoContrato':
      if (!value) return 'Debe seleccionar el tipo de contrato';
      return '';
      
    case 'duracionTemporal':
      if (data.tipoContrato === 'temporal' && (!value || !value.trim())) {
        return 'Debe especificar la duración del contrato temporal';
      }
      return '';
      
    case 'disponibilidad':
      if (!value) return 'Debe seleccionar la disponibilidad requerida';
      return '';
      
    case 'salario':
      if (value === null || value === undefined || value <= 0) return 'El salario debe ser mayor a 0';
      return '';
      
    case 'idiomas':
      if (!Array.isArray(value) || value.length === 0) return 'Debe especificar al menos un idioma';
      return '';
      
    case 'tecnologias':
      if (!Array.isArray(value) || value.length === 0) return 'Debe especificar al menos una tecnología';
      return '';
      
    case 'trabajoEquipo':
    case 'autonomia':
    case 'relacionAutoridad':
    case 'estiloComunicacion':
    case 'motivacionPrincipal':
    case 'estiloLiderazgo':
      if (!value) return 'Este campo es requerido';
      return '';
      
    case 'duracionActiva':
      if (!value || value <= 0) return 'Debe especificar la duración activa';
      return '';
      
    case 'terminosAceptados':
      if (!value) return 'Debe aceptar los términos y condiciones';
      return '';
      
    default:
      return '';
  }
};

export const isNuevaPlazaStepValid = (step: number, data: NuevaPlazaData, t: (key: string) => string): boolean => {
  const requiredFields = getRequiredFieldsForNuevaPlazaStep(step);
  
  for (const field of requiredFields) {
    const error = validateNuevaPlazaField(field, getNuevaPlazaFieldValue(data, field), data, t);
    if (error) return false;
  }
  
  return true;
};

const getRequiredFieldsForNuevaPlazaStep = (step: number): string[] => {
  switch (step) {
    case 1:
      return ['empresa'];
    case 2:
      return ['nombrePuesto', 'areaDepartamento', 'descripcionLarga', 'jerarquia'];
    case 3:
      return ['modalidad', 'tipoHorario', 'tipoContrato', 'disponibilidad', 'salario', 'idiomas'];
    case 4:
      return ['tecnologias'];
    case 5:
      return ['trabajoEquipo', 'autonomia', 'relacionAutoridad', 'estiloComunicacion', 'motivacionPrincipal', 'estiloLiderazgo'];
    case 6:
      return ['duracionActiva'];
    case 7:
      return ['terminosAceptados'];
    default:
      return [];
  }
};

const getNuevaPlazaFieldValue = (data: NuevaPlazaData, fieldName: string): any => {
  return (data as any)[fieldName];
};