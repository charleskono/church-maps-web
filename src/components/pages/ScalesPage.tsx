import { useState, useEffect } from 'react';
import { WorkspaceLayout } from '../layout/WorkspaceLayout';
import { CalendarIcon, PlusIcon, ChevronLeftIcon, ChevronRightIcon, PencilIcon, MusicalNoteIcon, XMarkIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import { useModalStore } from '../../stores/modalStore';
import { ScaleForm } from './ScaleForm';

interface Band {
  id: string;
  name: string;
  musicianIds: string[];
  leader: string;
  cultos: string[];
  createdAt: number;
}

interface Scale {
  id: number;
  bandId: string;
  bandName: string;
  culto: string;
  date: string;
  week: string;
  repertoire: string[];
  customMusicianIds?: string[];
}

interface Song {
  id: string;
  title: string;
  artist: string;
  key: string;
}

interface Musician {
  id: string;
  name: string;
  instruments: string[];
  photo?: string;
}

export function ScalesPage() {
  const [scales, setScales] = useState<Scale[]>([]);
  const [bands, setBands] = useState<Band[]>([]);
  const [songs, setSongs] = useState<Song[]>([]);
  const [musicians, setMusicians] = useState<Musician[]>([]);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedScale, setSelectedScale] = useState<Scale | null>(null);
  const [editingRepertoire, setEditingRepertoire] = useState(false);
  const [editingMusicians, setEditingMusicians] = useState(false);
  const [selectedSongs, setSelectedSongs] = useState<string[]>([]);
  const [selectedMusicianIds, setSelectedMusicianIds] = useState<string[]>([]);
  const [songSearch, setSongSearch] = useState('');
  const [instrumentSlots, setInstrumentSlots] = useState<{instrument: string, musicianId: string}[]>([]);
  const { openModal } = useModalStore();

  useEffect(() => {
    const storedScales = localStorage.getItem('church-scales');
    if (storedScales) setScales(JSON.parse(storedScales));

    const storedBands = localStorage.getItem('church-bands-list');
    if (storedBands) setBands(JSON.parse(storedBands));

    const storedSongs = localStorage.getItem('church-songs');
    if (storedSongs) setSongs(JSON.parse(storedSongs));

    const storedMusicians = localStorage.getItem('church-musicians');
    if (storedMusicians) setMusicians(JSON.parse(storedMusicians));
  }, []);

  useEffect(() => {
    if (scales.length > 0) {
      localStorage.setItem('church-scales', JSON.stringify(scales));
    }
  }, [scales]);

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(new Date(year, month, i));
    }
    return days;
  };

  const getScaleForDate = (date: Date | null) => {
    if (!date) return null;
    const dateStr = date.toISOString().split('T')[0];
    return scales.find(s => s.date === dateStr);
  };

  const isWeekend = (date: Date | null) => {
    if (!date) return false;
    const day = date.getDay();
    return day === 0 || day === 6; // Domingo ou Sábado
  };

  const previousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));
  };

  const [showCreateForm, setShowCreateForm] = useState(false);

  const openCreateModal = () => {
    const isMobile = window.innerWidth < 768;
    const cultos = ['Vila Jovem', 'Culto da Família'];
    
    if (isMobile) {
      setShowCreateForm(true);
    } else {
      openModal({ 
        id: 'scale-form-new', 
        title: 'Nova Escala', 
        content: <ScaleForm cultos={cultos} bands={bands} onSave={(s) => setScales([...scales, { ...s, id: Date.now() }])} onCancel={() => {}} />, 
        width: 600, 
        height: 600 
      });
    }
  };

  const openScaleDetails = (scale: Scale) => {
    const isMobile = window.innerWidth < 768;
    setSelectedScale(scale);
    setEditingRepertoire(false);
    setEditingMusicians(false);
  };

  const closeScaleDetails = () => {
    setSelectedScale(null);
    setEditingRepertoire(false);
    setEditingMusicians(false);
  };

  const startEditRepertoire = () => {
    if (selectedScale) {
      setSelectedSongs(selectedScale.repertoire || []);
      setSongSearch('');
      setEditingRepertoire(true);
    }
  };

  const saveRepertoire = () => {
    if (selectedScale) {
      setScales(scales.map(s => s.id === selectedScale.id ? { ...s, repertoire: selectedSongs } : s));
      setSelectedScale({ ...selectedScale, repertoire: selectedSongs });
      setEditingRepertoire(false);
    }
  };

  const toggleSong = (songId: string) => {
    setSelectedSongs(prev => 
      prev.includes(songId) ? prev.filter(id => id !== songId) : [...prev, songId]
    );
  };

  const startEditMusicians = () => {
    if (selectedScale) {
      const currentMusicians = selectedScale.customMusicianIds && selectedScale.customMusicianIds.length > 0
        ? selectedScale.customMusicianIds
        : bands.find(b => b.id === selectedScale.bandId)?.musicianIds || [];
      
      // Criar slots baseados nos músicos atuais
      const slots = [
        { instrument: 'Vocal', musicianId: '' },
        { instrument: 'Vocal', musicianId: '' },
        { instrument: 'Vocal', musicianId: '' },
        { instrument: 'Guitarra', musicianId: '' },
        { instrument: 'Violão', musicianId: '' },
        { instrument: 'Baixo', musicianId: '' },
        { instrument: 'Bateria', musicianId: '' },
        { instrument: 'Teclado', musicianId: '' },
      ];
      
      // Preencher slots com músicos atuais
      currentMusicians.forEach(musicianId => {
        const musician = musicians.find(m => m.id === musicianId);
        if (musician && musician.instruments) {
          for (let i = 0; i < slots.length; i++) {
            if (!slots[i].musicianId && musician.instruments.some(inst => 
              inst.toLowerCase().includes(slots[i].instrument.toLowerCase())
            )) {
              slots[i].musicianId = musicianId;
              break;
            }
          }
        }
      });
      
      setInstrumentSlots(slots);
      setEditingMusicians(true);
    }
  };

  const saveMusicians = () => {
    if (selectedScale) {
      const selectedIds = instrumentSlots.filter(s => s.musicianId).map(s => s.musicianId);
      setScales(scales.map(s => s.id === selectedScale.id ? { ...s, customMusicianIds: selectedIds } : s));
      setSelectedScale({ ...selectedScale, customMusicianIds: selectedIds });
      setEditingMusicians(false);
    }
  };

  const updateSlot = (index: number, musicianId: string) => {
    const newSlots = [...instrumentSlots];
    newSlots[index].musicianId = musicianId;
    setInstrumentSlots(newSlots);
  };

  const getMusiciansByInstrument = (instrument: string) => {
    return musicians.filter(m => 
      m.instruments?.some(i => i.toLowerCase().includes(instrument.toLowerCase()))
    );
  };

  const getBandMusicians = (scale: Scale) => {
    // Se a escala tem músicos personalizados, usar eles
    if (scale.customMusicianIds && scale.customMusicianIds.length > 0) {
      return musicians.filter(m => scale.customMusicianIds.includes(m.id));
    }
    // Senão, usar os músicos da banda
    const band = bands.find(b => b.id === scale.bandId);
    if (!band) return [];
    return musicians.filter(m => band.musicianIds.includes(m.id));
  };

  const days = getDaysInMonth(currentDate);
  const monthName = currentDate.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });

  return (
    <WorkspaceLayout title="Escalas" subtitle="Calendário de escalas das bandas" showBackButton={true} onBackClick={() => window.location.href = '/'}>
      <div className="w-full max-w-7xl mx-auto px-4">
        {/* Header com navegação de mês */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <button onClick={previousMonth} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <ChevronLeftIcon className="w-6 h-6 text-gray-600" />
            </button>
            <h2 className="text-2xl font-bold text-gray-900 capitalize">{monthName}</h2>
            <button onClick={nextMonth} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <ChevronRightIcon className="w-6 h-6 text-gray-600" />
            </button>
          </div>
          <button onClick={openCreateModal} className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors shadow-lg">
            <PlusIcon className="w-5 h-5" />
            <span className="hidden sm:inline">Nova Escala</span>
          </button>
        </div>

        {/* Calendário */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
          {/* Dias da semana */}
          <div className="grid grid-cols-7 bg-gray-50 border-b border-gray-200">
            {['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map(day => (
              <div key={day} className="p-3 text-center text-sm font-semibold text-gray-700 border-r border-gray-200 last:border-r-0">
                {day}
              </div>
            ))}
          </div>

          {/* Dias do mês */}
          <div className="grid grid-cols-7">
            {days.map((day, index) => {
              const scale = getScaleForDate(day);
              const isWeekendDay = isWeekend(day);
              
              return (
                <div
                  key={index}
                  className={`min-h-24 sm:min-h-32 p-2 border-r border-b border-gray-200 last:border-r-0 ${
                    !day ? 'bg-gray-50' : isWeekendDay ? 'bg-purple-50' : 'bg-white'
                  } ${scale ? 'cursor-pointer hover:bg-purple-100' : ''}`}
                  onClick={() => scale && openScaleDetails(scale)}
                >
                  {day && (
                    <>
                      <div className={`text-sm font-semibold mb-1 ${isWeekendDay ? 'text-purple-700' : 'text-gray-700'}`}>
                        {day.getDate()}
                      </div>
                      {scale && (
                        <div className="bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-lg p-2 text-xs">
                          <div className="font-bold truncate">{scale.bandName.split(' - ')[0]}</div>
                          <div className="text-purple-100 text-[10px] truncate mt-1">{scale.week}</div>
                        </div>
                      )}
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Modal de criação mobile */}
      {showCreateForm && (
        <div className="fixed inset-0 bg-white z-[2000] flex flex-col">
          <div className="flex items-center justify-between p-4 border-b bg-gradient-to-r from-purple-50 to-indigo-50">
            <div><h2 className="text-xl font-bold text-gray-900">Nova Escala</h2></div>
            <button onClick={() => setShowCreateForm(false)} className="w-10 h-10 bg-red-500 text-white rounded-full flex items-center justify-center shadow-lg text-xl font-bold flex-shrink-0">✕</button>
          </div>
          <div className="flex-1 overflow-auto">
            <ScaleForm 
              cultos={['Vila Jovem', 'Culto da Família']} 
              bands={bands} 
              onSave={(s) => { setScales([...scales, { ...s, id: Date.now() }]); setShowCreateForm(false); }} 
              onCancel={() => setShowCreateForm(false)} 
            />
          </div>
        </div>
      )}

      {/* Modal de detalhes da escala */}
      {selectedScale && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-[2000] flex items-center justify-center p-0 md:p-4">
          <div className="bg-white md:rounded-xl shadow-2xl w-full md:max-w-2xl h-full md:h-auto md:max-h-[90vh] overflow-hidden flex flex-col">
            {/* Header */}
            <div className="p-4 md:p-6 border-b bg-gradient-to-r from-purple-50 to-indigo-50">
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <h2 className="text-lg md:text-2xl font-bold text-gray-900 truncate">{selectedScale.bandName}</h2>
                  <p className="text-sm md:text-base text-gray-600 mt-1">
                    {new Date(selectedScale.date).toLocaleDateString('pt-BR', { weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' })}
                  </p>
                  <div className="flex gap-2 mt-2">
                    <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm font-medium">{selectedScale.week}</span>
                    <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">{selectedScale.culto}</span>
                  </div>
                </div>
                <button onClick={closeScaleDetails} className="p-2 hover:bg-gray-200 rounded-lg transition-colors">
                  <XMarkIcon className="w-6 h-6 text-gray-600" />
                </button>
              </div>
            </div>

            {/* Conteúdo */}
            <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4 md:space-y-6">
              {/* Músicos */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-semibold text-gray-500 uppercase">Músicos ({getBandMusicians(selectedScale).length})</h3>
                  {!editingMusicians && (
                    <button 
                      onClick={startEditMusicians}
                      className="flex items-center gap-1 text-sm text-purple-600 hover:text-purple-700 font-medium"
                    >
                      <PencilIcon className="w-4 h-4" />
                      Editar
                    </button>
                  )}
                </div>

                {editingMusicians ? (
                  <div className="space-y-3">
                    <div className="max-h-96 overflow-y-auto border border-gray-300 rounded-lg p-4 bg-white space-y-3">
                      {instrumentSlots.map((slot, index) => {
                        const availableMusicians = getMusiciansByInstrument(slot.instrument);
                        return (
                          <div key={index} className="flex items-center gap-3">
                            <div className="w-20 text-sm font-medium text-gray-700">{slot.instrument}</div>
                            <select
                              value={slot.musicianId}
                              onChange={(e) => updateSlot(index, e.target.value)}
                              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-purple-500"
                            >
                              <option value="">Selecionar músico</option>
                              {availableMusicians.map(musician => (
                                <option key={musician.id} value={musician.id}>
                                  {musician.name}
                                </option>
                              ))}
                            </select>
                          </div>
                        );
                      })}
                    </div>
                    <div className="flex gap-2">
                      <button 
                        onClick={saveMusicians}
                        className="flex-1 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 font-medium"
                      >
                        Salvar
                      </button>
                      <button 
                        onClick={() => setEditingMusicians(false)}
                        className="flex-1 bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300 font-medium"
                      >
                        Cancelar
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-3">
                    {getBandMusicians(selectedScale).map(musician => (
                      <div key={musician.id} className="flex items-center gap-3 bg-gray-50 rounded-lg p-3 border border-gray-200">
                        <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="text-white font-bold text-sm">{musician.name.charAt(0)}</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-medium text-gray-900 truncate">{musician.name}</div>
                          <div className="text-xs text-gray-600 truncate">{musician.instruments?.join(', ')}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Repertório */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-semibold text-gray-500 uppercase">Repertório</h3>
                  {!editingRepertoire && (
                    <button 
                      onClick={startEditRepertoire}
                      className="flex items-center gap-1 text-sm text-purple-600 hover:text-purple-700 font-medium"
                    >
                      <PencilIcon className="w-4 h-4" />
                      Editar
                    </button>
                  )}
                </div>

                {editingRepertoire ? (
                  <div className="space-y-3">
                    <div className="relative">
                      <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <input 
                        type="text" 
                        placeholder="Buscar músicas..." 
                        value={songSearch} 
                        onChange={(e) => setSongSearch(e.target.value)} 
                        className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 text-sm"
                      />
                    </div>
                    <div className="max-h-64 overflow-y-auto border border-gray-300 rounded-lg p-3 bg-white space-y-2">
                      {songs.filter(song => 
                        song.title.toLowerCase().includes(songSearch.toLowerCase()) ||
                        song.artist.toLowerCase().includes(songSearch.toLowerCase())
                      ).map(song => (
                        <label key={song.id} className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded cursor-pointer">
                          <input
                            type="checkbox"
                            checked={selectedSongs.includes(song.id)}
                            onChange={() => toggleSong(song.id)}
                            className="w-4 h-4 text-purple-600"
                          />
                          <div className="flex-1">
                            <div className="font-medium text-gray-900">{song.title}</div>
                            <div className="text-xs text-gray-600">{song.artist} • {song.key}</div>
                          </div>
                        </label>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <button 
                        onClick={saveRepertoire}
                        className="flex-1 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 font-medium"
                      >
                        Salvar
                      </button>
                      <button 
                        onClick={() => setEditingRepertoire(false)}
                        className="flex-1 bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300 font-medium"
                      >
                        Cancelar
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {(selectedScale.repertoire || []).length > 0 ? (
                      selectedScale.repertoire.map(songId => {
                        const song = songs.find(s => s.id === songId);
                        return song ? (
                          <div 
                            key={song.id} 
                            onClick={() => window.location.href = `/songs?open=${song.id}`}
                            className="flex items-center gap-3 bg-gray-50 rounded-lg p-3 border border-gray-200 cursor-pointer hover:bg-purple-50 hover:border-purple-300 transition-all"
                          >
                            <MusicalNoteIcon className="w-5 h-5 text-purple-600 flex-shrink-0" />
                            <div className="flex-1">
                              <div className="font-medium text-gray-900">{song.title}</div>
                              <div className="text-sm text-gray-600">{song.artist} • Tom: {song.key}</div>
                            </div>
                          </div>
                        ) : null;
                      })
                    ) : (
                      <div className="text-center py-6 text-gray-500">
                        <MusicalNoteIcon className="w-12 h-12 text-gray-300 mx-auto mb-2" />
                        <p className="text-sm">Nenhuma música no repertório</p>
                        <button 
                          onClick={startEditRepertoire}
                          className="mt-2 text-purple-600 hover:text-purple-700 font-medium text-sm"
                        >
                          Adicionar músicas
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </WorkspaceLayout>
  );
}
