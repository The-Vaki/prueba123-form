export interface TecnologiaDetalle {
  nombre: string;
  tiempoMinimo: number;
  porcentajeDominio: number;
  proyectosAplicados: number;
  importancia: 'excluyente' | 'deseable';
}

export interface NuevaPlazaData {
  // Sección A: Selección de Empresa
  empresa: string;
  
  // Sección B: Descripción General del Puesto
  nombrePuesto: string;
  areaDepartamento: string;
  descripcionLarga: string;
  jerarquia: string;
  
  // Sección C: Contexto de Operación
  modalidad: 'presencial' | 'remoto' | 'hibrido';
  
  // Opción de horarios: tradicional o personalizado
  tipoHorario: 'tradicional' | 'personalizado';
  
  // Horarios tradicionales
  diasLaborales: string[];
  horaInicio: string;
  horaFin: string;
  
  // Horarios personalizados
  horasPersonalizadas: number;
  periodoHoras: 'semanal' | 'mensual';
  
  // Condiciones Económicas (movidas de pantalla 6 a pantalla 3)
  tipoContrato: 'permanente' | 'temporal' | 'proyecto';
  duracionTemporal: string; // Nuevo campo para duración de contrato temporal
  disponibilidad: 'inmediata' | '15_dias' | '30_dias';
  salario: number;
  
  idiomas: string[];
  
  // Sección D: Requisitos Técnicos
  tecnologias: string[];
  detalleTecnologias: TecnologiaDetalle[];
  
  // Sección E: Factores Humanos y Culturales
  trabajoEquipo: 'bajo' | 'medio' | 'alto';
  autonomia: 'baja' | 'media' | 'alta';
  relacionAutoridad: 'vertical' | 'horizontal';
  estiloComunicacion: 'formal' | 'informal';
  motivacionPrincipal: 'crecimiento' | 'estabilidad' | 'desafio';
  estiloLiderazgo: 'directivo' | 'participativo' | 'coaching';
  
  // Campos restantes de jornada laboral (sin condiciones económicas)
  jornada: 'tiempo_completo' | 'medio_tiempo' | 'flexible';
  inicioJornada: string;
  finJornada: string;
  diasJornada: string;
  
  // Sección G: Activación
  activarPlaza: boolean;
  duracionActiva: number;
  
  // Términos y condiciones
  terminosAceptados: boolean;
}

export interface NuevaPlazaStep {
  id: number;
  title: string;
  subtitle: string;
  fields: string[];
}

export interface NuevaPlazaValidationErrors {
  [key: string]: string;
}