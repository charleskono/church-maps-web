import React, { useState } from 'react';
import { Layout } from '../components/layout/Layout';
import { SearchBar } from '../components/ui/SearchBar';
import { CreateMapModal } from '../components/modals/CreateMapModal';
import { PlusIcon, MapIcon, PencilIcon, TrashIcon } from '@heroicons/react/24/outline';

interface Map {
  id: string;
  songTitle: string;
  artist: string;
  originalKey: string;
  mapKey: string;
  notes: string;
  createdAt: string;
}

// Mock data para mapas
const mockMaps: Map[] = [
  {
    id: '1',
    songTitle: 'Grande é o Senhor',
    artist: 'Adhemar de Campos',
    originalKey: 'G',
    mapKey: 'A',
    notes: 'Introdução com guitarra, verso mais suave, refrão com mais energia',
    createdAt: '2024-01-15'
  },
  {
    id: '2',
    songTitle: 'Deus de Promessas',
    artist: 'Davi Sacer',
    originalKey: 'A',
    mapKey: 'C',
    notes: 'Começar com piano, build-up no segundo verso, final com todos os instrumentos',
    createdAt: '2024-01-14'
  },
  {
    id: '3',
    songTitle: 'Quão Grande é o Meu Deus',
    artist: 'Soraya Moraes',
    originalKey: 'C',
    mapKey: 'D',
    notes: 'Versão mais moderna, com synth e bateria eletrônica',
    createdAt: '2024-01-13'
  }
];

interface MapData {
  songId: string;
  key: string;
  notes: string;
}

export function MapsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [maps] = useState<Map[]>(mockMaps);
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [editingMap, setEditingMap] = useState<Map | null>(null);

  const filteredMaps = maps.filter(map =>
    map.songTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
    map.artist.toLowerCase().includes(searchTerm.toLowerCase()) ||
    map.mapKey.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCreateMap = (mapData: MapData) => {
    console.log('Criando novo mapa:', mapData);
    // Aqui você adicionaria a lógica para salvar no banco de dados
    setCreateModalOpen(false);
  };

  const handleEditMap = (map: Map) => {
    setEditingMap(map);
    // Aqui você abriria um modal de edição
    console.log('Editando mapa:', map);
  };

  const handleDeleteMap = (mapId: string) => {
    if (confirm('Tem certeza que deseja excluir este mapa?')) {
      console.log('Excluindo mapa:', mapId);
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
              Mapas Musicais
            </h1>
            <p className="text-gray-600">
              Organize as escalas e arranjos das suas músicas
            </p>
          </div>
          
          <button
            onClick={() => setCreateModalOpen(true)}
            className="mt-4 sm:mt-0 inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            <PlusIcon className="h-5 w-5 mr-2" />
            Novo Mapa
          </button>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <SearchBar
            value={searchTerm}
            onChange={setSearchTerm}
            placeholder="Buscar por música, artista ou tom..."
          />
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <MapIcon className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Total de Mapas</p>
                <p className="text-2xl font-bold text-gray-900">{maps.length}</p>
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
                <p className="text-2xl font-bold text-gray-900">{filteredMaps.length}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
            <div className="flex items-center">
              <div className="p-2 bg-purple-100 rounded-lg">
                <TrashIcon className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Último Criado</p>
                <p className="text-2xl font-bold text-gray-900">Hoje</p>
              </div>
            </div>
          </div>
        </div>

        {/* Maps List */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-100">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">
              {searchTerm ? `Resultados para "${searchTerm}"` : 'Todos os Mapas'}
            </h2>
          </div>
          
          <div className="p-6">
            {filteredMaps.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredMaps.map((map) => (
                  <MapCardWithActions
                    key={map.id}
                    map={map}
                    onEdit={handleEditMap}
                    onDelete={handleDeleteMap}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapIcon className="h-8 w-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  {searchTerm ? 'Nenhum mapa encontrado' : 'Nenhum mapa criado'}
                </h3>
                <p className="text-gray-500 mb-4">
                  {searchTerm 
                    ? 'Tente ajustar os termos de busca'
                    : 'Comece criando seu primeiro mapa musical'
                  }
                </p>
                {!searchTerm && (
                  <button
                    onClick={() => setCreateModalOpen(true)}
                    className="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                  >
                    <PlusIcon className="h-5 w-5 mr-2" />
                    Criar Primeiro Mapa
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Create Modal */}
      <CreateMapModal
        isOpen={createModalOpen}
        onClose={() => setCreateModalOpen(false)}
        onSubmit={handleCreateMap}
      />
    </Layout>
  );
}

interface MapCardWithActionsProps {
  map: Map;
  onEdit: (map: Map) => void;
  onDelete: (mapId: string) => void;
}

function MapCardWithActions({ map, onEdit, onDelete }: MapCardWithActionsProps) {
  const hasTransposition = map.originalKey !== map.mapKey;
  
  return (
    <div className="bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors group">
      <div className="flex items-start space-x-3">
        <div className="flex-shrink-0">
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
            <MapIcon className="h-6 w-6 text-blue-600" />
          </div>
        </div>
        
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-900 truncate">
            {map.songTitle}
          </h3>
          <p className="text-sm text-gray-500 truncate">{map.artist}</p>
          
          <div className="mt-2 flex flex-wrap gap-2">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
              Tom: {map.mapKey}
            </span>
            {hasTransposition && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
                Transp. de {map.originalKey}
              </span>
            )}
          </div>
          
          {map.notes && (
            <p className="text-xs text-gray-600 mt-2 line-clamp-2">
              {map.notes}
            </p>
          )}
        </div>
      </div>
      
      <div className="mt-4 flex justify-end space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={() => onEdit(map)}
          className="text-sm text-blue-600 hover:text-blue-800 transition-colors"
        >
          Editar
        </button>
        <button
          onClick={() => onDelete(map.id)}
          className="text-sm text-red-600 hover:text-red-800 transition-colors"
        >
          Excluir
        </button>
      </div>
    </div>
  );
}
