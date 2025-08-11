import React, { useState, useEffect } from 'react';
import { ArrowLeft, Edit, Eye, Trash2, Search, Filter, ChevronLeft, ChevronRight } from 'lucide-react';
import { NuevaPlazaData } from '../types/nuevaPlaza';
import { mockPlazasData, empresasRegistradas } from '../data/mockPlazasData';

interface ExistingPlazasListProps {
  onBack: () => void;
  onEditPlaza: (plazaId: string) => void;
}

const ITEMS_PER_PAGE = 10;

export const ExistingPlazasList: React.FC<ExistingPlazasListProps> = ({ onBack, onEditPlaza }) => {
  const [plazas, setPlazas] = useState(mockPlazasData);
  const [filteredPlazas, setFilteredPlazas] = useState(mockPlazasData);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'activa' | 'borrador' | 'vencida'>('all');
  const [companyFilter, setCompanyFilter] = useState<string>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  // Filter plazas based on search term and status
  useEffect(() => {
    let filtered = plazas;

    if (searchTerm) {
      filtered = filtered.filter(plaza =>
        plaza.nombrePuesto.toLowerCase().includes(searchTerm.toLowerCase()) ||
        plaza.areaDepartamento.toLowerCase().includes(searchTerm.toLowerCase()) ||
        plaza.jerarquia.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (statusFilter !== 'all') {
      filtered = filtered.filter(plaza => plaza.estado === statusFilter);
    }

    if (companyFilter !== 'all') {
      filtered = filtered.filter(plaza => plaza.empresa === companyFilter);
    }

    setFilteredPlazas(filtered);
    setCurrentPage(1);
  }, [searchTerm, statusFilter, companyFilter, plazas]);

  const totalPages = Math.ceil(filteredPlazas.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedPlazas = filteredPlazas.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const formatSalary = (value: number) => {
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    }).format(value) + ' USD';
  };

  const getStatusBadge = (estado: string) => {
    const statusConfig = {
      activa: { bg: 'bg-green-100', text: 'text-green-800', label: 'Activa' },
      borrador: { bg: 'bg-yellow-100', text: 'text-yellow-800', label: 'Borrador' },
      vencida: { bg: 'bg-red-100', text: 'text-red-800', label: 'Vencida' }
    };
    
    const config = statusConfig[estado as keyof typeof statusConfig];
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.bg} ${config.text}`}>
        {config.label}
      </span>
    );
  };

  const getModalidadLabel = (modalidad: string) => {
    const labels = {
      'presencial': 'Presencial',
      'remoto': 'Remoto',
      'hibrido': 'Híbrido'
    };
    return labels[modalidad as keyof typeof labels] || modalidad;
  };

  const getHorarioInfo = (plaza: NuevaPlazaData) => {
    if (plaza.tipoHorario === 'tradicional') {
      return `${plaza.horaInicio} - ${plaza.horaFin}`;
    } else {
      return `${plaza.horasPersonalizadas}h ${plaza.periodoHoras === 'semanal' ? 'sem.' : 'mes.'}`;
    }
  };

  const handleDelete = (plazaId: string) => {
    if (window.confirm('¿Está seguro de que desea eliminar esta plaza? Esta acción no se puede deshacer.')) {
      setPlazas(prev => prev.filter(plaza => plaza.id !== plazaId));
    }
  };

  const handleDuplicate = (plaza: NuevaPlazaData & { id: string }) => {
    const newPlaza = {
      ...plaza,
      id: Date.now().toString(),
      nombrePuesto: `${plaza.nombrePuesto} (Copia)`,
      fechaCreacion: new Date().toISOString().split('T')[0],
      estado: 'borrador' as const,
      activarPlaza: false
    };
    setPlazas(prev => [newPlaza, ...prev]);
  };

  const getEmpresaNombre = (empresaId: string) => {
    const empresa = empresasRegistradas.find(e => e.id === empresaId);
    return empresa ? empresa.nombre : `Empresa ${empresaId}`;
  };
  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Professional Geometric Background Pattern */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/5 via-blue-900/10 to-indigo-900/15"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,rgba(59,130,246,0.1),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_75%,rgba(99,102,241,0.08),transparent_50%)]"></div>
        
        {/* Subtle Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: `linear-gradient(rgba(15,23,42,1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(15,23,42,1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }}></div>
      </div>
      
      {/* Content Overlay */}
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center">
              <button
                onClick={onBack}
                className="mr-4 p-3 text-white bg-slate-800/90 hover:text-white hover:bg-slate-700/95 rounded-xl transition-all duration-300 backdrop-blur-sm border border-slate-600/50 shadow-lg hover:shadow-xl"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">Plazas Existentes</h1>
                <p className="text-gray-700 text-lg font-medium">Gestiona y modifica las plazas laborales creadas</p>
              </div>
            </div>
            <div className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20">
              <div className="text-sm text-white/90 font-medium">
              {filteredPlazas.length} plaza{filteredPlazas.length !== 1 ? 's' : ''} encontrada{filteredPlazas.length !== 1 ? 's' : ''}
              </div>
            </div>
          </div>

          {/* Company Filter Dropdown */}
          <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-xl border border-white/50 p-6 mb-6">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-semibold text-slate-900">Filtrar por Empresa</h3>
              <span className="text-sm text-slate-600 font-medium">
                {companyFilter === 'all' 
                  ? `${empresasRegistradas.length} empresas disponibles`
                  : `Mostrando: ${getEmpresaNombre(companyFilter)}`
                }
              </span>
            </div>
            <select
              value={companyFilter}
              onChange={(e) => setCompanyFilter(e.target.value)}
              className="w-full md:w-auto min-w-[250px] px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-500/50 focus:border-blue-500 bg-white shadow-sm font-medium transition-all duration-300"
            >
              <option value="all">Todas las Empresas</option>
              {empresasRegistradas.map((empresa) => {
                const plazasCount = plazas.filter(plaza => plaza.empresa === empresa.id).length;
                return (
                  <option key={empresa.id} value={empresa.id}>
                    {empresa.nombre} ({plazasCount} plaza{plazasCount !== 1 ? 's' : ''})
                  </option>
                );
              })}
            </select>
            
            {/* Company Filter Summary */}
            {companyFilter !== 'all' && (
              <div className="mt-4 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-base font-semibold text-blue-900">
                      {getEmpresaNombre(companyFilter)}
                    </p>
                    <p className="text-sm text-blue-700 font-medium">
                      CUIT: {empresasRegistradas.find(e => e.id === companyFilter)?.cuit}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-base font-semibold text-blue-900">
                      {filteredPlazas.length} plaza{filteredPlazas.length !== 1 ? 's' : ''}
                    </p>
                    <button
                      onClick={() => setCompanyFilter('all')}
                      className="text-sm text-blue-600 hover:text-blue-800 underline font-medium transition-colors duration-300"
                    >
                      Limpiar filtro
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Filters */}
          <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-xl border border-white/50 p-6 mb-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Buscar por puesto, área o jerarquía..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-500/50 focus:border-blue-500 bg-white shadow-sm font-medium transition-all duration-300"
                  />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Filter className="w-5 h-5 text-slate-400" />
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as any)}
                  className="px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-500/50 focus:border-blue-500 bg-white shadow-sm font-medium transition-all duration-300"
                >
                  <option value="all">Todos los estados</option>
                  <option value="activa">Activas</option>
                  <option value="borrador">Borradores</option>
                  <option value="vencida">Vencidas</option>
                </select>
              </div>
            </div>
            
            {/* Active Filters Summary */}
            {(searchTerm || statusFilter !== 'all' || companyFilter !== 'all') && (
              <div className="mt-6 pt-4 border-t border-slate-200">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm text-slate-700 font-semibold">Filtros activos:</span>
                  {searchTerm && (
                    <span className="inline-flex items-center px-3 py-1.5 rounded-full text-sm font-semibold bg-blue-100 text-blue-800 border border-blue-200">
                      Búsqueda: "{searchTerm}"
                      <button
                        onClick={() => setSearchTerm('')}
                        className="ml-2 text-blue-600 hover:text-blue-800 transition-colors duration-300"
                      >
                        ×
                      </button>
                    </span>
                  )}
                  {statusFilter !== 'all' && (
                    <span className="inline-flex items-center px-3 py-1.5 rounded-full text-sm font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200">
                      Estado: {statusFilter}
                      <button
                        onClick={() => setStatusFilter('all')}
                        className="ml-2 text-emerald-600 hover:text-emerald-800 transition-colors duration-300"
                      >
                        ×
                      </button>
                    </span>
                  )}
                  {companyFilter !== 'all' && (
                    <span className="inline-flex items-center px-3 py-1.5 rounded-full text-sm font-semibold bg-purple-100 text-purple-800 border border-purple-200">
                      Empresa: {getEmpresaNombre(companyFilter)}
                      <button
                        onClick={() => setCompanyFilter('all')}
                        className="ml-2 text-purple-600 hover:text-purple-800 transition-colors duration-300"
                      >
                        ×
                      </button>
                    </span>
                  )}
                  <button
                    onClick={() => {
                      setSearchTerm('');
                      setStatusFilter('all');
                      setCompanyFilter('all');
                    }}
                    className="text-sm text-slate-500 hover:text-slate-700 underline font-medium transition-colors duration-300"
                  >
                    Limpiar todos
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Table */}
          <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-xl border border-white/50 overflow-hidden">
            {isLoading ? (
              <div className="flex items-center justify-center py-12">
                <div className="animate-spin rounded-full h-10 w-10 border-b-3 border-blue-600"></div>
                <span className="ml-3 text-slate-700 font-medium text-lg">Cargando plazas...</span>
              </div>
            ) : paginatedPlazas.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-slate-400 mb-4">
                  <Search className="w-16 h-16 mx-auto" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">No se encontraron plazas</h3>
                <p className="text-slate-600 font-medium">
                  {searchTerm || statusFilter !== 'all' 
                    ? 'Intenta ajustar los filtros de búsqueda'
                    : 'Aún no hay plazas creadas'
                  }
                </p>
              </div>
            ) : (
              <>
                <div className="responsive-table-container">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700 uppercase tracking-wider">
                          Puesto
                        </th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700 uppercase tracking-wider">
                          Área/Departamento
                        </th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700 uppercase tracking-wider">
                          Jerarquía
                        </th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700 uppercase tracking-wider">
                          Modalidad
                        </th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700 uppercase tracking-wider">
                          Horario
                        </th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700 uppercase tracking-wider">
                          Salario
                        </th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700 uppercase tracking-wider">
                          Estado
                        </th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700 uppercase tracking-wider">
                          Fecha Creación
                        </th>
                        <th className="px-6 py-4 text-right text-sm font-semibold text-slate-700 uppercase tracking-wider">
                          Acciones
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {paginatedPlazas.map((plaza) => (
                        <tr key={plaza.id} className="hover:bg-slate-50/80 transition-colors duration-300">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm font-semibold text-slate-900">{plaza.nombrePuesto}</div>
                            <div className="text-sm text-slate-600 truncate max-w-xs font-medium">
                              {getEmpresaNombre(plaza.empresa)} • {plaza.descripcionLarga.substring(0, 40)}...
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-900 font-medium">
                            {plaza.areaDepartamento}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-900 font-medium">
                            {plaza.jerarquia}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-900 font-medium">
                            {getModalidadLabel(plaza.modalidad)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-900 font-medium">
                            {getHorarioInfo(plaza)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-slate-900">
                            {formatSalary(plaza.salario)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            {getStatusBadge(plaza.estado)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600 font-medium">
                            {new Date(plaza.fechaCreacion).toLocaleDateString('es-AR')}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                            <div className="flex items-center justify-end space-x-2">
                              <button
                                onClick={() => onEditPlaza(plaza.id)}
                                className="text-blue-600 hover:text-blue-900 p-2 rounded-lg hover:bg-blue-50 transition-all duration-300 border border-transparent hover:border-blue-200"
                                title="Editar plaza"
                              >
                                <Edit className="w-5 h-5" />
                              </button>
                              <button
                                onClick={() => handleDuplicate(plaza)}
                                className="text-emerald-600 hover:text-emerald-900 p-2 rounded-lg hover:bg-emerald-50 transition-all duration-300 border border-transparent hover:border-emerald-200"
                                title="Duplicar plaza"
                              >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                                </svg>
                              </button>
                              <button
                                onClick={() => handleDelete(plaza.id)}
                                className="text-red-600 hover:text-red-900 p-2 rounded-lg hover:bg-red-50 transition-all duration-300 border border-transparent hover:border-red-200"
                                title="Eliminar plaza"
                              >
                                <Trash2 className="w-5 h-5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="bg-white px-4 py-3 flex items-center justify-between border-t border-gray-200 sm:px-6">
                    <div className="flex-1 flex justify-between sm:hidden">
                      <button
                        onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                        disabled={currentPage === 1}
                        className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Anterior
                      </button>
                      <button
                        onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                        disabled={currentPage === totalPages}
                        className="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Siguiente
                      </button>
                    </div>
                    <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
                      <div>
                        <p className="text-sm text-gray-700">
                          Mostrando <span className="font-medium">{startIndex + 1}</span> a{' '}
                          <span className="font-medium">
                            {Math.min(startIndex + ITEMS_PER_PAGE, filteredPlazas.length)}
                          </span>{' '}
                          de <span className="font-medium">{filteredPlazas.length}</span> resultados
                        </p>
                      </div>
                      <div>
                        <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px">
                          <button
                            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                            disabled={currentPage === 1}
                            className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            <ChevronLeft className="h-5 w-5" />
                          </button>
                          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                            <button
                              key={page}
                              onClick={() => setCurrentPage(page)}
                              className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium ${
                                page === currentPage
                                  ? 'z-10 bg-blue-50 border-blue-500 text-blue-600'
                                  : 'bg-white border-gray-300 text-gray-500 hover:bg-gray-50'
                              }`}
                            >
                              {page}
                            </button>
                          ))}
                          <button
                            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                            disabled={currentPage === totalPages}
                            className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            <ChevronRight className="h-5 w-5" />
                          </button>
                        </nav>
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};