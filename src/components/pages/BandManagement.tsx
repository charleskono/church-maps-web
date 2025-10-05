import React, { useState } from 'react';
import { PlusIcon, TrashIcon } from '@heroicons/react/24/outline';

interface BandManagementProps {
  bands: string[];
  onUpdate: (bands: string[]) => void;
}

export function BandManagement({ bands, onUpdate }: BandManagementProps) {
  const [newBand, setNewBand] = useState('');

  const addBand = () => {
    if (newBand.trim() && !bands.includes(newBand.trim())) {
      onUpdate([...bands, newBand.trim()]);
      setNewBand('');
    }
  };

  const removeBand = (band: string) => {
    if (confirm(`Tem certeza que deseja excluir a banda "${band}"?`)) {
      onUpdate(bands.filter(b => b !== band));
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h3 className="text-lg font-bold text-gray-900 mb-4">Gerenciar Bandas</h3>
      
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          value={newBand}
          onChange={(e) => setNewBand(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && addBand()}
          className="flex-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 text-sm"
          placeholder="Nome da banda"
        />
        <button
          onClick={addBand}
          className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
        >
          <PlusIcon className="w-5 h-5" />
        </button>
      </div>

      <div className="space-y-2">
        {bands.map((band) => (
          <div key={band} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <span className="font-medium text-gray-900">{band}</span>
            <button
              onClick={() => removeBand(band)}
              className="p-1 text-red-500 hover:bg-red-50 rounded"
            >
              <TrashIcon className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
