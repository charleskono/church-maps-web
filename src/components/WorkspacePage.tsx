import React, { useState, useEffect } from 'react';
import { Link } from 'react-router';
import { seedMockData } from '../utils/seedData';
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
import { WorkspaceLayout } from './layout/WorkspaceLayout';

const workspaceStyles = `
  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-6px); }
  }
  .card-float:hover {
    animation: float 2s ease-in-out infinite;
  }
`;

export function WorkspacePage() {
  const [selectedModule, setSelectedModule] = useState<string | null>(null);

  useEffect(() => {
    seedMockData();
  }, []);

  const modules = [
    {
      id: 'songs',
      name: 'Músicas',
      description: 'Gerencie suas cifras e repertório musical',
      icon: MusicalNoteIcon,
      color: 'from-blue-500 to-indigo-600',
      href: '/songs'
    },
    {
      id: 'scales',
      name: 'Escalas',
      description: 'Planeje as escalas das bandas por data',
      icon: ScaleIcon,
      color: 'from-purple-500 to-violet-600',
      href: '/scales'
    },
    {
      id: 'musicians',
      name: 'Músicos',
      description: 'Cadastre e gerencie os músicos da igreja',
      icon: UsersIcon,
      color: 'from-orange-500 to-red-600',
      href: '/musicians'
    },
    {
      id: 'bands',
      name: 'Bandas',
      description: 'Configure bandas e seus cronogramas',
      icon: UserGroupIcon,
      color: 'from-indigo-500 to-blue-600',
      href: '/bands'
    },
    {
      id: 'devotionals',
      name: 'Devocionais',
      description: 'Reflexões e estudos bíblicos para o louvor',
      icon: BookOpenIcon,
      color: 'from-teal-500 to-emerald-600',
      href: '/devotionals'
    },
    {
      id: 'settings',
      name: 'Configurações',
      description: 'Ajustes e preferências da aplicação',
      icon: CogIcon,
      color: 'from-gray-500 to-slate-600',
      href: '/settings'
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

  const handleModuleSelect = (module: typeof modules[0]) => {
    setSelectedModule(module.id);
    setTimeout(() => {
      window.location.href = module.href;
    }, 300);
  };

  const handleQuickAction = (action: typeof quickActions[0]) => {
    console.log(`Ação rápida: ${action.name}`);
  };

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: workspaceStyles }} />
      <WorkspaceLayout title="Church Maps" subtitle="">
        {/* Grid unificado para mobile e desktop */}
        <div className="w-full px-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 max-w-5xl mx-auto">
            {modules.map((module) => {
              const IconComponent = module.icon;
              
              return (
                <Link
                  key={module.id}
                  to={module.href}
                  className={`aspect-square bg-gradient-to-br ${module.color} rounded-2xl shadow-lg hover:shadow-2xl transition-all hover:scale-105 active:scale-95 flex flex-col items-center justify-center text-center p-6 lg:p-8 gap-3 lg:gap-4 group`}
                >
                  <IconComponent className="w-12 h-12 lg:w-16 lg:h-16 text-white drop-shadow-lg group-hover:scale-110 transition-transform" />
                  <div>
                    <h3 className="text-sm lg:text-base font-bold text-white leading-tight drop-shadow-md">{module.name}</h3>
                    <p className="text-xs text-white/80 mt-1 hidden lg:block">{module.description}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </WorkspaceLayout>
    </>
  );
}
