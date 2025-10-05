import React, { useState } from 'react';
import { XMarkIcon } from '@heroicons/react/24/outline';

interface CreateSongModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (song: SongData) => void;
}

interface SongData {
  title: string;
  artist: string;
  key: string;
  chords: string;
}

const MUSICAL_KEYS = [
  'C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'
];

export function CreateSongModal({ isOpen, onClose, onSubmit }: CreateSongModalProps) {
  const [formData, setFormData] = useState<SongData>({
    title: '',
    artist: '',
    key: 'C',
    chords: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.title && formData.artist && formData.chords) {
      onSubmit(formData);
      setFormData({ title: '', artist: '', key: 'C', chords: '' });
      onClose();
    }
  };

  const handleChange = (field: keyof SongData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-gray-200">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900">Criar Nova Cifra</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <XMarkIcon className="h-6 w-6 text-gray-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
                Nome da Música *
              </label>
              <input
                type="text"
                id="title"
                value={formData.title}
                onChange={(e) => handleChange('title', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Ex: Grande é o Senhor"
                required
              />
            </div>

            <div>
              <label htmlFor="artist" className="block text-sm font-medium text-gray-700 mb-2">
                Artista *
              </label>
              <input
                type="text"
                id="artist"
                value={formData.artist}
                onChange={(e) => handleChange('artist', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Ex: Adhemar de Campos"
                required
              />
            </div>
          </div>

          <div>
            <label htmlFor="key" className="block text-sm font-medium text-gray-700 mb-2">
              Tom da Música
            </label>
            <select
              id="key"
              value={formData.key}
              onChange={(e) => handleChange('key', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            >
              {MUSICAL_KEYS.map(key => (
                <option key={key} value={key}>{key}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="chords" className="block text-sm font-medium text-gray-700 mb-2">
              Cifras *
            </label>
            <textarea
              id="chords"
              value={formData.chords}
              onChange={(e) => handleChange('chords', e.target.value)}
              rows={12}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent font-mono text-sm"
              placeholder="Cole aqui as cifras da música..."
              required
            />
            <p className="mt-2 text-sm text-gray-500">
              Dica: Você pode colar as cifras diretamente aqui. O sistema detectará automaticamente os acordes.
            </p>
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-blue-600 text-white hover:bg-blue-700 rounded-lg transition-colors"
            >
              Criar Cifra
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
