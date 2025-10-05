import React, { useState } from 'react';

interface DevotionalFormProps {
  devotional?: any;
  onSave: (devotional: any) => void;
  onCancel: () => void;
}

export function DevotionalForm({ devotional, onSave, onCancel }: DevotionalFormProps) {
  const [formData, setFormData] = useState({
    title: devotional?.title || '',
    verse: devotional?.verse || '',
    content: devotional?.content || '',
    date: devotional?.date || new Date().toISOString().split('T')[0],
    tags: devotional?.tags?.join(', ') || ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      id: devotional?.id || Date.now(),
      ...formData,
      tags: formData.tags.split(',').map(t => t.trim()).filter(Boolean)
    });
  };

  return (
    <div className="flex flex-col h-full">
      <form onSubmit={handleSubmit} className="flex-1 overflow-auto p-4 md:p-6">
        <div className="max-w-2xl mx-auto space-y-4 md:space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Título *</label>
            <input type="text" required value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} className="w-full px-3 md:px-4 py-3 border rounded-lg focus:ring-2 focus:ring-teal-500 text-base" placeholder="Ex: Adoração em Espírito e Verdade" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Versículo Base *</label>
            <input type="text" required value={formData.verse} onChange={(e) => setFormData({ ...formData, verse: e.target.value })} className="w-full px-3 md:px-4 py-3 border rounded-lg focus:ring-2 focus:ring-teal-500 text-base" placeholder="Ex: João 4:23-24" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Data</label>
            <input type="date" value={formData.date} onChange={(e) => setFormData({ ...formData, date: e.target.value })} className="w-full px-3 md:px-4 py-3 border rounded-lg focus:ring-2 focus:ring-teal-500 text-base" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Tags</label>
            <input type="text" value={formData.tags} onChange={(e) => setFormData({ ...formData, tags: e.target.value })} className="w-full px-3 md:px-4 py-3 border rounded-lg focus:ring-2 focus:ring-teal-500 text-base" placeholder="Ex: Adoração, Louvor, Gratidão" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Conteúdo *</label>
            <textarea required value={formData.content} onChange={(e) => setFormData({ ...formData, content: e.target.value })} className="w-full px-3 md:px-4 py-3 border rounded-lg focus:ring-2 focus:ring-teal-500 text-base" rows={12} placeholder="Escreva sua reflexão sobre o versículo e como ele se relaciona com o louvor..." />
          </div>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-6 pb-4">
            <button type="submit" className="flex-1 bg-amber-600 text-white px-6 py-3.5 rounded-lg hover:bg-amber-700 transition-colors font-medium text-base">Salvar Devocional</button>
            <button type="button" onClick={onCancel} className="flex-1 bg-gray-200 text-gray-700 px-6 py-3.5 rounded-lg hover:bg-gray-300 transition-colors font-medium text-base">Cancelar</button>
          </div>
        </div>
      </form>
    </div>
  );
}
