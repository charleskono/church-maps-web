import { useState, useEffect } from 'react';
import { WorkspaceLayout } from '../layout/WorkspaceLayout';
import { UserIcon, PlusIcon, MagnifyingGlassIcon, StarIcon } from '@heroicons/react/24/outline';
import { StarIcon as StarIconSolid } from '@heroicons/react/24/solid';
import { useModalStore } from '../../stores/modalStore';
import { MusicianForm } from './MusicianForm';
import { MusicianViewer } from './MusicianViewer';

interface Musician {
  id: string;
  name: string;
  instruments: string[];
  contact: string;
  availability: string;
  status: string;
  bands: string[];
  photo?: string;
  favorite: boolean;
  createdAt: number;
}

export function MusiciansPage() {
  const [musicians, setMusicians] = useState<Musician[]>([]);
  const [search, setSearch] = useState('');
  const [showFavorites, setShowFavorites] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedMusician, setSelectedMusician] = useState<Musician | null>(null);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingMusician, setEditingMusician] = useState<Musician | null>(null);
  const { openModal } = useModalStore();

  useEffect(() => {
    const mockData = [
      { id: '1', name: 'Ibrahim Zeidan', instruments: ['Violão', 'Voz'], contact: 'ibrahim@email.com', availability: 'Domingos', status: 'Disponível', bands: ['Banda 1 - Ibrahim e Fernanda'], favorite: true, createdAt: Date.now() },
      { id: '2', name: 'Fernanda Nascimento', instruments: ['Voz'], contact: 'fernanda@email.com', availability: 'Domingos', status: 'Disponível', bands: ['Banda 1 - Ibrahim e Fernanda'], favorite: true, createdAt: Date.now() },
      { id: '3', name: 'Bia Rocco', instruments: ['Bateria'], contact: 'bia.rocco@email.com', availability: 'Domingos', status: 'Disponível', bands: ['Banda 1 - Ibrahim e Fernanda'], favorite: false, createdAt: Date.now() },
      { id: '4', name: 'João Pedro', instruments: ['Baixo'], contact: 'joao.pedro@email.com', availability: 'Domingos', status: 'Disponível', bands: ['Banda 1 - Ibrahim e Fernanda'], favorite: false, createdAt: Date.now() },
      { id: '5', name: 'Rafa Angerami', instruments: ['Guitarra'], contact: 'rafa@email.com', availability: 'Domingos', status: 'Disponível', bands: ['Banda 1 - Ibrahim e Fernanda'], favorite: false, createdAt: Date.now() },
      { id: '6', name: 'Flávia Gensen', instruments: ['Voz'], contact: 'flavia@email.com', availability: 'Domingos', status: 'Disponível', bands: ['Banda 1 - Ibrahim e Fernanda'], favorite: false, createdAt: Date.now() },
      { id: '7', name: 'Júnior Manoel', instruments: ['Violão', 'Voz'], contact: 'junior@email.com', availability: 'Domingos', status: 'Disponível', bands: ['Banda 2 - Dri e Junior'], favorite: true, createdAt: Date.now() },
      { id: '8', name: 'Adriana Veras', instruments: ['Voz'], contact: 'adriana@email.com', availability: 'Domingos', status: 'Disponível', bands: ['Banda 2 - Dri e Junior'], favorite: true, createdAt: Date.now() },
      { id: '9', name: 'Daniel Furian', instruments: ['Bateria'], contact: 'daniel@email.com', availability: 'Domingos', status: 'Disponível', bands: ['Banda 2 - Dri e Junior'], favorite: false, createdAt: Date.now() },
      { id: '10', name: 'Diego Santos', instruments: ['Baixo'], contact: 'diego@email.com', availability: 'Domingos', status: 'Disponível', bands: ['Banda 2 - Dri e Junior'], favorite: false, createdAt: Date.now() },
      { id: '11', name: 'Everton Reis', instruments: ['Guitarra'], contact: 'everton@email.com', availability: 'Ambos', status: 'Disponível', bands: ['Banda 2 - Dri e Junior', 'Banda 3 - Luiz e Bia Brecco'], favorite: false, createdAt: Date.now() },
      { id: '12', name: 'Andreia Latanza', instruments: ['Voz'], contact: 'andreia@email.com', availability: 'Domingos', status: 'Disponível', bands: ['Banda 2 - Dri e Junior'], favorite: false, createdAt: Date.now() },
      { id: '13', name: 'Luiz Henrique', instruments: ['Teclado', 'Voz'], contact: 'luiz@email.com', availability: 'Domingos', status: 'Disponível', bands: ['Banda 3 - Luiz e Bia Brecco'], favorite: true, createdAt: Date.now() },
      { id: '14', name: 'Bia Brecco', instruments: ['Voz'], contact: 'bia.brecco@email.com', availability: 'Domingos', status: 'Disponível', bands: ['Banda 3 - Luiz e Bia Brecco'], favorite: true, createdAt: Date.now() },
      { id: '15', name: 'Fabrício', instruments: ['Bateria'], contact: 'fabricio@email.com', availability: 'Domingos', status: 'Disponível', bands: ['Banda 3 - Luiz e Bia Brecco'], favorite: false, createdAt: Date.now() },
      { id: '16', name: 'Charles Kono', instruments: ['Baixo'], contact: 'charles@email.com', availability: 'Domingos', status: 'Disponível', bands: ['Banda 3 - Luiz e Bia Brecco'], favorite: false, createdAt: Date.now() },
      { id: '17', name: 'TT', instruments: ['Violão'], contact: 'tt@email.com', availability: 'Domingos', status: 'Disponível', bands: ['Banda 3 - Luiz e Bia Brecco'], favorite: false, createdAt: Date.now() },
      { id: '18', name: 'Vitória', instruments: ['Voz'], contact: 'vitoria@email.com', availability: 'Domingos', status: 'Disponível', bands: ['Banda 3 - Luiz e Bia Brecco'], favorite: false, createdAt: Date.now() },
      { id: '19', name: 'Elder Rodrigues', instruments: ['Violão', 'Voz'], contact: 'elder@email.com', availability: 'Domingos', status: 'Disponível', bands: ['Banda 4 - Elder e Elaine'], favorite: true, createdAt: Date.now() },
      { id: '20', name: 'Elaine Zeidan', instruments: ['Voz'], contact: 'elaine@email.com', availability: 'Domingos', status: 'Disponível', bands: ['Banda 4 - Elder e Elaine'], favorite: true, createdAt: Date.now() },
      { id: '21', name: 'Elias Zeidan', instruments: ['Bateria'], contact: 'elias@email.com', availability: 'Domingos', status: 'Disponível', bands: ['Banda 4 - Elder e Elaine'], favorite: false, createdAt: Date.now() },
      { id: '22', name: 'Sergio Kocerginsky', instruments: ['Baixo'], contact: 'sergio@email.com', availability: 'Domingos', status: 'Disponível', bands: ['Banda 4 - Elder e Elaine'], favorite: false, createdAt: Date.now() },
      { id: '23', name: 'André Tozzi', instruments: ['Teclado'], contact: 'andre@email.com', availability: 'Domingos', status: 'Disponível', bands: ['Banda 4 - Elder e Elaine'], favorite: false, createdAt: Date.now() },
      { id: '24', name: 'Nicole Evaristo', instruments: ['Voz'], contact: 'nicole@email.com', availability: 'Domingos', status: 'Disponível', bands: ['Banda 4 - Elder e Elaine'], favorite: false, createdAt: Date.now() },
    ];
    localStorage.setItem('church-musicians', JSON.stringify(mockData));
    setMusicians(mockData);
  }, []);

  useEffect(() => {
    if (musicians.length > 0) {
      localStorage.setItem('church-musicians', JSON.stringify(musicians));
    }
  }, [musicians]);

  const openMusicianModal = (musician: Musician) => {
    const isMobile = window.innerWidth < 768;
    if (isMobile) {
      setSelectedMusician(musician);
    } else {
      openModal({ id: `musician-view-${musician.id}`, title: musician.name, content: <MusicianViewer musician={musician} />, width: 700, height: 600 });
    }
  };

  const openCreateModal = () => {
    const isMobile = window.innerWidth < 768;
    if (isMobile) {
      setShowCreateForm(true);
    } else {
      openModal({ id: 'musician-form-new', title: 'Novo Músico', content: <MusicianForm onSave={(m) => setMusicians([...musicians, m])} onCancel={() => {}} />, width: 600, height: 600 });
    }
  };

  const openEditModal = (musician: Musician) => {
    const isMobile = window.innerWidth < 768;
    if (isMobile) {
      setEditingMusician(musician);
    } else {
      openModal({ id: `musician-form-${musician.id}`, title: 'Editar Músico', content: <MusicianForm musician={musician} onSave={(m) => setMusicians(musicians.map(x => x.id === musician.id ? m : x))} onCancel={() => {}} />, width: 600, height: 600 });
    }
  };

  const deleteMusician = (id: string) => {
    if (confirm('Excluir músico?')) {
      setMusicians(musicians.filter(m => m.id !== id));
    }
  };

  const toggleFavorite = (id: string) => {
    setMusicians(musicians.map(m => m.id === id ? { ...m, favorite: !m.favorite } : m));
  };

  const filtered = musicians
    .filter(m => !showFavorites || m.favorite)
    .filter(m => m.name.toLowerCase().includes(search.toLowerCase()) || (m.instruments && m.instruments.some(i => i.toLowerCase().includes(search.toLowerCase()))));

  return (
    <WorkspaceLayout title="Músicos" subtitle="Gerencie os músicos da sua igreja" showBackButton={true} onBackClick={() => window.location.href = '/'}>
      <div className="w-full max-w-6xl mx-auto">
        <div className="flex flex-col gap-3 mb-6 sm:mb-8">
          <div className="flex items-center gap-2 flex-wrap">
            <div className="flex-1">
              <div className="relative">
                <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input type="text" placeholder="Buscar músicos..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white shadow-sm" />
              </div>
            </div>
            <button onClick={() => setShowFavorites(!showFavorites)} className={`p-2 rounded-lg transition-colors ${showFavorites ? 'bg-yellow-100 text-yellow-600' : 'bg-gray-100 hover:bg-gray-200'}`} title="Favoritos">
              {showFavorites ? <StarIconSolid className="w-5 h-5" /> : <StarIcon className="w-5 h-5" />}
            </button>
            <div className="flex gap-1 bg-gray-100 rounded-lg p-1">
              <button onClick={() => setViewMode('grid')} className={`p-2 rounded transition-colors ${viewMode === 'grid' ? 'bg-white shadow-sm' : 'hover:bg-gray-200'}`}>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>
              </button>
              <button onClick={() => setViewMode('list')} className={`p-2 rounded transition-colors ${viewMode === 'list' ? 'bg-white shadow-sm' : 'hover:bg-gray-200'}`}>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
              </button>
            </div>
          </div>
          <button onClick={openCreateModal} className="flex items-center justify-center space-x-2 bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors shadow-lg w-full sm:w-auto">
            <PlusIcon className="w-5 h-5" />
            <span>Novo Músico</span>
          </button>
        </div>

        <div className={viewMode === 'list' ? 'flex flex-col gap-3' : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6'}>
          {filtered.map((musician) => (
            <div key={musician.id} onClick={() => openMusicianModal(musician)} className={`bg-white rounded-xl border border-gray-200 hover:shadow-lg hover:border-gray-300 transition-all duration-300 group cursor-pointer relative ${viewMode === 'list' ? 'p-4' : 'p-6'}`}>
              <button onClick={(e) => { e.stopPropagation(); toggleFavorite(musician.id); }} className="absolute top-3 right-3 z-10 p-1 hover:scale-110 transition-transform">
                {musician.favorite ? <StarIconSolid className="w-5 h-5 text-yellow-500" /> : <StarIcon className="w-5 h-5 text-gray-400 hover:text-yellow-500" />}
              </button>
              <div className={`flex items-start ${viewMode === 'list' ? 'space-x-3' : 'space-x-4'}`}>
                {musician.photo ? (
                  <img src={musician.photo} alt={musician.name} className={`rounded-xl object-cover flex-shrink-0 ${viewMode === 'list' ? 'w-10 h-10' : 'w-12 h-12'}`} />
                ) : (
                  <div className={`bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center flex-shrink-0 ${viewMode === 'list' ? 'w-10 h-10' : 'w-12 h-12'}`}>
                    <UserIcon className={viewMode === 'list' ? 'w-5 h-5 text-white' : 'w-6 h-6 text-white'} />
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <h3 className={`font-semibold text-gray-900 truncate group-hover:text-blue-600 transition-colors ${viewMode === 'list' ? 'text-base' : ''}`}>{musician.name}</h3>
                  <p className={`text-gray-500 truncate ${viewMode === 'list' ? 'text-xs' : 'text-sm'}`}>{musician.instruments ? musician.instruments.join(', ') : 'Sem instrumentos'}</p>
                  <div className={`flex flex-wrap gap-2 ${viewMode === 'list' ? 'mt-2' : 'mt-3'}`}>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">{musician.availability}</span>
                  </div>
                </div>
              </div>
              {viewMode === 'grid' && (
                <div className="mt-4 flex justify-end space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={(e) => { e.stopPropagation(); openEditModal(musician); }} className="text-sm text-gray-500 hover:text-blue-600 transition-colors">Editar</button>
                  <button onClick={(e) => { e.stopPropagation(); deleteMusician(musician.id); }} className="text-sm text-gray-500 hover:text-red-600 transition-colors">Excluir</button>
                </div>
              )}
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-12">
            <UserIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Nenhum músico encontrado</h3>
            <p className="text-gray-500 mb-6">{search ? 'Tente ajustar os termos de busca.' : 'Comece adicionando seu primeiro músico.'}</p>
            <button onClick={openCreateModal} className="inline-flex items-center space-x-2 bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors shadow-lg">
              <PlusIcon className="w-5 h-5" />
              <span>Adicionar Músico</span>
            </button>
          </div>
        )}
      </div>

      {selectedMusician && (
        <div className="fixed inset-0 bg-white z-[2000] flex flex-col">
          <div className="flex items-center justify-between p-4 border-b bg-gradient-to-r from-blue-50 to-indigo-50">
            <div><h2 className="text-xl font-bold text-gray-900">{selectedMusician.name}</h2><p className="text-sm text-gray-600">{selectedMusician.instruments ? selectedMusician.instruments.join(', ') : 'Sem instrumentos'}</p></div>
            <button onClick={() => setSelectedMusician(null)} className="w-10 h-10 bg-red-500 text-white rounded-full flex items-center justify-center shadow-lg text-xl font-bold flex-shrink-0">✕</button>
          </div>
          <div className="flex-1 overflow-auto"><MusicianViewer musician={selectedMusician} /></div>
        </div>
      )}

      {showCreateForm && (
        <div className="fixed inset-0 bg-white z-[2000] flex flex-col">
          <div className="flex items-center justify-between p-4 border-b bg-gradient-to-r from-blue-50 to-indigo-50">
            <div><h2 className="text-xl font-bold text-gray-900">Novo Músico</h2><p className="text-sm text-gray-600">Cadastre um novo músico</p></div>
            <button onClick={() => setShowCreateForm(false)} className="w-10 h-10 bg-red-500 text-white rounded-full flex items-center justify-center shadow-lg text-xl font-bold flex-shrink-0">✕</button>
          </div>
          <div className="flex-1 overflow-auto"><MusicianForm onSave={(m) => { setMusicians([...musicians, m]); setShowCreateForm(false); }} onCancel={() => setShowCreateForm(false)} /></div>
        </div>
      )}

      {editingMusician && (
        <div className="fixed inset-0 bg-white z-[2000] flex flex-col">
          <div className="flex items-center justify-between p-4 border-b bg-gradient-to-r from-blue-50 to-indigo-50">
            <div><h2 className="text-xl font-bold text-gray-900">Editar Músico</h2><p className="text-sm text-gray-600">{editingMusician.name}</p></div>
            <button onClick={() => setEditingMusician(null)} className="w-10 h-10 bg-red-500 text-white rounded-full flex items-center justify-center shadow-lg text-xl font-bold flex-shrink-0">✕</button>
          </div>
          <div className="flex-1 overflow-auto"><MusicianForm musician={editingMusician} onSave={(m) => { setMusicians(musicians.map(x => x.id === editingMusician.id ? m : x)); setEditingMusician(null); }} onCancel={() => setEditingMusician(null)} /></div>
        </div>
      )}
    </WorkspaceLayout>
  );
}
