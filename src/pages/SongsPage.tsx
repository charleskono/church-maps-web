import React, { useState } from 'react';
import { Layout } from '../components/layout/Layout';
import { SearchBar } from '../components/ui/SearchBar';
import { SongCard } from '../components/cards/SongCard';
import { CreateSongModal } from '../components/modals/CreateSongModal';
import { mockSongs } from '../data/mocks';
import { PlusIcon, PencilIcon, TrashIcon } from '@heroicons/react/24/outline';
import type { Song } from '../data/mocks';

interface SongData {
  title: string;
  artist: string;
  key: string;
  chords: string;
}

export function SongsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [songs] = useState<Song[]>(mockSongs);
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [editingSong, setEditingSong] = useState<Song | null>(null);

  const filteredSongs = songs.filter(song =>
    song.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    song.artist.toLowerCase().includes(searchTerm.toLowerCase()) ||
    song.key.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCreateSong = (songData: SongData) => {
    console.log('Criando nova cifra:', songData);
    // Aqui você adicionaria a lógica para salvar no banco de dados
    setCreateModalOpen(false);
  };

  const handleEditSong = (song: Song) => {
    setEditingSong(song);
    // Aqui você abriria um modal de edição
    console.log('Editando música:', song);
  };

  const handleDeleteSong = (songId: string) => {
    if (confirm('Tem certeza que deseja excluir esta música?')) {
      console.log('Excluindo música:', songId);
      // Aqui você adicionaria a lógica para excluir do banco de dados
    }
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Músicas (Cifras)
            </h1>
            <p className="text-gray-600">
              Gerencie todas as suas músicas e cifras
            </p>
          </div>
          
          <button
            onClick={() => setCreateModalOpen(true)}
            className="mt-4 sm:mt-0 inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            <PlusIcon className="h-5 w-5 mr-2" />
            Nova Cifra
          </button>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <SearchBar
            value={searchTerm}
            onChange={setSearchTerm}
            placeholder="Buscar por título, artista ou tom..."
          />
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <PlusIcon className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Total de Músicas</p>
                <p className="text-2xl font-bold text-gray-900">{songs.length}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <PencilIcon className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Resultados</p>
                <p className="text-2xl font-bold text-gray-900">{filteredSongs.length}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
            <div className="flex items-center">
              <div className="p-2 bg-purple-100 rounded-lg">
                <TrashIcon className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Tom Mais Usado</p>
                <p className="text-2xl font-bold text-gray-900">G</p>
              </div>
            </div>
          </div>
        </div>

        {/* Songs List */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-100">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">
              {searchTerm ? `Resultados para "${searchTerm}"` : 'Todas as Músicas'}
            </h2>
          </div>
          
          <div className="p-6">
            {filteredSongs.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredSongs.map((song) => (
                  <SongCardWithActions
                    key={song.id}
                    song={song}
                    onEdit={handleEditSong}
                    onDelete={handleDeleteSong}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <PlusIcon className="h-8 w-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  {searchTerm ? 'Nenhuma música encontrada' : 'Nenhuma música cadastrada'}
                </h3>
                <p className="text-gray-500 mb-4">
                  {searchTerm 
                    ? 'Tente ajustar os termos de busca'
                    : 'Comece criando sua primeira cifra'
                  }
                </p>
                {!searchTerm && (
                  <button
                    onClick={() => setCreateModalOpen(true)}
                    className="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                  >
                    <PlusIcon className="h-5 w-5 mr-2" />
                    Criar Primeira Cifra
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Create Modal */}
      <CreateSongModal
        isOpen={createModalOpen}
        onClose={() => setCreateModalOpen(false)}
        onSubmit={handleCreateSong}
      />
    </Layout>
  );
}

interface SongCardWithActionsProps {
  song: Song;
  onEdit: (song: Song) => void;
  onDelete: (songId: string) => void;
}

function SongCardWithActions({ song, onEdit, onDelete }: SongCardWithActionsProps) {
  return (
    <div className="bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors group">
      <div className="flex items-start space-x-3">
        <div className="flex-shrink-0">
          <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
            <span className="text-green-600 font-bold text-lg">{song.key}</span>
          </div>
        </div>
        
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-900 truncate">
            {song.title}
          </h3>
          <p className="text-sm text-gray-500 truncate">{song.artist}</p>
          
          <div className="mt-2">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
              Tom: {song.key}
            </span>
          </div>
        </div>
      </div>
      
      <div className="mt-4 flex justify-end space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={() => onEdit(song)}
          className="text-sm text-blue-600 hover:text-blue-800 transition-colors"
        >
          Editar
        </button>
        <button
          onClick={() => onDelete(song.id)}
          className="text-sm text-red-600 hover:text-red-800 transition-colors"
        >
          Excluir
        </button>
      </div>
    </div>
  );
}
