import React from 'react';
import { Link, useLocation } from 'react-router';
import { 
  HomeIcon, 
  PlusIcon,
  MusicalNoteIcon,
  MapIcon,
  CogIcon,
  ScaleIcon,
  UserGroupIcon,
  UsersIcon
} from '@heroicons/react/24/outline';

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
  onCreateSong: () => void;
  onCreateMap: () => void;
}

export function Sidebar({ isOpen, onToggle, onCreateSong, onCreateMap }: SidebarProps) {
  const location = useLocation();

  const navigationItems = [
    {
      name: 'Início',
      href: '/',
      icon: HomeIcon,
      current: location.pathname === '/'
    },
    {
      name: 'Músicas',
      href: '/songs',
      icon: MusicalNoteIcon,
      current: location.pathname.startsWith('/songs')
    },
    {
      name: 'Mapas',
      href: '/maps',
      icon: MapIcon,
      current: location.pathname.startsWith('/maps')
    },
    {
      name: 'Escalas',
      href: '/scales',
      icon: ScaleIcon,
      current: location.pathname.startsWith('/scales')
    },
    {
      name: 'Músicos',
      href: '/musicians',
      icon: UsersIcon,
      current: location.pathname.startsWith('/musicians')
    },
    {
      name: 'Bandas',
      href: '/bands',
      icon: UserGroupIcon,
      current: location.pathname.startsWith('/bands')
    },
    {
      name: 'Configurações',
      href: '/settings',
      icon: CogIcon,
      current: location.pathname.startsWith('/settings')
    }
  ];

  return (
    <div className="fixed left-0 top-0 z-50 h-full w-16 bg-white border-r border-gray-200">
      <div className="flex flex-col h-full">
        {/* Logo */}
        <div className="flex items-center justify-center h-16 border-b border-gray-200">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">CM</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-2 py-4 space-y-1">
          {navigationItems.map((item) => (
            <Link
              key={item.name}
              to={item.href}
              className={`group relative flex items-center justify-center p-3 rounded-lg transition-all duration-150 ${
                item.current
                  ? 'bg-blue-50 text-blue-600'
                  : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700'
              }`}
              title={item.name}
            >
              <item.icon className="h-5 w-5" />
              
              {/* Tooltip */}
              <div className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity duration-150 pointer-events-none whitespace-nowrap z-50">
                {item.name}
              </div>
            </Link>
          ))}
        </nav>

        {/* Create Actions */}
        <div className="px-2 pb-4 space-y-1">
          <button
            onClick={onCreateSong}
            className="group relative flex items-center justify-center p-3 rounded-lg text-gray-500 hover:bg-gray-50 hover:text-gray-700 transition-all duration-150"
            title="Criar Cifra"
          >
            <PlusIcon className="h-5 w-5" />
            
            {/* Tooltip */}
            <div className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity duration-150 pointer-events-none whitespace-nowrap z-50">
              Criar Cifra
            </div>
          </button>
          
          <button
            onClick={onCreateMap}
            className="group relative flex items-center justify-center p-3 rounded-lg text-gray-500 hover:bg-gray-50 hover:text-gray-700 transition-all duration-150"
            title="Criar Mapa"
          >
            <MapIcon className="h-5 w-5" />
            
            {/* Tooltip */}
            <div className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity duration-150 pointer-events-none whitespace-nowrap z-50">
              Criar Mapa
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}

