import React, { useState } from 'react';

interface SongFormProps {
  song?: any;
  onSave: (song: any) => void;
  onCancel: () => void;
}

export function SongForm({ song, onSave, onCancel }: SongFormProps) {
  const [formData, setFormData] = useState({
    title: song?.title || '',
    artist: song?.artist || '',
    key: song?.key || 'C',
    bpm: song?.bpm || 80,
    timeSignature: song?.timeSignature || '4/4',
    lyrics: song?.lyrics || '',
    map: song?.map || '',
    link: song?.link || ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      id: Date.now(),
      ...formData,
      tempo: `${formData.bpm} BPM`
    });
  };

  return (
    <div className="flex flex-col h-full">
      <div className="hidden md:block p-6 border-b bg-gradient-to-r from-blue-50 to-indigo-50">
        <h2 className="text-3xl font-bold text-gray-900">Nova Música</h2>
        <p className="text-gray-600 text-lg">Cadastre uma nova cifra</p>
      </div>

      <form onSubmit={handleSubmit} className="flex-1 overflow-auto p-4 md:p-6">
        <div className="max-w-2xl mx-auto space-y-4 md:space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Título da Música *
            </label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-3 md:px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 text-base"
              placeholder="Ex: Amazing Grace"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Artista/Compositor *
            </label>
            <input
              type="text"
              required
              value={formData.artist}
              onChange={(e) => setFormData({ ...formData, artist: e.target.value })}
              className="w-full px-3 md:px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 text-base"
              placeholder="Ex: John Newton"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Tom *
              </label>
              <select
                value={formData.key}
                onChange={(e) => setFormData({ ...formData, key: e.target.value })}
                className="w-full px-3 md:px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 text-base"
              >
                {['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'].map(key => (
                  <option key={key} value={key}>{key}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                BPM *
              </label>
              <input
                type="number"
                min="40"
                max="200"
                required
                value={formData.bpm}
                onChange={(e) => setFormData({ ...formData, bpm: Number(e.target.value) })}
                className="w-full px-3 md:px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 text-base"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Compasso *
            </label>
            <select
              value={formData.timeSignature}
              onChange={(e) => setFormData({ ...formData, timeSignature: e.target.value })}
              className="w-full px-3 md:px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 text-base"
            >
              <option value="4/4">4/4</option>
              <option value="3/4">3/4</option>
              <option value="6/8">6/8</option>
              <option value="2/4">2/4</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Link da Música (YouTube, Spotify, etc.)
            </label>
            <input
              type="url"
              value={formData.link}
              onChange={(e) => setFormData({ ...formData, link: e.target.value })}
              className="w-full px-3 md:px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 text-base"
              placeholder="https://youtube.com/..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Cifra/Letra *
            </label>
            <textarea
              required
              value={formData.lyrics}
              onChange={(e) => setFormData({ ...formData, lyrics: e.target.value })}
              className="w-full px-3 md:px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 font-mono text-base"
              rows={12}
              placeholder="Cole aqui a cifra com acordes e letra..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Mapa (Talk Back)
            </label>
            <textarea
              value={formData.map}
              onChange={(e) => setFormData({ ...formData, map: e.target.value })}
              className="w-full px-3 md:px-4 py-3 border rounded-lg focus:ring-2 focus:ring-purple-500 font-mono text-base"
              rows={8}
              placeholder="Estrutura, progressões, observações...&#10;&#10;Exemplo:&#10;Intro: C G Am F&#10;Verso: C G Am F (2x)&#10;Refrão: F G C Am (2x)"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-6 pb-4">
            <button
              type="submit"
              className="flex-1 bg-blue-600 text-white px-6 py-3.5 rounded-lg hover:bg-blue-700 transition-colors font-medium text-base"
            >
              Salvar Música
            </button>
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 bg-gray-200 text-gray-700 px-6 py-3.5 rounded-lg hover:bg-gray-300 transition-colors font-medium text-base"
            >
              Cancelar
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
