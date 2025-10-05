import React, { useState, useEffect } from 'react';
import { PlusIcon } from '@heroicons/react/24/outline';

interface Band {
  id: string;
  name: string;
  musicianIds: string[];
  leader: string;
  cultos: string[];
  createdAt: number;
}

interface Song {
  id: string;
  title: string;
  artist: string;
}

interface Musician {
  id: string;
  name: string;
  instruments: string[];
}

interface ScaleFormProps {
  scale?: any;
  cultos: string[];
  bands: Band[];
  onSave: (scale: any) => void;
  onCancel: () => void;
}

export function ScaleForm({ scale, cultos, bands, onSave, onCancel }: ScaleFormProps) {
  const [formData, setFormData] = useState({
    bandId: scale?.bandId || '',
    bandName: scale?.bandName || '',
    culto: scale?.culto || 'Vila Jovem',
    date: scale?.date || '',
    week: scale?.week || '',
    repertoire: scale?.repertoire || [],
    customMusicianIds: scale?.customMusicianIds || []
  });
  const [songs, setSongs] = useState<Song[]>([]);
  const [musicians, setMusicians] = useState<Musician[]>([]);
  const [showCreateBand, setShowCreateBand] = useState(false);
  const [showCustomMusicians, setShowCustomMusicians] = useState(false);
  const [newBandName, setNewBandName] = useState('');
  const [newBandLeader, setNewBandLeader] = useState('');
  const [newBandSlots, setNewBandSlots] = useState<{instrument: string, musicianId: string}[]>([
    { instrument: 'Vocal', musicianId: '' },
    { instrument: 'Vocal', musicianId: '' },
    { instrument: 'Vocal', musicianId: '' },
    { instrument: 'Guitarra', musicianId: '' },
    { instrument: 'Violão', musicianId: '' },
    { instrument: 'Baixo', musicianId: '' },
    { instrument: 'Bateria', musicianId: '' },
    { instrument: 'Teclado', musicianId: '' },
  ]);
  const [customSlots, setCustomSlots] = useState<{instrument: string, musicianId: string}[]>([
    { instrument: 'Vocal', musicianId: '' },
    { instrument: 'Vocal', musicianId: '' },
    { instrument: 'Vocal', musicianId: '' },
    { instrument: 'Guitarra', musicianId: '' },
    { instrument: 'Violão', musicianId: '' },
    { instrument: 'Baixo', musicianId: '' },
    { instrument: 'Bateria', musicianId: '' },
    { instrument: 'Teclado', musicianId: '' },
  ]);

  useEffect(() => {
    const stored = localStorage.getItem('church-songs');
    if (stored) setSongs(JSON.parse(stored));

    const storedMusicians = localStorage.getItem('church-musicians');
    if (storedMusicians) setMusicians(JSON.parse(storedMusicians));
  }, []);

  const handleBandChange = (bandId: string) => {
    if (bandId === 'new') {
      setShowCreateBand(true);
      return;
    }
    const band = bands.find(b => b.id === bandId);
    setFormData({ 
      ...formData, 
      bandId, 
      bandName: band?.name || '',
      customMusicianIds: []
    });
    setShowCustomMusicians(false);
  };

  const createNewBand = () => {
    if (!newBandName || !newBandLeader) return;
    
    const selectedMusicianIds = newBandSlots.filter(s => s.musicianId).map(s => s.musicianId);
    
    const newBand: Band = {
      id: Date.now().toString(),
      name: newBandName,
      leader: newBandLeader,
      musicianIds: selectedMusicianIds,
      cultos: [formData.culto],
      createdAt: Date.now()
    };

    const storedBands = localStorage.getItem('church-bands-list');
    const currentBands = storedBands ? JSON.parse(storedBands) : [];
    localStorage.setItem('church-bands-list', JSON.stringify([...currentBands, newBand]));

    setFormData({
      ...formData,
      bandId: newBand.id,
      bandName: newBand.name
    });

    setShowCreateBand(false);
    setNewBandName('');
    setNewBandLeader('');
    setNewBandSlots([
      { instrument: 'Vocal', musicianId: '' },
      { instrument: 'Vocal', musicianId: '' },
      { instrument: 'Vocal', musicianId: '' },
      { instrument: 'Guitarra', musicianId: '' },
      { instrument: 'Violão', musicianId: '' },
      { instrument: 'Baixo', musicianId: '' },
      { instrument: 'Bateria', musicianId: '' },
      { instrument: 'Teclado', musicianId: '' },
    ]);
  };

  const toggleSong = (songId: string) => {
    setFormData({
      ...formData,
      repertoire: formData.repertoire.includes(songId)
        ? formData.repertoire.filter((id: string) => id !== songId)
        : [...formData.repertoire, songId]
    });
  };

  const updateNewBandSlot = (index: number, musicianId: string) => {
    const newSlots = [...newBandSlots];
    newSlots[index].musicianId = musicianId;
    setNewBandSlots(newSlots);
  };

  const updateCustomSlot = (index: number, musicianId: string) => {
    const newSlots = [...customSlots];
    newSlots[index].musicianId = musicianId;
    setCustomSlots(newSlots);
  };

  const getMusiciansByInstrument = (instrument: string) => {
    return musicians.filter(m => 
      m.instruments?.some(i => i.toLowerCase().includes(instrument.toLowerCase()))
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalData = { ...formData };
    if (showCustomMusicians) {
      finalData.customMusicianIds = customSlots.filter(s => s.musicianId).map(s => s.musicianId);
    }
    onSave(finalData);
  };

  const selectedBand = bands.find(b => b.id === formData.bandId);
  const displayMusicians = showCustomMusicians && formData.customMusicianIds.length > 0
    ? formData.customMusicianIds
    : selectedBand?.musicianIds || [];

  return (
    <div className="flex flex-col h-full">
      <form onSubmit={handleSubmit} className="flex-1 overflow-auto p-4 md:p-6">
        <div className="max-w-2xl mx-auto space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Banda *
            </label>
            <select
              required
              value={formData.bandId}
              onChange={(e) => handleBandChange(e.target.value)}
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500"
            >
              <option value="">Selecione uma banda</option>
              {bands.map(band => (
                <option key={band.id} value={band.id}>{band.name}</option>
              ))}
              <option value="new">+ Criar Nova Banda</option>
            </select>
          </div>

          {showCreateBand && (
            <div className="border-2 border-purple-200 rounded-lg p-4 bg-purple-50 space-y-3">
              <h3 className="font-semibold text-purple-900">Criar Nova Banda</h3>
              <input
                type="text"
                placeholder="Nome da banda"
                value={newBandName}
                onChange={(e) => setNewBandName(e.target.value)}
                className="w-full px-3 py-2 border rounded-lg"
              />
              <input
                type="text"
                placeholder="Líder"
                value={newBandLeader}
                onChange={(e) => setNewBandLeader(e.target.value)}
                className="w-full px-3 py-2 border rounded-lg"
              />
              <div className="max-h-64 overflow-y-auto border rounded-lg p-3 bg-white space-y-3">
                {newBandSlots.map((slot, index) => {
                  const availableMusicians = getMusiciansByInstrument(slot.instrument);
                  return (
                    <div key={index} className="flex items-center gap-2">
                      <div className="w-20 text-sm font-medium text-gray-700">{slot.instrument}</div>
                      <select
                        value={slot.musicianId}
                        onChange={(e) => updateNewBandSlot(index, e.target.value)}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm"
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
                <button type="button" onClick={createNewBand} className="flex-1 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700">
                  Criar Banda
                </button>
                <button type="button" onClick={() => setShowCreateBand(false)} className="flex-1 bg-gray-200 px-4 py-2 rounded-lg hover:bg-gray-300">
                  Cancelar
                </button>
              </div>
            </div>
          )}

          {formData.bandId && !showCreateBand && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-medium text-gray-700">Músicos</label>
                <button
                  type="button"
                  onClick={() => setShowCustomMusicians(!showCustomMusicians)}
                  className="text-sm text-purple-600 hover:text-purple-700 font-medium"
                >
                  {showCustomMusicians ? 'Usar banda padrão' : 'Personalizar músicos'}
                </button>
              </div>
              {showCustomMusicians ? (
                <div className="border rounded-lg p-3 max-h-64 overflow-y-auto space-y-3 bg-gray-50">
                  {customSlots.map((slot, index) => {
                    const availableMusicians = getMusiciansByInstrument(slot.instrument);
                    return (
                      <div key={index} className="flex items-center gap-2">
                        <div className="w-20 text-sm font-medium text-gray-700">{slot.instrument}</div>
                        <select
                          value={slot.musicianId}
                          onChange={(e) => updateCustomSlot(index, e.target.value)}
                          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm"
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
              ) : (
                <div className="text-sm text-gray-600 bg-gray-50 rounded-lg p-3">
                  {displayMusicians.length} músicos da banda
                </div>
              )}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Repertório
            </label>
            <div className="border rounded-lg p-3 max-h-48 overflow-y-auto space-y-2">
              {songs.map(song => (
                <label key={song.id} className="flex items-center gap-2 p-2 hover:bg-gray-50 rounded cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.repertoire.includes(song.id)}
                    onChange={() => toggleSong(song.id)}
                    className="w-4 h-4"
                  />
                  <div className="flex-1">
                    <div className="text-sm font-medium">{song.title}</div>
                    <div className="text-xs text-gray-600">{song.artist}</div>
                  </div>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Culto *
            </label>
            <select
              required
              value={formData.culto}
              onChange={(e) => setFormData({ ...formData, culto: e.target.value })}
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500"
            >
              <option value="">Selecione um culto</option>
              {cultos.map(culto => (
                <option key={culto} value={culto}>{culto}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Data *
              </label>
              <input
                type="date"
                required
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Semana
              </label>
              <input
                type="text"
                value={formData.week}
                onChange={(e) => setFormData({ ...formData, week: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500"
                placeholder="Ex: 1º sem, 2º sem"
              />
            </div>
          </div>

          <div className="flex gap-3 pt-6">
            <button
              type="submit"
              className="flex-1 bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors font-medium"
            >
              Salvar
            </button>
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 bg-gray-200 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-300 transition-colors font-medium"
            >
              Cancelar
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
