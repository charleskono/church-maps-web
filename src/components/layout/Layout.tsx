import React, { useState } from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { CreateSongModal } from '../modals/CreateSongModal';
import { CreateMapModal } from '../modals/CreateMapModal';

interface LayoutProps {
  children: React.ReactNode;
}

interface SongData {
  title: string;
  artist: string;
  key: string;
  chords: string;
}

interface MapData {
  songId: string;
  key: string;
  notes: string;
}

export function Layout({ children }: LayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [createSongModalOpen, setCreateSongModalOpen] = useState(false);
  const [createMapModalOpen, setCreateMapModalOpen] = useState(false);

  const handleCreateSong = (songData: SongData) => {
    console.log('Criando nova cifra:', songData);
    // Aqui você adicionaria a lógica para salvar a cifra
  };

  const handleCreateMap = (mapData: MapData) => {
    console.log('Criando novo mapa:', mapData);
    // Aqui você adicionaria a lógica para salvar o mapa
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Dock Sidebar */}
      <Sidebar 
        isOpen={sidebarOpen} 
        onToggle={() => setSidebarOpen(!sidebarOpen)}
        onCreateSong={() => setCreateSongModalOpen(true)}
        onCreateMap={() => setCreateMapModalOpen(true)}
      />
      
      {/* Conteúdo principal */}
      <div className="ml-16">
        <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
        
        <main className="p-6">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>

      {/* Modais */}
      <CreateSongModal
        isOpen={createSongModalOpen}
        onClose={() => setCreateSongModalOpen(false)}
        onSubmit={handleCreateSong}
      />
      
      <CreateMapModal
        isOpen={createMapModalOpen}
        onClose={() => setCreateMapModalOpen(false)}
        onSubmit={handleCreateMap}
      />
    </div>
  );
}
