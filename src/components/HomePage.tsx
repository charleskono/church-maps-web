import React, { useState, useEffect } from 'react';
import { Link } from 'react-router';
import { 
  MusicalNoteIcon, 
  MapIcon, 
  ScaleIcon, 
  UsersIcon, 
  UserGroupIcon,
  PlusIcon,
  CogIcon,
  BookOpenIcon
} from '@heroicons/react/24/outline';

const workspaceStyles = `
  @keyframes entrance-fade {
    0% { opacity: 0; transform: translateY(30px) scale(0.95); }
    100% { opacity: 1; transform: translateY(0) scale(1); }
  }
  .entrance-animation {
    animation: entrance-fade 1s ease-out 0.2s both;
  }
  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-6px); }
  }
  .card-float:hover {
    animation: float 2s ease-in-out infinite;
  }
`;

export function HomePage() {
  const [selectedModule, setSelectedModule] = useState<string | null>(null);
  const [showEntrance, setShowEntrance] = useState(true);

  const modules = [
    {
      id: 'songs',
      name: 'Músicas',
      description: 'Gerencie suas cifras e repertório musical',
      icon: MusicalNoteIcon,
      color: 'from-blue-500 to-indigo-600',
      href: '/songs',
      stats: '24 músicas'
    },
    {
      id: 'scales',
      name: 'Escalas',
      description: 'Planeje as escalas das bandas por data',
      icon: ScaleIcon,
      color: 'from-purple-500 to-violet-600',
      href: '/scales',
      stats: '5 escalas ativas'
    },
    {
      id: 'musicians',
      name: 'Músicos',
      description: 'Cadastre e gerencie os músicos da igreja',
      icon: UsersIcon,
      color: 'from-orange-500 to-red-600',
      href: '/musicians',
      stats: '12 músicos'
    },
    {
      id: 'bands',
      name: 'Bandas',
      description: 'Configure bandas e seus cronogramas',
      icon: UserGroupIcon,
      color: 'from-indigo-500 to-blue-600',
      href: '/bands',
      stats: '3 bandas'
    },
    {
      id: 'devotionals',
      name: 'Devocionais',
      description: 'Reflexões e estudos bíblicos para o louvor',
      icon: BookOpenIcon,
      color: 'from-teal-500 to-emerald-600',
      href: '/devotionals',
      stats: 'Bíblia & Estudos'
    },
    {
      id: 'settings',
      name: 'Configurações',
      description: 'Ajustes e preferências da aplicação',
      icon: CogIcon,
      color: 'from-gray-500 to-slate-600',
      href: '/settings',
      stats: 'Sistema'
    }
  ];

  const quickActions = [
    {
      id: 'create-song',
      name: 'Criar Cifra',
      description: 'Adicionar música ao repertório',
      icon: PlusIcon,
      color: 'from-blue-500 to-indigo-600'
    },
    {
      id: 'create-scale',
      name: 'Criar Escala',
      description: 'Organizar nova escala',
      icon: ScaleIcon,
      color: 'from-purple-500 to-violet-600'
    }
  ];

  useEffect(() => {
    // Efeito de entrada após carregar
    setTimeout(() => {
      setShowEntrance(false);
    }, 1000);
  }, []);

  const handleModuleSelect = (module: typeof modules[0]) => {
    setSelectedModule(module.id);
    setTimeout(() => {
      // Navegar para a página
      window.location.href = module.href;
    }, 300);
  };

  const handleQuickAction = (action: typeof quickActions[0]) => {
    console.log(`Ação rápida: ${action.name}`);
    // Aqui você pode implementar a lógica para abrir modais ou navegar
  };

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: workspaceStyles }} />
      <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-800 via-gray-900 to-black"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_50%)]"></div>
        
        <div className={`w-full relative z-10 flex flex-col items-center justify-center ${!showEntrance ? 'entrance-animation' : 'opacity-0'}`}>
          {/* Cards acima do logo */}
          <div className="flex justify-center gap-6 mb-8">
            {modules.slice(0, 2).map((module) => {
              const IconComponent = module.icon;
              const isSelected = selectedModule === module.id;
              
              return (
                <Link
                  key={module.id}
                  to={module.href}
                  className={`
                    transition-all duration-300 group flex flex-col items-center justify-center p-6 w-32
                    ${isSelected ? 'scale-105' : 'hover:scale-105'}
                    ${selectedModule && !isSelected ? 'opacity-50' : ''}
                  `}
                >
                  <div className={`w-20 h-20 bg-gradient-to-r ${module.color} rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300 card-float`}>
                    <IconComponent className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-sm font-medium text-white text-center whitespace-nowrap">{module.name}</h3>
                  <p className="text-xs text-white/60 text-center mt-1">{module.stats}</p>
                </Link>
              );
            })}
          </div>

          {/* Logo centralizado */}
          <div className="flex items-center justify-center mb-8">
            <div className="flex items-center">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center mr-4">
                <MusicalNoteIcon className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-4xl font-bold text-white tracking-wide">Church</h1>
                <h2 className="text-2xl font-semibold text-blue-300 ml-1">Maps</h2>
              </div>
            </div>
          </div>

          {/* Cards abaixo do logo */}
          <div className="flex justify-center gap-6 mb-16">
            {modules.slice(2, 5).map((module) => {
              const IconComponent = module.icon;
              const isSelected = selectedModule === module.id;
              
              return (
                <Link
                  key={module.id}
                  to={module.href}
                  className={`
                    transition-all duration-300 group flex flex-col items-center justify-center p-6 w-32
                    ${isSelected ? 'scale-105' : 'hover:scale-105'}
                    ${selectedModule && !isSelected ? 'opacity-50' : ''}
                  `}
                >
                  <div className={`w-20 h-20 bg-gradient-to-r ${module.color} rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300 card-float`}>
                    <IconComponent className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-sm font-medium text-white text-center whitespace-nowrap">{module.name}</h3>
                  <p className="text-xs text-white/60 text-center mt-1">{module.stats}</p>
                </Link>
              );
            })}
          </div>

          {/* Quick Actions */}
          <div className="flex justify-center gap-4 mb-8">
            {quickActions.map((action) => {
              const IconComponent = action.icon;
              
              return (
                <button
                  key={action.id}
                  onClick={() => handleQuickAction(action)}
                  className="transition-all duration-300 group flex items-center space-x-3 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-2xl px-6 py-3 hover:bg-white/10"
                >
                  <div className={`w-10 h-10 bg-gradient-to-r ${action.color} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <IconComponent className="w-5 h-5 text-white" />
                  </div>
                  <div className="text-left">
                    <h3 className="text-white text-sm font-medium">{action.name}</h3>
                    <p className="text-white/60 text-xs">{action.description}</p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* User Info */}
          <div className="flex items-center justify-center">
            <div className="flex items-center space-x-4 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-2xl px-6 py-3">
              <div className="w-12 h-12 bg-gradient-to-br from-white/20 to-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/20 shadow-xl">
                <span className="text-white font-bold text-lg">CM</span>
              </div>
              <div className="text-left">
                <p className="text-white text-base font-medium">Church Maps</p>
                <p className="text-white/60 text-sm">Sistema de Gestão Musical</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

