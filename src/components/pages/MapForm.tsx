import React, { useState } from 'react';

interface MapFormProps {
  map?: any;
  onSave: (map: any) => void;
  onCancel: () => void;
}

export function MapForm({ map, onSave, onCancel }: MapFormProps) {
  const [formData, setFormData] = useState({
    title: map?.title || '',
    artist: map?.artist || '',
    key: map?.key || 'C',
    date: map?.date || '',
    time: map?.time || '10:00',
    status: map?.status || 'Planejado',
    structure: map?.structure || '',
    content: map?.content || ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      id: map?.id || Date.now(),
      ...formData
    });
  };

  return (
    <div className="flex flex-col h-full">
      <div className="hidden md:block p-6 border-b bg-gradient-to-r from-green-50 to-emerald-50">
        <h2 className="text-3xl font-bold text-gray-900">{map ? 'Editar Mapa' : 'Novo Mapa'}</h2>
        <p className="text-gray-600 text-lg">Crie o guia de execução da música</p>
      </div>

      <form onSubmit={handleSubmit} className="flex-1 overflow-auto p-4 md:p-6">
        <div className="max-w-2xl mx-auto space-y-4 md:space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Nome da Música *
            </label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-3 md:px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 text-base"
              placeholder="Ex: Até Que Eu Não Consiga Mais Ficar de Pé"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Artista
              </label>
              <input
                type="text"
                value={formData.artist}
                onChange={(e) => setFormData({ ...formData, artist: e.target.value })}
                className="w-full px-3 md:px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 text-base"
                placeholder="Ex: Daniel Berg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Tom *
              </label>
              <select
                value={formData.key}
                onChange={(e) => setFormData({ ...formData, key: e.target.value })}
                className="w-full px-3 md:px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 text-base"
              >
                {['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B', 'Db', 'Eb', 'Gb', 'Ab', 'Bb'].map(key => (
                  <option key={key} value={key}>{key}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Data do Culto
              </label>
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full px-3 md:px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 text-base"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Horário
              </label>
              <input
                type="time"
                value={formData.time}
                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                className="w-full px-3 md:px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 text-base"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Status
            </label>
            <select
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              className="w-full px-3 md:px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 text-base"
            >
              <option value="Planejado">Planejado</option>
              <option value="Ativo">Ativo</option>
              <option value="Concluído">Concluído</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Ordem Resumida
            </label>
            <input
              type="text"
              value={formData.structure}
              onChange={(e) => setFormData({ ...formData, structure: e.target.value })}
              className="w-full px-3 md:px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 text-base"
              placeholder="Ex: Intro → Verso 1 → Refrão → Ponte → Refrão (2x) → Final"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Conteúdo do Mapa (Acordes, Progressões, Talk Back) *
            </label>
            <textarea
              required
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              className="w-full px-3 md:px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 font-mono text-sm"
              rows={20}
              placeholder={`Intro – ambiente, suave
Db (I) – Bbm (vi) – Ab (V) – Db (I)

Verso 1 – voz em destaque, cresce no final
"Eu não quero ser o centro..." → Db (I) – Bbm (vi)

Refrão – explosão, entrega total
"Deus, derrama a Tua glória..." → Db (I) – Bbm (vi) – Ab (V) – Gb (IV)

🎤 Talk Back:
Intro → ambiente suave, preparar voz
Verso 1 → voz em destaque, clima íntimo`}
            />
            <p className="text-xs text-gray-500 mt-1">
              Use emojis, acordes, progressões e orientações de execução
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-6 pb-4">
            <button
              type="submit"
              className="flex-1 bg-green-600 text-white px-6 py-3.5 rounded-lg hover:bg-green-700 transition-colors font-medium text-base"
            >
              Salvar Mapa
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
