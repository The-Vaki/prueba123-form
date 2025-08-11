import React, { useEffect } from 'react';
import { NuevaPlazaData, NuevaPlazaValidationErrors, TecnologiaDetalle } from '../../types/nuevaPlaza';
import { TagSelector } from '../inputs/TagSelector';
import { Slider } from '../inputs/Slider';
import { Code, Settings } from 'lucide-react';

interface NuevaPlazaStep4Props {
  data: NuevaPlazaData;
  onChange: (data: Partial<NuevaPlazaData>) => void;
  errors: NuevaPlazaValidationErrors;
  onFieldBlur: (fieldName: string) => void;
  onFieldFocus: (fieldName: string) => void;
  touchedFields: Set<string>;
}

export const NuevaPlazaStep4: React.FC<NuevaPlazaStep4Props> = ({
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

  const tecnologiasDisponibles = [
    'React', 'Node.js', 'Python', 'Java', 'JavaScript', 'TypeScript', 'Angular', 'Vue.js',
    'Docker', 'Kubernetes', 'AWS', 'Azure', 'MongoDB', 'PostgreSQL', 'MySQL', 'Redis',
    'Git', 'Jenkins', 'Terraform', 'Linux', 'Nginx', 'Apache', 'Elasticsearch', 'GraphQL',
    'REST APIs', 'Microservices', 'Agile', 'Scrum', 'TDD', 'CI/CD'
  ];

  // Sincronizar tecnologías seleccionadas con detalles
  useEffect(() => {
    const nuevosDetalles: TecnologiaDetalle[] = data.tecnologias.map(tech => {
      const existente = data.detalleTecnologias.find(d => d.nombre === tech);
      return existente || {
        nombre: tech,
        tiempoMinimo: 1,
        porcentajeDominio: 50,
        proyectosAplicados: 0,
        importancia: 'deseable' as const
      };
    });
    
    if (JSON.stringify(nuevosDetalles) !== JSON.stringify(data.detalleTecnologias)) {
      onChange({ detalleTecnologias: nuevosDetalles });
    }
  }, [data.tecnologias, data.detalleTecnologias, onChange]);

  const updateTecnologiaDetalle = (nombre: string, campo: keyof TecnologiaDetalle, valor: any) => {
    const nuevosDetalles = data.detalleTecnologias.map(detalle => 
      detalle.nombre === nombre 
        ? { ...detalle, [campo]: valor }
        : detalle
    );
    onChange({ detalleTecnologias: nuevosDetalles });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">4. Tecnologías y Herramientas</h2>
        <p className="text-gray-600">Especifique las tecnologías requeridas y su nivel de importancia.</p>
      </div>

      <div className="bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-lg p-6">
        <div className="flex items-center mb-4">
          <Code className="h-5 w-5 text-purple-600 mr-2" />
          <h3 className="text-lg font-semibold text-gray-900">Selección de Tecnologías</h3>
        </div>
        
        <div onBlur={() => onFieldBlur('tecnologias')} onFocus={() => onFieldFocus('tecnologias')}>
          <TagSelector
            label="Tecnologías / Herramientas *"
            selectedTags={data.tecnologias}
            availableTags={tecnologiasDisponibles}
            onChange={(tecnologias) => onChange({ tecnologias })}
            error={shouldShowError('tecnologias') ? errors.tecnologias : undefined}
            placeholder="Seleccionar tecnologías requeridas..."
          />
        </div>
      </div>

      {data.tecnologias.length > 0 && (
        <div className="space-y-6">
          <div className="flex items-center mb-4">
            <Settings className="h-5 w-5 text-blue-600 mr-2" />
            <h3 className="text-lg font-semibold text-gray-900">Detalle por Tecnología</h3>
          </div>

          {data.detalleTecnologias.map((detalle) => (
            <div key={detalle.nombre} className="bg-white border border-gray-200 rounded-lg p-6">
              <h4 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
                <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-md text-sm mr-2">
                  {detalle.nombre}
                </span>
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tiempo mínimo de uso (años)
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="20"
                    step="0.5"
                    value={detalle.tiempoMinimo}
                    onChange={(e) => updateTecnologiaDetalle(detalle.nombre, 'tiempoMinimo', parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Proyectos aplicados (opcional)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={detalle.proyectosAplicados}
                    onChange={(e) => updateTecnologiaDetalle(detalle.nombre, 'proyectosAplicados', parseInt(e.target.value) || 0)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                <div className="md:col-span-2">
                  <Slider
                    label="Porcentaje estimado de dominio"
                    value={detalle.porcentajeDominio}
                    onChange={(value) => updateTecnologiaDetalle(detalle.nombre, 'porcentajeDominio', value)}
                    min={0}
                    max={100}
                    step={5}
                    formatValue={(val) => `${val}%`}
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Importancia
                  </label>
                  <div className="grid grid-cols-2 gap-4">
                    <label className="relative">
                      <input
                        type="radio"
                        name={`importancia-${detalle.nombre}`}
                        value="excluyente"
                        checked={detalle.importancia === 'excluyente'}
                        onChange={(e) => updateTecnologiaDetalle(detalle.nombre, 'importancia', e.target.value as 'excluyente' | 'deseable')}
                        className="sr-only"
                      />
                      <div className={`p-3 border-2 rounded-lg cursor-pointer transition-all ${
                        detalle.importancia === 'excluyente' 
                          ? 'border-red-500 bg-red-50' 
                          : 'border-gray-200 hover:border-gray-300'
                      }`}>
                        <div className="font-medium text-gray-900">Excluyente</div>
                        <div className="text-sm text-gray-600">Requisito obligatorio</div>
                      </div>
                    </label>

                    <label className="relative">
                      <input
                        type="radio"
                        name={`importancia-${detalle.nombre}`}
                        value="deseable"
                        checked={detalle.importancia === 'deseable'}
                        onChange={(e) => updateTecnologiaDetalle(detalle.nombre, 'importancia', e.target.value as 'excluyente' | 'deseable')}
                        className="sr-only"
                      />
                      <div className={`p-3 border-2 rounded-lg cursor-pointer transition-all ${
                        detalle.importancia === 'deseable' 
                          ? 'border-green-500 bg-green-50' 
                          : 'border-gray-200 hover:border-gray-300'
                      }`}>
                        <div className="font-medium text-gray-900">Deseable</div>
                        <div className="text-sm text-gray-600">Preferible pero no obligatorio</div>
                      </div>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-blue-400" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-blue-800">
              Configuración de Requisitos
            </h3>
            <div className="mt-2 text-sm text-blue-700">
              <p>
                <strong>Excluyente:</strong> El candidato debe cumplir obligatoriamente con este requisito.
                <br />
                <strong>Deseable:</strong> Se valorará positivamente pero no es eliminatorio.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};