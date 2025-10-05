import React, { useState } from 'react';
import { PlusIcon, TrashIcon } from '@heroicons/react/24/outline';

interface CultoManagementProps {
  cultos: string[];
  onUpdate: (cultos: string[]) => void;
}

export function CultoManagement({ cultos, onUpdate }: CultoManagementProps) {
  const [newCulto, setNewCulto] = useState('');

  const addCulto = () => {
    if (newCulto.trim() && !cultos.includes(newCulto.trim())) {
      onUpdate([...cultos, newCulto.trim()]);
      setNewCulto('');
    }
  };

  const removeCulto = (culto: string) => {
    if (confirm(`Tem certeza que deseja excluir o culto "${culto}"?`)) {
      onUpdate(cultos.filter(c => c !== culto));
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h3 className="text-lg font-bold text-gray-900 mb-4">Gerenciar Cultos</h3>
      
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          value={newCulto}
          onChange={(e) => setNewCulto(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && addCulto()}
          className="flex-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 text-sm"
          placeholder="Nome do culto"
        />
        <button
          onClick={addCulto}
          className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
        >
          <PlusIcon className="w-5 h-5" />
        </button>
      </div>

      <div className="space-y-2">
        {cultos.map((culto) => (
          <div key={culto} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <span className="font-medium text-gray-900">{culto}</span>
            <button
              onClick={() => removeCulto(culto)}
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
