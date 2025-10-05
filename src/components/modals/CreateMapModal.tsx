import React, { useState } from 'react';
import { XMarkIcon } from '@heroicons/react/24/outline';
import { mockSongs } from '../../data/mocks';
import type { Song } from '../../data/mocks';

interface CreateMapModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (map: MapData) => void;
}

interface MapData {
  songId: string;
  key: string;
  notes: string;
}

const MUSICAL_KEYS = [
  'C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'
];

// Função para transpor acordes (simplificada)
function transposeChord(chord: string, fromKey: string, toKey: string): string {
  const keys = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
  const fromIndex = keys.indexOf(fromKey);
  const toIndex = keys.indexOf(toKey);
  const semitoneDifference = toIndex - fromIndex;

  // Esta é uma implementação simplificada
  // Em um sistema real, você usaria uma biblioteca de teoria musical
  return chord; // Por enquanto, retorna o acorde original
}

export function CreateMapModal({ isOpen, onClose, onSubmit }: CreateMapModalProps) {
  const [formData, setFormData] = useState<MapData>({
    songId: '',
    key: 'C',
    notes: ''
  });

  const selectedSong = mockSongs.find(song => song.id === formData.songId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.songId && formData.notes) {
      onSubmit(formData);
      setFormData({ songId: '', key: 'C', notes: '' });
      onClose();
    }
  };

  const handleChange = (field: keyof MapData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  // Simular transposição de acordes
  const transposedChords = selectedSong && formData.key !== selectedSong.key 
    ? `Transposição de ${selectedSong.key} para ${formData.key}\n\n[Acordes transpostos apareceriam aqui]`
    : '';

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-gray-200">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900">Criar Novo Mapa</h2>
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
              <label htmlFor="song" className="block text-sm font-medium text-gray-700 mb-2">
                Selecionar Música *
              </label>
              <select
                id="song"
                value={formData.songId}
                onChange={(e) => handleChange('songId', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              >
                <option value="">Selecione uma música...</option>
                {mockSongs.map(song => (
                  <option key={song.id} value={song.id}>
                    {song.title} - {song.artist}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="key" className="block text-sm font-medium text-gray-700 mb-2">
                Tom do Mapa
              </label>
              <select
                id="key"
                value={formData.key}
                onChange={(e) => handleChange('key', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                {MUSICAL_KEYS.map(key => (
                  <option key={key} value={key}>{key}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Informações da música selecionada */}
          {selectedSong && (
            <div className="bg-green-50 p-4 rounded-lg">
              <h3 className="font-semibold text-green-800 mb-2">Música Selecionada:</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium">Título:</span> {selectedSong.title}
                </div>
                <div>
                  <span className="font-medium">Artista:</span> {selectedSong.artist}
                </div>
                <div>
                  <span className="font-medium">Tom Original:</span> {selectedSong.key}
                </div>
                <div>
                  <span className="font-medium">Tom do Mapa:</span> {formData.key}
                  {formData.key !== selectedSong.key && (
                    <span className="ml-2 text-orange-600 font-medium">
                      (Transposição necessária)
                    </span>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Área para notas específicas do mapa */}
          <div>
            <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-2">
              Notas do Mapa *
            </label>
            <textarea
              id="notes"
              value={formData.notes}
              onChange={(e) => handleChange('notes', e.target.value)}
              rows={8}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              placeholder="Adicione notas específicas para este mapa: introdução, interlúdios, variações, etc."
              required
            />
            <p className="mt-2 text-sm text-gray-500">
              Use este espaço para anotações específicas do mapa, como arranjos, introduções, finais, etc.
            </p>
          </div>

          {/* Preview das cifras transpostas */}
          {transposedChords && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Preview das Cifras Transpostas
              </label>
              <div className="bg-gray-50 p-4 rounded-lg font-mono text-sm">
                {transposedChords}
              </div>
            </div>
          )}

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
              Criar Mapa
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
