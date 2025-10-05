import React, { useState, useEffect } from 'react';
import { WorkspaceLayout } from '../layout/WorkspaceLayout';
import { MusicalNoteIcon, PlusIcon, MagnifyingGlassIcon, StarIcon } from '@heroicons/react/24/outline';
import { StarIcon as StarIconSolid } from '@heroicons/react/24/solid';
import { useModalStore } from '../../stores/modalStore';
import { SongViewer } from './SongViewer';
import { SongForm } from './SongForm';

export function SongsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSong, setSelectedSong] = useState<any>(null);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingSong, setEditingSong] = useState<any>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showOnlyFavorites, setShowOnlyFavorites] = useState(false);
  const { openModal, closeModal } = useModalStore();
  const [songs, setSongs] = useState<any[]>([]);

  // Carregar músicas do localStorage
  useEffect(() => {
    const savedSongs = localStorage.getItem('church-songs');
    if (savedSongs) {
      setSongs(JSON.parse(savedSongs));
    } else {
      // Dados iniciais
      const initialSongs = [
        { id: 1, title: 'Amazing Grace', artist: 'John Newton', key: 'C', tempo: '80 BPM', timeSignature: '4/4', bpm: 80, favorite: false, tags: ['Clássico'], createdAt: Date.now(), link: 'https://www.youtube.com/watch?v=CDdvReNKKuk' },
        { id: 2, title: 'How Great Thou Art', artist: 'Stuart Hine', key: 'G', tempo: '70 BPM', timeSignature: '3/4', bpm: 70, favorite: false, tags: ['Louvor'], createdAt: Date.now(), link: 'https://www.youtube.com/watch?v=Cc9mJiJXUl8' },
        { id: 3, title: 'Great is Thy Faithfulness', artist: 'Thomas Chisholm', key: 'F', tempo: '75 BPM', timeSignature: '4/4', bpm: 75, favorite: false, tags: ['Adoração'], createdAt: Date.now(), link: '' },
        { id: 4, title: 'Blessed Be Your Name', artist: 'Matt Redman', key: 'D', tempo: '85 BPM', timeSignature: '4/4', bpm: 85, favorite: false, tags: ['Louvor'], createdAt: Date.now(), link: 'https://www.youtube.com/watch?v=DXDGE_lRI0E' },
        { id: 5, title: '10,000 Reasons', artist: 'Matt Redman', key: 'A', tempo: '90 BPM', timeSignature: '6/8', bpm: 90, favorite: false, tags: ['Adoração'], createdAt: Date.now(), link: 'https://www.youtube.com/watch?v=DXDGE_lRI0E' },
        { id: 6, title: 'Here I Am to Worship', artist: 'Tim Hughes', key: 'E', tempo: '95 BPM', timeSignature: '4/4', bpm: 95, favorite: false, tags: ['Louvor'], createdAt: Date.now(), link: '' }
      ];
      setSongs(initialSongs);
      localStorage.setItem('church-songs', JSON.stringify(initialSongs));
    }
  }, []);

  // Salvar músicas no localStorage
  useEffect(() => {
    if (songs.length > 0) {
      localStorage.setItem('church-songs', JSON.stringify(songs));
    }
  }, [songs]);

  const updateSong = (updatedSong: any) => {
    setSongs(songs.map(s => s.id === updatedSong.id ? updatedSong : s));
  };

  const openSongModal = (song: any) => {
    const isMobile = window.innerWidth < 768;
    if (isMobile) {
      setSelectedSong(song);
    } else {
      openModal(song.title, <SongViewer song={{ ...song, link: song.link || '' }} onUpdate={updateSong} />);
    }
  };

  const openCreateModal = () => {
    const isMobile = window.innerWidth < 768;
    if (isMobile) {
      setShowCreateForm(true);
    } else {
      openModal(
        'Nova Música',
        <SongForm
          onSave={(newSong) => {
            setSongs([...songs, { ...newSong, favorite: false, createdAt: Date.now() }]);
          }}
          onCancel={() => {}}
        />
      );
    }
  };

  const openEditModal = (song: any) => {
    const isMobile = window.innerWidth < 768;
    if (isMobile) {
      setEditingSong(song);
    } else {
      openModal(
        'Editar Música',
        <SongForm
          song={song}
          onSave={(updatedSong) => {
            setSongs(songs.map(s => s.id === song.id ? { ...updatedSong, id: song.id, favorite: song.favorite, createdAt: song.createdAt } : s));
          }}
          onCancel={() => {}}
        />
      );
    }
  };

  const deleteSong = (id: number) => {
    if (confirm('Tem certeza que deseja excluir esta música?')) {
      setSongs(songs.filter(s => s.id !== id));
    }
  };

  const toggleFavorite = (id: number) => {
    setSongs(songs.map(s => s.id === id ? { ...s, favorite: !s.favorite } : s));
  };

  const filteredSongs = songs
    .filter(song => {
      const matchesSearch = song.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        song.artist.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesFavorite = !showOnlyFavorites || song.favorite;
      return matchesSearch && matchesFavorite;
    });

  return (
    <WorkspaceLayout 
      title="Músicas" 
      subtitle="Gerencie suas cifras e repertório musical"
      showBackButton={true}
      onBackClick={() => window.location.href = '/'}
    >
      <div className="w-full max-w-6xl mx-auto">
        {/* Header com Search, Filtros, Toggle View e Botão Adicionar */}
        <div className="flex flex-col gap-3 mb-6 sm:mb-8">
          <div className="flex items-center gap-2 flex-wrap">
            <div className="flex-1">
              <div className="relative">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar músicas..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white shadow-sm"
              />
              </div>
            </div>
            
            {/* Botão Favoritos */}
            <button
              onClick={() => setShowOnlyFavorites(!showOnlyFavorites)}
              className={`p-2 rounded-lg transition-colors ${
                showOnlyFavorites ? 'bg-yellow-100 text-yellow-600' : 'bg-gray-100 hover:bg-gray-200'
              }`}
              title="Favoritos"
            >
              {showOnlyFavorites ? <StarIconSolid className="w-5 h-5" /> : <StarIcon className="w-5 h-5" />}
            </button>

            {/* Toggle View */}
            <div className="flex gap-1 bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded transition-colors ${
                  viewMode === 'grid' ? 'bg-white shadow-sm' : 'hover:bg-gray-200'
                }`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded transition-colors ${
                  viewMode === 'list' ? 'bg-white shadow-sm' : 'hover:bg-gray-200'
                }`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
          
          <button 
            onClick={openCreateModal}
            className="flex items-center justify-center space-x-2 bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors shadow-lg w-full sm:w-auto"
          >
            <PlusIcon className="w-5 h-5" />
            <span>Nova Música</span>
          </button>
        </div>

        {/* Grid/List de Músicas */}
        <div className={viewMode === 'list' ? 'flex flex-col gap-3' : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6'}>
          {filteredSongs.map((song) => (
            <div 
              key={song.id} 
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                openSongModal(song);
              }}
              className={`bg-white rounded-xl border border-gray-200 hover:shadow-lg hover:border-gray-300 transition-all duration-300 group cursor-pointer touch-manipulation relative ${
                viewMode === 'list' ? 'p-4' : 'p-6'
              }`}>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleFavorite(song.id);
                }}
                className="absolute top-3 right-3 z-10 p-1 hover:scale-110 transition-transform"
              >
                {song.favorite ? (
                  <StarIconSolid className="w-5 h-5 text-yellow-500" />
                ) : (
                  <StarIcon className="w-5 h-5 text-gray-400 hover:text-yellow-500" />
                )}
              </button>
              <div className={`flex items-start ${
                viewMode === 'list' ? 'space-x-3' : 'space-x-4'
              }`}>
                <div className={`bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center flex-shrink-0 ${
                  viewMode === 'list' ? 'w-10 h-10' : 'w-12 h-12'
                }`}>
                  <MusicalNoteIcon className={viewMode === 'list' ? 'w-5 h-5 text-white' : 'w-6 h-6 text-white'} />
                </div>
                
                <div className="flex-1 min-w-0">
                  <h3 className={`font-semibold text-gray-900 truncate group-hover:text-blue-600 transition-colors ${
                    viewMode === 'list' ? 'text-base' : ''
                  }`}>
                    {song.title}
                  </h3>
                  <p className={`text-gray-500 truncate ${
                    viewMode === 'list' ? 'text-xs' : 'text-sm'
                  }`}>{song.artist}</p>
                  
                  <div className={`flex flex-wrap gap-2 ${
                    viewMode === 'list' ? 'mt-2' : 'mt-3'
                  }`}>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      {song.key}
                    </span>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      {song.tempo}
                    </span>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                      {song.timeSignature}
                    </span>
                  </div>
                </div>
              </div>
              
              {viewMode === 'grid' && (
                <div className="mt-4 flex justify-end space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      openEditModal(song);
                    }}
                    className="text-sm text-gray-500 hover:text-blue-600 transition-colors"
                  >
                    Editar
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteSong(song.id);
                    }}
                    className="text-sm text-gray-500 hover:text-red-600 transition-colors"
                  >
                    Excluir
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredSongs.length === 0 && (
          <div className="text-center py-12">
            <MusicalNoteIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Nenhuma música encontrada</h3>
            <p className="text-gray-500 mb-6">
              {searchTerm ? 'Tente ajustar os termos de busca.' : 'Comece adicionando sua primeira música.'}
            </p>
            <button 
              onClick={openCreateModal}
              className="inline-flex items-center space-x-2 bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors shadow-lg"
            >
              <PlusIcon className="w-5 h-5" />
              <span>Adicionar Música</span>
            </button>
          </div>
        )}
      </div>

      {/* Modal Mobile Full Screen - Visualizar Música */}
      {selectedSong && (
        <div className="fixed inset-0 bg-white z-[2000] flex flex-col">
          <div className="flex items-center justify-between p-4 border-b bg-gradient-to-r from-blue-50 to-indigo-50">
            <div>
              <h2 className="text-xl font-bold text-gray-900">{selectedSong.title}</h2>
              <p className="text-sm text-gray-600">{selectedSong.artist}</p>
            </div>
            <button
              onClick={() => setSelectedSong(null)}
              className="w-10 h-10 bg-red-500 text-white rounded-full flex items-center justify-center shadow-lg text-xl font-bold flex-shrink-0"
            >
              ✕
            </button>
          </div>
          <div className="flex-1 overflow-auto">
            <SongViewer song={selectedSong} onUpdate={updateSong} />
          </div>
        </div>
      )}

      {/* Modal Mobile Full Screen - Criar Música */}
      {showCreateForm && (
        <div className="fixed inset-0 bg-white z-[2000] flex flex-col">
          <div className="flex items-center justify-between p-4 border-b bg-gradient-to-r from-blue-50 to-indigo-50">
            <div>
              <h2 className="text-xl font-bold text-gray-900">Nova Música</h2>
              <p className="text-sm text-gray-600">Cadastre uma nova cifra</p>
            </div>
            <button
              onClick={() => setShowCreateForm(false)}
              className="w-10 h-10 bg-red-500 text-white rounded-full flex items-center justify-center shadow-lg text-xl font-bold flex-shrink-0"
            >
              ✕
            </button>
          </div>
          <div className="flex-1 overflow-auto">
            <SongForm
              onSave={(newSong) => {
                setSongs([...songs, { ...newSong, favorite: false, createdAt: Date.now() }]);
                setShowCreateForm(false);
              }}
              onCancel={() => setShowCreateForm(false)}
            />
          </div>
        </div>
      )}

      {/* Modal Mobile Full Screen - Editar Música */}
      {editingSong && (
        <div className="fixed inset-0 bg-white z-[2000] flex flex-col">
          <div className="flex items-center justify-between p-4 border-b bg-gradient-to-r from-blue-50 to-indigo-50">
            <div>
              <h2 className="text-xl font-bold text-gray-900">Editar Música</h2>
              <p className="text-sm text-gray-600">{editingSong.title}</p>
            </div>
            <button
              onClick={() => setEditingSong(null)}
              className="w-10 h-10 bg-red-500 text-white rounded-full flex items-center justify-center shadow-lg text-xl font-bold flex-shrink-0"
            >
              ✕
            </button>
          </div>
          <div className="flex-1 overflow-auto">
            <SongForm
              song={editingSong}
              onSave={(updatedSong) => {
                setSongs(songs.map(s => s.id === editingSong.id ? { ...updatedSong, id: editingSong.id, favorite: editingSong.favorite, createdAt: editingSong.createdAt } : s));
                setEditingSong(null);
              }}
              onCancel={() => setEditingSong(null)}
            />
          </div>
        </div>
      )}
    </WorkspaceLayout>
  );
}
