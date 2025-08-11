import React from 'react';
import { Briefcase, Plus, Building, Users, Clock, DollarSign, Edit, Shield, Target, Zap, Award } from 'lucide-react';

interface NuevaPlazaLandingProps {
  onStartForm: () => void;
  onModifyExisting: () => void;
}

export const NuevaPlazaLanding: React.FC<NuevaPlazaLandingProps> = ({ onStartForm, onModifyExisting }) => {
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
      <div className="relative z-10">
        <div className="container mx-auto px-6 py-8">
          <div className="max-w-7xl mx-auto">
            
            {/* Hero Section with Enhanced Logo */}
            <div className="text-center mb-12">
              {/* Premium Logo Container */}
              <div className="mb-8">
                <a 
                  href="https://ingauss.com/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-block group"
                >
                  <div className="relative p-8 bg-white rounded-2xl shadow-xl border border-slate-200/50 backdrop-blur-sm transition-all duration-300 hover:shadow-2xl hover:scale-[1.02] hover:border-blue-200/70">
                    {/* Subtle glow effect */}
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500/10 via-indigo-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    
                    <img 
                      src="/image.png" 
                      alt="InGauss Company Logo" 
                      className="relative z-10 w-28 h-28 md:w-36 md:h-36 lg:w-44 lg:h-44 object-contain mx-auto"
                    />
                  </div>
                </a>
                
                {/* Brand Identity Section */}
                <div className="max-w-4xl mx-auto mt-8">
                  <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4 leading-tight tracking-tight">
                    Sistema de Gestión de
                    <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                      Plazas Laborales
                    </span>
                  </h1>
                  
                  <p className="text-lg md:text-xl text-slate-600 mb-8 max-w-3xl mx-auto leading-relaxed font-medium">
                    Plataforma integral para crear y gestionar oportunidades laborales con 
                    <span className="text-blue-700 font-semibold"> precisión</span> y 
                    <span className="text-indigo-700 font-semibold"> eficiencia</span>
                  </p>
                </div>
              </div>

              {/* Enhanced Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
                <button
                  onClick={onStartForm}
                  className="group relative inline-flex items-center px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-700 rounded-xl shadow-lg hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-blue-300/50 focus:ring-offset-2 transition-all duration-300 hover:from-blue-700 hover:to-indigo-800 transform hover:scale-[1.02] min-w-[280px]"
                >
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-400/20 to-indigo-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <Plus className="w-6 h-6 mr-3 relative z-10" />
                  <span className="relative z-10">Crear Nueva Plaza</span>
                </button>
                
                <button
                  onClick={onModifyExisting}
                  className="group relative inline-flex items-center px-8 py-4 text-lg font-semibold text-slate-700 bg-white border-2 border-slate-300 rounded-xl shadow-lg hover:shadow-xl hover:bg-slate-50 hover:border-slate-400 focus:outline-none focus:ring-4 focus:ring-slate-300/50 focus:ring-offset-2 transition-all duration-300 transform hover:scale-[1.02] min-w-[280px]"
                >
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-slate-100/50 to-blue-100/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <Edit className="w-6 h-6 mr-3 relative z-10" />
                  <span className="relative z-10">Gestionar Plazas Existentes</span>
                </button>
              </div>
            </div>

            {/* Enhanced Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: Building,
                  title: "Gestión Empresarial",
                  description: "Administre múltiples empresas con perfiles completos y documentación centralizada",
                  gradient: "from-blue-500 to-blue-600",
                  bgGradient: "from-blue-50 to-blue-100"
                },
                {
                  icon: Target,
                  title: "Perfiles Precisos",
                  description: "Defina requisitos técnicos y competencias con especificaciones detalladas",
                  gradient: "from-emerald-500 to-emerald-600",
                  bgGradient: "from-emerald-50 to-emerald-100"
                },
                {
                  icon: Zap,
                  title: "Modalidades Flexibles",
                  description: "Configure trabajo presencial, remoto o híbrido según necesidades específicas",
                  gradient: "from-purple-500 to-purple-600",
                  bgGradient: "from-purple-50 to-purple-100"
                },
                {
                  icon: Award,
                  title: "Condiciones Transparentes",
                  description: "Establezca salarios, horarios y términos contractuales con total claridad",
                  gradient: "from-orange-500 to-orange-600",
                  bgGradient: "from-orange-50 to-orange-100"
                }
              ].map((feature, index) => (
                <div key={index} className="group relative">
                  <div className={`h-full bg-gradient-to-br ${feature.bgGradient} rounded-xl shadow-lg border border-white/50 p-6 text-center transition-all duration-300 hover:shadow-xl hover:scale-[1.02] backdrop-blur-sm`}>
                    {/* Icon Container */}
                    <div className={`w-14 h-14 bg-gradient-to-br ${feature.gradient} rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <feature.icon className="w-7 h-7 text-white" />
                    </div>
                    
                    {/* Content */}
                    <h3 className="text-lg font-bold text-slate-900 mb-3 group-hover:text-slate-800 transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed font-medium group-hover:text-slate-700 transition-colors">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Professional Footer Accent */}
            <div className="mt-12 text-center">
              <div className="inline-flex items-center px-6 py-3 bg-white/70 backdrop-blur-sm rounded-full border border-slate-200/50 shadow-lg">
                <Shield className="w-5 h-5 text-blue-600 mr-2" />
                <span className="text-sm font-medium text-slate-700">
                  Plataforma segura y confiable para gestión de talento
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};