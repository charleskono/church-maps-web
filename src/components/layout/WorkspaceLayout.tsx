import React from 'react';
import { Logo } from '../ui/Logo';
import { ModalProvider, ModalTaskbar } from '../ui/modal';

interface WorkspaceLayoutProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  showBackButton?: boolean;
  onBackClick?: () => void;
}

export function WorkspaceLayout({ 
  children, 
  title = "Church Maps",
  subtitle = "Sistema de Gestão Musical",
  showBackButton = false,
  onBackClick
}: WorkspaceLayoutProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-gray-100 flex flex-col items-center justify-start sm:justify-center p-4 sm:p-6 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-gray-100"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.03),transparent_50%)]"></div>
      
      <div className="w-full relative z-10 flex flex-col items-center justify-start sm:justify-center max-w-7xl py-4 sm:py-0">
        {/* Header with Logo and Title */}
        <div className="flex flex-col items-center mb-8 sm:mb-12 w-full">
          <div className="flex items-center justify-between w-full px-2 sm:px-0 mb-2">
            {showBackButton ? (
              <button
                onClick={onBackClick}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors flex-shrink-0"
              >
                <svg className="w-5 h-5 sm:w-6 sm:h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
            ) : <div className="w-9 sm:w-0" />}
            
            <div className="flex items-center justify-center flex-1 gap-2">
              <Logo size="md" />
              <h1 className="text-lg sm:text-4xl font-bold text-gray-900 tracking-wide">{title}</h1>
            </div>
            
            <div className="w-9 sm:w-0" />
          </div>
          
          {subtitle && (
            <div className="flex items-center justify-between w-full px-2 sm:px-0">
              <div className="w-9 sm:w-0" />
              <p className="text-[10px] sm:text-base text-gray-500 text-center flex-1 ml-9 sm:ml-11">{subtitle}</p>
              <div className="w-9 sm:w-0" />
            </div>
          )}
        </div>

        {/* Content */}
        <div className="w-full">
          {children}
        </div>


      </div>
      
      {/* Modal System */}
      <ModalProvider />
      <ModalTaskbar />
    </div>
  );
}
