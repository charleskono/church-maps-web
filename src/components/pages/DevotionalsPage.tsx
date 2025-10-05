import React, { useState, useEffect } from 'react';
import { WorkspaceLayout } from '../layout/WorkspaceLayout';
import { BookOpenIcon, PlusIcon, MagnifyingGlassIcon, StarIcon, HeartIcon } from '@heroicons/react/24/outline';
import { StarIcon as StarIconSolid } from '@heroicons/react/24/solid';
import { useModalStore } from '../../stores/modalStore';
import { DevotionalViewer } from './DevotionalViewer';
import { DevotionalForm } from './DevotionalForm';
import { BibleReader } from './BibleReader';

export function DevotionalsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDevotional, setSelectedDevotional] = useState<any>(null);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingDevotional, setEditingDevotional] = useState<any>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showOnlyFavorites, setShowOnlyFavorites] = useState(false);
  const [showBible, setShowBible] = useState(false);
  const { openModal } = useModalStore();
  const [devotionals, setDevotionals] = useState<any[]>([]);

  useEffect(() => {
    const savedDevotionals = localStorage.getItem('church-devotionals');
    if (savedDevotionals) {
      setDevotionals(JSON.parse(savedDevotionals));
    } else {
      const initialDevotionals = [
        { id: 1, title: 'Adoração em Espírito e Verdade', verse: 'João 4:23-24', content: 'Reflexão sobre adoração verdadeira...', date: new Date().toISOString(), favorite: false, tags: ['Adoração'], createdAt: Date.now() },
        { id: 2, title: 'Novo Cântico ao Senhor', verse: 'Salmos 96:1-3', content: 'Cantai ao Senhor um cântico novo...', date: new Date().toISOString(), favorite: false, tags: ['Louvor'], createdAt: Date.now() }
      ];
      setDevotionals(initialDevotionals);
      localStorage.setItem('church-devotionals', JSON.stringify(initialDevotionals));
    }
  }, []);

  useEffect(() => {
    if (devotionals.length > 0) {
      localStorage.setItem('church-devotionals', JSON.stringify(devotionals));
    }
  }, [devotionals]);

  const openDevotionalModal = (devotional: any) => {
    const isMobile = window.innerWidth < 768;
    if (isMobile) {
      setSelectedDevotional(devotional);
    } else {
      openModal(devotional.title, <DevotionalViewer devotional={devotional} />);
    }
  };

  const openCreateModal = () => {
    const isMobile = window.innerWidth < 768;
    if (isMobile) {
      setShowCreateForm(true);
    } else {
      openModal('Novo Devocional', <DevotionalForm onSave={(newDevotional) => setDevotionals([...devotionals, { ...newDevotional, favorite: false, createdAt: Date.now() }])} onCancel={() => {}} />);
    }
  };

  const openBibleModal = () => {
    const isMobile = window.innerWidth < 768;
    if (isMobile) {
      setShowBible(true);
    } else {
      openModal('Bíblia Sagrada', <BibleReader />, 900);
    }
  };

  const deleteDevotional = (id: number) => {
    if (confirm('Tem certeza que deseja excluir este devocional?')) {
      setDevotionals(devotionals.filter(d => d.id !== id));
    }
  };

  const toggleFavorite = (id: number) => {
    setDevotionals(devotionals.map(d => d.id === id ? { ...d, favorite: !d.favorite } : d));
  };

  const filteredDevotionals = devotionals.filter(devotional => {
    const matchesSearch = devotional.title.toLowerCase().includes(searchTerm.toLowerCase()) || devotional.verse.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFavorite = !showOnlyFavorites || devotional.favorite;
    return matchesSearch && matchesFavorite;
  });

  return (
    <WorkspaceLayout title="Devocionais" subtitle="Reflexões e estudos bíblicos para o louvor" showBackButton={true} onBackClick={() => window.location.href = '/'}>
      <div className="w-full max-w-6xl mx-auto">
        <div className="flex flex-col gap-3 mb-6 sm:mb-8">
          <div className="flex items-center gap-2 flex-wrap">
            <div className="flex-1">
              <div className="relative">
                <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input type="text" placeholder="Buscar devocionais..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all bg-white shadow-sm" />
              </div>
            </div>
            
            <button onClick={() => setShowOnlyFavorites(!showOnlyFavorites)} className={`p-2 rounded-lg transition-colors ${showOnlyFavorites ? 'bg-yellow-100 text-yellow-600' : 'bg-gray-100 hover:bg-gray-200'}`} title="Favoritos">
              {showOnlyFavorites ? <StarIconSolid className="w-5 h-5" /> : <StarIcon className="w-5 h-5" />}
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
          
          <div className="flex gap-2">
            <button onClick={openBibleModal} className="flex items-center justify-center space-x-2 bg-teal-600 text-white px-6 py-3 rounded-xl hover:bg-teal-700 transition-colors shadow-lg flex-1 sm:flex-initial">
              <BookOpenIcon className="w-5 h-5" />
              <span>Bíblia</span>
            </button>
            <button onClick={openCreateModal} className="flex items-center justify-center space-x-2 bg-amber-600 text-white px-6 py-3 rounded-xl hover:bg-amber-700 transition-colors shadow-lg flex-1 sm:flex-initial">
              <PlusIcon className="w-5 h-5" />
              <span>Novo Devocional</span>
            </button>
          </div>
        </div>

        <div className={viewMode === 'list' ? 'flex flex-col gap-3' : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6'}>
          {filteredDevotionals.map((devotional) => (
            <div key={devotional.id} onClick={() => openDevotionalModal(devotional)} className={`bg-white rounded-xl border border-gray-200 hover:shadow-lg hover:border-gray-300 transition-all duration-300 group cursor-pointer relative ${viewMode === 'list' ? 'p-4' : 'p-6'}`}>
              <button onClick={(e) => { e.stopPropagation(); toggleFavorite(devotional.id); }} className="absolute top-3 right-3 z-10 p-1 hover:scale-110 transition-transform">
                {devotional.favorite ? <StarIconSolid className="w-5 h-5 text-yellow-500" /> : <StarIcon className="w-5 h-5 text-gray-400 hover:text-yellow-500" />}
              </button>
              <div className={`flex items-start ${viewMode === 'list' ? 'space-x-3' : 'space-x-4'}`}>
                <div className={`bg-gradient-to-r from-teal-500 to-emerald-600 rounded-xl flex items-center justify-center flex-shrink-0 ${viewMode === 'list' ? 'w-10 h-10' : 'w-12 h-12'}`}>
                  <HeartIcon className={viewMode === 'list' ? 'w-5 h-5 text-white' : 'w-6 h-6 text-white'} />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className={`font-semibold text-gray-900 truncate group-hover:text-teal-600 transition-colors ${viewMode === 'list' ? 'text-base' : ''}`}>{devotional.title}</h3>
                  <p className={`text-gray-500 truncate ${viewMode === 'list' ? 'text-xs' : 'text-sm'}`}>{devotional.verse}</p>
                  <div className={`flex flex-wrap gap-2 ${viewMode === 'list' ? 'mt-2' : 'mt-3'}`}>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-teal-100 text-teal-800">{new Date(devotional.date).toLocaleDateString('pt-BR')}</span>
                  </div>
                </div>
              </div>
              {viewMode === 'grid' && (
                <div className="mt-4 flex justify-end space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={(e) => { e.stopPropagation(); deleteDevotional(devotional.id); }} className="text-sm text-gray-500 hover:text-red-600 transition-colors">Excluir</button>
                </div>
              )}
            </div>
          ))}
        </div>

        {filteredDevotionals.length === 0 && (
          <div className="text-center py-12">
            <HeartIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Nenhum devocional encontrado</h3>
            <p className="text-gray-500 mb-6">{searchTerm ? 'Tente ajustar os termos de busca.' : 'Comece adicionando seu primeiro devocional.'}</p>
            <button onClick={openCreateModal} className="inline-flex items-center space-x-2 bg-amber-600 text-white px-6 py-3 rounded-xl hover:bg-amber-700 transition-colors shadow-lg">
              <PlusIcon className="w-5 h-5" />
              <span>Adicionar Devocional</span>
            </button>
          </div>
        )}
      </div>

      {selectedDevotional && (
        <div className="fixed inset-0 bg-white z-[2000] flex flex-col">
          <div className="flex items-center justify-between p-4 border-b bg-gradient-to-r from-teal-50 to-emerald-50">
            <div>
              <h2 className="text-xl font-bold text-gray-900">{selectedDevotional.title}</h2>
              <p className="text-sm text-gray-600">{selectedDevotional.verse}</p>
            </div>
            <button onClick={() => setSelectedDevotional(null)} className="w-10 h-10 bg-red-500 text-white rounded-full flex items-center justify-center shadow-lg text-xl font-bold flex-shrink-0">✕</button>
          </div>
          <div className="flex-1 overflow-auto"><DevotionalViewer devotional={selectedDevotional} /></div>
        </div>
      )}

      {showCreateForm && (
        <div className="fixed inset-0 bg-white z-[2000] flex flex-col">
          <div className="flex items-center justify-between p-4 border-b bg-gradient-to-r from-amber-50 to-yellow-50">
            <div>
              <h2 className="text-xl font-bold text-gray-900">Novo Devocional</h2>
              <p className="text-sm text-gray-600">Crie uma reflexão sobre louvor</p>
            </div>
            <button onClick={() => setShowCreateForm(false)} className="w-10 h-10 bg-red-500 text-white rounded-full flex items-center justify-center shadow-lg text-xl font-bold flex-shrink-0">✕</button>
          </div>
          <div className="flex-1 overflow-auto">
            <DevotionalForm onSave={(newDevotional) => { setDevotionals([...devotionals, { ...newDevotional, favorite: false, createdAt: Date.now() }]); setShowCreateForm(false); }} onCancel={() => setShowCreateForm(false)} />
          </div>
        </div>
      )}

      {showBible && (
        <div className="fixed inset-0 bg-white z-[2000] flex flex-col">
          <div className="flex items-center justify-between p-4 border-b bg-gradient-to-r from-teal-50 to-emerald-50">
            <div>
              <h2 className="text-xl font-bold text-gray-900">Bíblia Sagrada</h2>
              <p className="text-sm text-gray-600">Leia e medite na Palavra</p>
            </div>
            <button onClick={() => setShowBible(false)} className="w-10 h-10 bg-red-500 text-white rounded-full flex items-center justify-center shadow-lg text-xl font-bold flex-shrink-0">✕</button>
          </div>
          <div className="flex-1 overflow-auto"><BibleReader /></div>
        </div>
      )}
    </WorkspaceLayout>
  );
}
