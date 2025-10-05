import React, { useState } from 'react';
import { Layout } from '../components/layout/Layout';
import { SearchBar } from '../components/ui/SearchBar';
import { PlusIcon, ScaleIcon, CalendarIcon, PencilIcon, TrashIcon, UserGroupIcon } from '@heroicons/react/24/outline';

interface Scale {
  id: string;
  bandName: string;
  date: string;
  musicians: ScaleMusician[];
  songs: ScaleSong[];
  notes?: string;
}

interface ScaleMusician {
  id: string;
  name: string;
  instruments: string[];
  isPresent: boolean;
}

interface ScaleSong {
  id: string;
  title: string;
  artist: string;
  key: string;
  order: number;
}

// Mock data para escalas
const mockScales: Scale[] = [
  {
    id: '1',
    bandName: 'Banda Principal',
    date: '2024-01-20',
    musicians: [
      { id: '1', name: 'João Silva', instruments: ['Guitarra'], isPresent: true },
      { id: '2', name: 'Maria Santos', instruments: ['Piano'], isPresent: true },
      { id: '3', name: 'Pedro Costa', instruments: ['Bateria'], isPresent: false },
      { id: '4', name: 'Ana Oliveira', instruments: ['Vocal'], isPresent: true }
    ],
    songs: [
      { id: '1', title: 'Grande é o Senhor', artist: 'Adhemar de Campos', key: 'G', order: 1 },
      { id: '2', title: 'Deus de Promessas', artist: 'Davi Sacer', key: 'A', order: 2 },
      { id: '3', title: 'Quão Grande é o Meu Deus', artist: 'Soraya Moraes', key: 'C', order: 3 }
    ],
    notes: 'Culto dominical - tema: Gratidão'
  },
  {
    id: '2',
    bandName: 'Banda Jovem',
    date: '2024-01-22',
    musicians: [
      { id: '5', name: 'Carlos Lima', instruments: ['Guitarra', 'Vocal'], isPresent: true },
      { id: '6', name: 'Julia Ferreira', instruments: ['Teclado'], isPresent: true },
      { id: '7', name: 'Rafael Souza', instruments: ['Baixo'], isPresent: true }
    ],
    songs: [
      { id: '4', title: 'Te Agradeço', artist: 'Diante do Trono', key: 'D', order: 1 },
      { id: '5', title: 'Me Leva Pra Casa', artist: 'Israel Subirá', key: 'E', order: 2 }
    ],
    notes: 'Culto jovem - tema: Adoração'
  }
];

export function ScalesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [scales] = useState<Scale[]>(mockScales);
  const [showCreateModal, setShowCreateModal] = useState(false);

  const filteredScales = scales.filter(scale =>
    scale.bandName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    scale.date.includes(searchTerm) ||
    scale.songs.some(song => 
      song.title.toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  const handleCreateScale = () => {
    console.log('Abrir modal de criação de escala');
    setShowCreateModal(true);
  };

  const handleEditScale = (scale: Scale) => {
    console.log('Editando escala:', scale);
  };

  const handleDeleteScale = (scaleId: string) => {
    if (confirm('Tem certeza que deseja excluir esta escala?')) {
      console.log('Excluindo escala:', scaleId);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Escalas das Bandas
            </h1>
            <p className="text-gray-600">
              Organize as escalas musicais e cronogramas das bandas
            </p>
          </div>
          
          <button
            onClick={handleCreateScale}
            className="mt-4 sm:mt-0 inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            <PlusIcon className="h-5 w-5 mr-2" />
            Nova Escala
          </button>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <SearchBar
            value={searchTerm}
            onChange={setSearchTerm}
            placeholder="Buscar por banda, data ou música..."
          />
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <ScaleIcon className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Total de Escalas</p>
                <p className="text-2xl font-bold text-gray-900">{scales.length}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <CalendarIcon className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Esta Semana</p>
                <p className="text-2xl font-bold text-gray-900">
                  {scales.filter(s => {
                    const scaleDate = new Date(s.date);
                    const today = new Date();
                    const weekFromNow = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);
                    return scaleDate >= today && scaleDate <= weekFromNow;
                  }).length}
                </p>
              </div>
            </div>
          </div>
          
          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
            <div className="flex items-center">
              <div className="p-2 bg-purple-100 rounded-lg">
                <UserGroupIcon className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Músicos Presentes</p>
                <p className="text-2xl font-bold text-gray-900">
                  {scales.reduce((total, scale) => 
                    total + scale.musicians.filter(m => m.isPresent).length, 0
                  )}
                </p>
              </div>
            </div>
          </div>
          
          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
            <div className="flex items-center">
              <div className="p-2 bg-orange-100 rounded-lg">
                <PencilIcon className="h-6 w-6 text-orange-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Total de Músicas</p>
                <p className="text-2xl font-bold text-gray-900">
                  {scales.reduce((total, scale) => total + scale.songs.length, 0)}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Scales List */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-100">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">
              {searchTerm ? `Resultados para "${searchTerm}"` : 'Todas as Escalas'}
            </h2>
          </div>
          
          <div className="p-6">
            {filteredScales.length > 0 ? (
              <div className="space-y-6">
                {filteredScales.map((scale) => (
                  <ScaleCard
                    key={scale.id}
                    scale={scale}
                    onEdit={handleEditScale}
                    onDelete={handleDeleteScale}
                    formatDate={formatDate}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <ScaleIcon className="h-8 w-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  {searchTerm ? 'Nenhuma escala encontrada' : 'Nenhuma escala criada'}
                </h3>
                <p className="text-gray-500 mb-4">
                  {searchTerm 
                    ? 'Tente ajustar os termos de busca'
                    : 'Comece criando sua primeira escala'
                  }
                </p>
                {!searchTerm && (
                  <button
                    onClick={handleCreateScale}
                    className="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                  >
                    <PlusIcon className="h-5 w-5 mr-2" />
                    Criar Primeira Escala
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}

interface ScaleCardProps {
  scale: Scale;
  onEdit: (scale: Scale) => void;
  onDelete: (scaleId: string) => void;
  formatDate: (date: string) => string;
}

function ScaleCard({ scale, onEdit, onDelete, formatDate }: ScaleCardProps) {
  const presentMusicians = scale.musicians.filter(m => m.isPresent);
  const absentMusicians = scale.musicians.filter(m => !m.isPresent);
  
  return (
    <div className="bg-gray-50 rounded-lg p-6 hover:bg-gray-100 transition-colors group">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start space-x-3">
          <div className="flex-shrink-0">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <ScaleIcon className="h-6 w-6 text-green-600" />
            </div>
          </div>
          
          <div className="flex-1">
            <h3 className="font-semibold text-gray-900 text-lg">{scale.bandName}</h3>
            <div className="flex items-center space-x-4 mt-1">
              <span className="text-sm text-gray-600 flex items-center">
                <CalendarIcon className="h-4 w-4 mr-1" />
                {formatDate(scale.date)}
              </span>
              <span className="text-sm text-gray-500">
                {scale.songs.length} música{scale.songs.length !== 1 ? 's' : ''}
              </span>
            </div>
            {scale.notes && (
              <p className="text-sm text-gray-600 mt-1 italic">{scale.notes}</p>
            )}
          </div>
        </div>
        
        <div className="flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => onEdit(scale)}
            className="text-sm text-blue-600 hover:text-blue-800 transition-colors"
          >
            Editar
          </button>
          <button
            onClick={() => onDelete(scale.id)}
            className="text-sm text-red-600 hover:text-red-800 transition-colors"
          >
            Excluir
          </button>
        </div>
      </div>
      
      {/* Musicians */}
      <div className="mb-4">
        <h4 className="text-sm font-medium text-gray-700 mb-2">
          Músicos ({presentMusicians.length}/{scale.musicians.length})
        </h4>
        <div className="space-y-2">
          <div className="flex flex-wrap gap-2">
            {presentMusicians.map((musician) => (
              <div key={musician.id} className="flex items-center space-x-1 bg-green-100 px-2 py-1 rounded-md">
                <span className="text-sm text-green-800 font-medium">{musician.name}</span>
                <span className="text-xs text-green-600">({musician.instruments.join(', ')})</span>
              </div>
            ))}
          </div>
          {absentMusicians.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {absentMusicians.map((musician) => (
                <div key={musician.id} className="flex items-center space-x-1 bg-red-100 px-2 py-1 rounded-md">
                  <span className="text-sm text-red-800 font-medium">{musician.name}</span>
                  <span className="text-xs text-red-600">({musician.instruments.join(', ')})</span>
                  <span className="text-xs bg-red-200 text-red-800 px-1 rounded">Ausente</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      
      {/* Songs */}
      <div>
        <h4 className="text-sm font-medium text-gray-700 mb-2">Repertório</h4>
        <div className="space-y-1">
          {scale.songs
            .sort((a, b) => a.order - b.order)
            .map((song, index) => (
            <div key={song.id} className="flex items-center space-x-2 bg-white px-3 py-2 rounded-md">
              <span className="text-xs bg-gray-200 text-gray-600 px-2 py-1 rounded-full">
                {index + 1}
              </span>
              <span className="text-sm text-gray-700 font-medium">{song.title}</span>
              <span className="text-xs text-gray-500">{song.artist}</span>
              <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                {song.key}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
