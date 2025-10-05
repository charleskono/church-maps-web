import React, { useState, useEffect } from 'react';
import { WorkspaceLayout } from '../layout/WorkspaceLayout';
import { MapIcon, PlusIcon, MagnifyingGlassIcon, StarIcon, CalendarIcon, ClockIcon } from '@heroicons/react/24/outline';
import { StarIcon as StarIconSolid } from '@heroicons/react/24/solid';
import { useModalStore } from '../../stores/modalStore';
import { MapForm } from './MapForm';
import { MapViewer } from './MapViewer';

export function MapsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMap, setSelectedMap] = useState<any>(null);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingMap, setEditingMap] = useState<any>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showOnlyFavorites, setShowOnlyFavorites] = useState(false);
  const { openModal, closeModal } = useModalStore();
  const [maps, setMaps] = useState<any[]>([]);

  // Carregar mapas do localStorage
  useEffect(() => {
    // Dados iniciais
    const initialMaps = [
        { 
          id: 1, 
          title: 'Até Que Eu Não Consiga Mais Ficar de Pé', 
          artist: 'Daniel Berg',
          key: 'Db',
          date: '2024-12-15',
          time: '10:00',
          structure: 'Intro → Verso 1 → Refrão → Verso 1 (retorno) → Refrão (2x) → Ponte → Refrão (2x) → Final',
          content: `Intro – ambiente, suave
Db (I) – Bbm (vi) – Ab (V) – Db (I)

Verso 1 – voz em destaque, cresce no final
"Eu não quero ser o centro..." → Db (I) – Bbm (vi)
"Eu não quero os presentes..." → Bbm (vi) – Ab (V)

Refrão – explosão, entrega total
"Deus, derrama a Tua glória..." → Db (I) – Bbm (vi) – Ab (V) – Gb (IV)

🎤 Talk Back:
Intro → ambiente suave, preparar voz
Verso 1 → voz em destaque, clima íntimo
Refrão → cresce, entrega total`,
          status: 'Ativo',
          favorite: false,
          createdAt: Date.now()
        },
        { 
          id: 2, 
          title: 'Amazing Grace', 
          artist: 'John Newton',
          key: 'C',
          date: '2024-12-18',
          time: '19:30',
          structure: 'Intro → Verso 1 → Verso 2 → Final',
          content: `Intro – suave
C – G – Am – F

Verso 1
"Amazing grace..." → C – G
"That saved a wretch..." → Am – F

🎤 Talk Back:
Intro → preparar atmosfera
Verso → voz clara e emotiva`,
          status: 'Ativo',
          favorite: false,
          createdAt: Date.now()
        },
        { 
          id: 3, 
          title: 'Natal - Noite Feliz', 
          artist: 'Tradicional',
          key: 'G',
          date: '2024-12-24',
          time: '21:00',
          structure: 'Intro → Verso 1 → Verso 2 → Verso 3 → Final',
          content: `Intro – muito suave, reverência
G – D – G

Verso 1
"Noite feliz..." → G – D
"Noite de paz..." → G – C

🎤 Talk Back:
Intro → criar atmosfera de paz
Versos → voz suave, congregacional`,
          status: 'Planejado',
          favorite: true,
          createdAt: Date.now()
        }
      ];
    
    const savedMaps = localStorage.getItem('church-maps-list');
    if (savedMaps) {
      const parsed = JSON.parse(savedMaps);
      // Verifica se tem a nova estrutura (com campo 'content')
      if (parsed.length > 0 && !parsed[0].content) {
        // Dados antigos, substituir pelos novos
        setMaps(initialMaps);
        localStorage.setItem('church-maps-list', JSON.stringify(initialMaps));
      } else {
        setMaps(parsed);
      }
    } else {
      setMaps(initialMaps);
      localStorage.setItem('church-maps-list', JSON.stringify(initialMaps));
    }
  }, []);

  // Salvar mapas no localStorage
  useEffect(() => {
    if (maps.length > 0) {
      localStorage.setItem('church-maps-list', JSON.stringify(maps));
    }
  }, [maps]);

  const openMapModal = (map: any) => {
    const isMobile = window.innerWidth < 768;
    if (isMobile) {
      setSelectedMap(map);
    } else {
      openModal(map.title, <MapViewer map={map} />);
    }
  };

  const openCreateModal = () => {
    const isMobile = window.innerWidth < 768;
    if (isMobile) {
      setShowCreateForm(true);
    } else {
      openModal(
        'Novo Mapa',
        <MapForm
          onSave={(newMap) => {
            setMaps([...maps, { ...newMap, favorite: false, createdAt: Date.now() }]);
          }}
          onCancel={() => {}}
        />
      );
    }
  };

  const openEditModal = (map: any) => {
    const isMobile = window.innerWidth < 768;
    if (isMobile) {
      setEditingMap(map);
    } else {
      openModal(
        'Editar Mapa',
        <MapForm
          map={map}
          onSave={(updatedMap) => {
            setMaps(maps.map(m => m.id === map.id ? { ...updatedMap, id: map.id, favorite: map.favorite, createdAt: map.createdAt } : m));
          }}
          onCancel={() => {}}
        />
      );
    }
  };

  const deleteMap = (id: number) => {
    if (confirm('Tem certeza que deseja excluir este mapa?')) {
      setMaps(maps.filter(m => m.id !== id));
    }
  };

  const toggleFavorite = (id: number) => {
    setMaps(maps.map(m => m.id === id ? { ...m, favorite: !m.favorite } : m));
  };

  const filteredMaps = maps
    .filter(map => {
      const matchesSearch = map.title.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesFavorite = !showOnlyFavorites || map.favorite;
      return matchesSearch && matchesFavorite;
    });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Ativo': return 'bg-green-100 text-green-800';
      case 'Planejado': return 'bg-blue-100 text-blue-800';
      case 'Concluído': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <WorkspaceLayout 
      title="Mapas" 
      subtitle="Organize escalas e arranjos das músicas"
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
                placeholder="Buscar mapas..."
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
            className="flex items-center justify-center space-x-2 bg-green-600 text-white px-6 py-3 rounded-xl hover:bg-green-700 transition-colors shadow-lg w-full sm:w-auto"
          >
            <PlusIcon className="w-5 h-5" />
            <span>Novo Mapa</span>
          </button>
        </div>

        {/* Grid/List de Mapas */}
        <div className={viewMode === 'list' ? 'flex flex-col gap-3' : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4 sm:gap-6'}>
          {filteredMaps.map((map) => (
            <div 
              key={map.id} 
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                openMapModal(map);
              }}
              className={`bg-white rounded-xl border border-gray-200 hover:shadow-lg hover:border-gray-300 transition-all duration-300 group cursor-pointer touch-manipulation relative ${
                viewMode === 'list' ? 'p-4' : 'p-6'
              }`}>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleFavorite(map.id);
                }}
                className="absolute top-3 right-3 z-10 p-1 hover:scale-110 transition-transform"
              >
                {map.favorite ? (
                  <StarIconSolid className="w-5 h-5 text-yellow-500" />
                ) : (
                  <StarIcon className="w-5 h-5 text-gray-400 hover:text-yellow-500" />
                )}
              </button>
              <div className={`flex items-start ${
                viewMode === 'list' ? 'space-x-3' : 'space-x-4'
              }`}>
                <div className={`bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl flex items-center justify-center flex-shrink-0 ${
                  viewMode === 'list' ? 'w-10 h-10' : 'w-12 h-12'
                }`}>
                  <MapIcon className={viewMode === 'list' ? 'w-5 h-5 text-white' : 'w-6 h-6 text-white'} />
                </div>
                
                <div className="flex-1 min-w-0">
                  <h3 className={`font-semibold text-gray-900 truncate group-hover:text-green-600 transition-colors ${
                    viewMode === 'list' ? 'text-base' : ''
                  }`}>
                    {map.title}
                  </h3>
                  
                  <div className={`flex items-center gap-3 text-gray-500 ${
                    viewMode === 'list' ? 'text-xs mt-1' : 'text-sm mt-2'
                  }`}>
                    <div className="flex items-center gap-1">
                      <CalendarIcon className="w-4 h-4" />
                      <span>{new Date(map.date).toLocaleDateString('pt-BR')}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <ClockIcon className="w-4 h-4" />
                      <span>{map.time}</span>
                    </div>
                  </div>
                  
                  <div className={`flex flex-wrap gap-2 ${
                    viewMode === 'list' ? 'mt-2' : 'mt-3'
                  }`}>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(map.status)}`}>
                      {map.status}
                    </span>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      Tom: {map.key}
                    </span>
                    {map.artist && (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                        {map.artist}
                      </span>
                    )}
                  </div>
                </div>
              </div>
              
              {viewMode === 'grid' && (
                <div className="mt-4 flex justify-end space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      openEditModal(map);
                    }}
                    className="text-sm text-gray-500 hover:text-green-600 transition-colors"
                  >
                    Editar
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteMap(map.id);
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
        {filteredMaps.length === 0 && (
          <div className="text-center py-12">
            <MapIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Nenhum mapa encontrado</h3>
            <p className="text-gray-500 mb-6">
              {searchTerm ? 'Tente ajustar os termos de busca.' : 'Comece criando seu primeiro mapa musical.'}
            </p>
            <button 
              onClick={openCreateModal}
              className="inline-flex items-center space-x-2 bg-green-600 text-white px-6 py-3 rounded-xl hover:bg-green-700 transition-colors shadow-lg"
            >
              <PlusIcon className="w-5 h-5" />
              <span>Criar Mapa</span>
            </button>
          </div>
        )}
      </div>

      {/* Modal Mobile Full Screen - Visualizar Mapa */}
      {selectedMap && (
        <div className="fixed inset-0 bg-white z-[2000] flex flex-col">
          <div className="flex items-center justify-between p-4 border-b bg-gradient-to-r from-green-50 to-emerald-50">
            <div>
              <h2 className="text-xl font-bold text-gray-900">{selectedMap.title}</h2>
              <p className="text-sm text-gray-600">{new Date(selectedMap.date).toLocaleDateString('pt-BR')} às {selectedMap.time}</p>
            </div>
            <button
              onClick={() => setSelectedMap(null)}
              className="w-10 h-10 bg-red-500 text-white rounded-full flex items-center justify-center shadow-lg text-xl font-bold flex-shrink-0"
            >
              ✕
            </button>
          </div>
          <div className="flex-1 overflow-auto">
            <MapViewer map={selectedMap} />
          </div>
        </div>
      )}

      {/* Modal Mobile Full Screen - Criar Mapa */}
      {showCreateForm && (
        <div className="fixed inset-0 bg-white z-[2000] flex flex-col">
          <div className="flex items-center justify-between p-4 border-b bg-gradient-to-r from-green-50 to-emerald-50">
            <div>
              <h2 className="text-xl font-bold text-gray-900">Novo Mapa</h2>
              <p className="text-sm text-gray-600">Crie um novo mapa musical</p>
            </div>
            <button
              onClick={() => setShowCreateForm(false)}
              className="w-10 h-10 bg-red-500 text-white rounded-full flex items-center justify-center shadow-lg text-xl font-bold flex-shrink-0"
            >
              ✕
            </button>
          </div>
          <div className="flex-1 overflow-auto">
            <MapForm
              onSave={(newMap) => {
                setMaps([...maps, { ...newMap, favorite: false, createdAt: Date.now() }]);
                setShowCreateForm(false);
              }}
              onCancel={() => setShowCreateForm(false)}
            />
          </div>
        </div>
      )}

      {/* Modal Mobile Full Screen - Editar Mapa */}
      {editingMap && (
        <div className="fixed inset-0 bg-white z-[2000] flex flex-col">
          <div className="flex items-center justify-between p-4 border-b bg-gradient-to-r from-green-50 to-emerald-50">
            <div>
              <h2 className="text-xl font-bold text-gray-900">Editar Mapa</h2>
              <p className="text-sm text-gray-600">{editingMap.title}</p>
            </div>
            <button
              onClick={() => setEditingMap(null)}
              className="w-10 h-10 bg-red-500 text-white rounded-full flex items-center justify-center shadow-lg text-xl font-bold flex-shrink-0"
            >
              ✕
            </button>
          </div>
          <div className="flex-1 overflow-auto">
            <MapForm
              map={editingMap}
              onSave={(updatedMap) => {
                setMaps(maps.map(m => m.id === editingMap.id ? { ...updatedMap, id: editingMap.id, favorite: editingMap.favorite, createdAt: editingMap.createdAt } : m));
                setEditingMap(null);
              }}
              onCancel={() => setEditingMap(null)}
            />
          </div>
        </div>
      )}
    </WorkspaceLayout>
  );
}
