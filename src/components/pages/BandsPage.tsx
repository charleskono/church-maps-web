import { useState, useEffect } from 'react';
import { WorkspaceLayout } from '../layout/WorkspaceLayout';
import { UserGroupIcon, PlusIcon, MagnifyingGlassIcon, StarIcon } from '@heroicons/react/24/outline';
import { StarIcon as StarIconSolid } from '@heroicons/react/24/solid';
import { useModalStore } from '../../stores/modalStore';
import { BandForm } from './BandForm';
import { BandViewer } from './BandViewer';

export interface Band {
  id: string;
  name: string;
  musicianIds: string[];
  leader: string;
  cultos: string[];
  photo?: string;
  favorite: boolean;
  createdAt: number;
}

export function BandsPage() {
  const [bands, setBands] = useState<Band[]>([]);
  const [search, setSearch] = useState('');

  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedBand, setSelectedBand] = useState<Band | null>(null);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingBand, setEditingBand] = useState<Band | null>(null);
  const { openModal } = useModalStore();

  useEffect(() => {
    const stored = localStorage.getItem('church-bands-list');
    if (stored) {
      const parsed = JSON.parse(stored);
      setBands(parsed);
    } else {
      const mockData = [
        { id: '1', name: 'Banda 1 - Ibrahim e Fernanda', musicianIds: ['1', '2', '3', '4', '5', '6'], leader: 'Ibrahim Zeidan', cultos: ['Culto da Família'], createdAt: Date.now() },
        { id: '2', name: 'Banda 2 - Dri e Junior', musicianIds: ['7', '8', '9', '10', '11', '12'], leader: 'Júnior Manoel', cultos: ['Culto da Família'], createdAt: Date.now() },
        { id: '3', name: 'Banda 3 - Luiz e Bia Brecco', musicianIds: ['13', '14', '15', '16', '17', '18', '11'], leader: 'Luiz Henrique', cultos: ['Culto da Família'], createdAt: Date.now() },
        { id: '4', name: 'Banda 4 - Elder e Elaine', musicianIds: ['19', '20', '21', '22', '23', '24'], leader: 'Elder Rodrigues', cultos: ['Culto da Família'], createdAt: Date.now() },
      ];
      localStorage.setItem('church-bands-list', JSON.stringify(mockData));
      setBands(mockData);
    }
  }, []);

  useEffect(() => {
    if (bands.length > 0) {
      localStorage.setItem('church-bands-list', JSON.stringify(bands));
    }
  }, [bands]);

  const openBandModal = (band: Band) => {
    const isMobile = window.innerWidth < 768;
    if (isMobile) {
      setSelectedBand(band);
    } else {
      openModal({ id: `band-view-${band.id}`, title: band.name, content: <BandViewer band={band} />, width: 700, height: 600 });
    }
  };

  const openCreateModal = () => {
    const isMobile = window.innerWidth < 768;
    if (isMobile) {
      setShowCreateForm(true);
    } else {
      openModal({ id: 'band-form-new', title: 'Nova Banda', content: <BandForm onSave={(b) => setBands([...bands, b])} onCancel={() => {}} />, width: 600, height: 600 });
    }
  };

  const openEditModal = (band: Band) => {
    const isMobile = window.innerWidth < 768;
    if (isMobile) {
      setEditingBand(band);
    } else {
      openModal({ id: `band-form-${band.id}`, title: 'Editar Banda', content: <BandForm band={band} onSave={(b) => setBands(bands.map(x => x.id === band.id ? b : x))} onCancel={() => {}} />, width: 600, height: 600 });
    }
  };

  const deleteBand = (id: string) => {
    if (confirm('Excluir banda?')) {
      setBands(bands.filter(b => b.id !== id));
    }
  };

  const toggleFavorite = (id: string) => {
    setBands(bands.map(b => b.id === id ? { ...b, favorite: !b.favorite } : b));
  };

  const filtered = bands
    .filter(b => b.name.toLowerCase().includes(search.toLowerCase()) || b.leader.toLowerCase().includes(search.toLowerCase()));

  return (
    <WorkspaceLayout title="Bandas" subtitle="Configure bandas e seus cronogramas" showBackButton={true} onBackClick={() => window.location.href = '/'}>
      <div className="w-full max-w-6xl mx-auto">
        <div className="flex flex-col gap-3 mb-6 sm:mb-8">
          <div className="flex items-center gap-2 flex-wrap">
            <div className="flex-1">
              <div className="relative">
                <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input type="text" placeholder="Buscar bandas..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all bg-white shadow-sm" />
              </div>
            </div>

            <div className="flex gap-1 bg-gray-100 rounded-lg p-1">
              <button onClick={() => setViewMode('grid')} className={`p-2 rounded transition-colors ${viewMode === 'grid' ? 'bg-white shadow-sm' : 'hover:bg-gray-200'}`}>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 6v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>
              </button>
              <button onClick={() => setViewMode('list')} className={`p-2 rounded transition-colors ${viewMode === 'list' ? 'bg-white shadow-sm' : 'hover:bg-gray-200'}`}>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
              </button>
            </div>
          </div>
          <button onClick={openCreateModal} className="flex items-center justify-center space-x-2 bg-purple-600 text-white px-6 py-3 rounded-xl hover:bg-purple-700 transition-colors shadow-lg w-full sm:w-auto">
            <PlusIcon className="w-5 h-5" />
            <span>Nova Banda</span>
          </button>
        </div>

        <div className={viewMode === 'list' ? 'flex flex-col gap-3' : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6'}>
          {filtered.map((band) => (
            <div key={band.id} onClick={() => openBandModal(band)} className={`bg-white rounded-xl border border-gray-200 hover:shadow-lg hover:border-gray-300 transition-all duration-300 group cursor-pointer relative ${viewMode === 'list' ? 'p-4' : 'p-6'}`}>

              <div className={`flex items-start ${viewMode === 'list' ? 'space-x-3' : 'space-x-4'}`}>
                <div className={`bg-gradient-to-r from-purple-500 to-indigo-600 rounded-xl flex items-center justify-center flex-shrink-0 ${viewMode === 'list' ? 'w-10 h-10' : 'w-12 h-12'}`}>
                  <UserGroupIcon className={viewMode === 'list' ? 'w-5 h-5 text-white' : 'w-6 h-6 text-white'} />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className={`font-semibold text-gray-900 truncate group-hover:text-purple-600 transition-colors ${viewMode === 'list' ? 'text-base' : ''}`}>{band.name}</h3>
                  <p className={`text-gray-500 truncate ${viewMode === 'list' ? 'text-xs' : 'text-sm'}`}>Líder: {band.leader}</p>
                  <div className={`flex flex-wrap gap-2 ${viewMode === 'list' ? 'mt-2' : 'mt-3'}`}>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">{band.musicianIds.length} músicos</span>
                  </div>
                </div>
              </div>
              {viewMode === 'grid' && (
                <div className="mt-4 flex justify-end space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={(e) => { e.stopPropagation(); openEditModal(band); }} className="text-sm text-gray-500 hover:text-purple-600 transition-colors">Editar</button>
                  <button onClick={(e) => { e.stopPropagation(); deleteBand(band.id); }} className="text-sm text-gray-500 hover:text-red-600 transition-colors">Excluir</button>
                </div>
              )}
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-12">
            <UserGroupIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Nenhuma banda encontrada</h3>
            <p className="text-gray-500 mb-6">{search ? 'Tente ajustar os termos de busca.' : 'Comece adicionando sua primeira banda.'}</p>
            <button onClick={openCreateModal} className="inline-flex items-center space-x-2 bg-purple-600 text-white px-6 py-3 rounded-xl hover:bg-purple-700 transition-colors shadow-lg">
              <PlusIcon className="w-5 h-5" />
              <span>Adicionar Banda</span>
            </button>
          </div>
        )}
      </div>

      {selectedBand && (
        <div className="fixed inset-0 bg-white z-[2000] flex flex-col">
          <div className="flex items-center justify-between p-4 border-b bg-gradient-to-r from-purple-50 to-indigo-50">
            <div><h2 className="text-xl font-bold text-gray-900">{selectedBand.name}</h2><p className="text-sm text-gray-600">Líder: {selectedBand.leader}</p></div>
            <button onClick={() => setSelectedBand(null)} className="w-10 h-10 bg-red-500 text-white rounded-full flex items-center justify-center shadow-lg text-xl font-bold flex-shrink-0">✕</button>
          </div>
          <div className="flex-1 overflow-auto"><BandViewer band={selectedBand} /></div>
        </div>
      )}

      {showCreateForm && (
        <div className="fixed inset-0 bg-white z-[2000] flex flex-col">
          <div className="flex items-center justify-between p-4 border-b bg-gradient-to-r from-purple-50 to-indigo-50">
            <div><h2 className="text-xl font-bold text-gray-900">Nova Banda</h2><p className="text-sm text-gray-600">Cadastre uma nova banda</p></div>
            <button onClick={() => setShowCreateForm(false)} className="w-10 h-10 bg-red-500 text-white rounded-full flex items-center justify-center shadow-lg text-xl font-bold flex-shrink-0">✕</button>
          </div>
          <div className="flex-1 overflow-auto"><BandForm onSave={(b) => { setBands([...bands, b]); setShowCreateForm(false); }} onCancel={() => setShowCreateForm(false)} /></div>
        </div>
      )}

      {editingBand && (
        <div className="fixed inset-0 bg-white z-[2000] flex flex-col">
          <div className="flex items-center justify-between p-4 border-b bg-gradient-to-r from-purple-50 to-indigo-50">
            <div><h2 className="text-xl font-bold text-gray-900">Editar Banda</h2><p className="text-sm text-gray-600">{editingBand.name}</p></div>
            <button onClick={() => setEditingBand(null)} className="w-10 h-10 bg-red-500 text-white rounded-full flex items-center justify-center shadow-lg text-xl font-bold flex-shrink-0">✕</button>
          </div>
          <div className="flex-1 overflow-auto"><BandForm band={editingBand} onSave={(b) => { setBands(bands.map(x => x.id === editingBand.id ? b : x)); setEditingBand(null); }} onCancel={() => setEditingBand(null)} /></div>
        </div>
      )}
    </WorkspaceLayout>
  );
}
