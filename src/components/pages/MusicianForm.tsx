import { useState, useEffect } from 'react';
import { useModalStore } from '../../stores/modalStore';

interface Musician {
  id: string;
  name: string;
  instruments: string[];
  contact: string;
  availability: string;
  status: string;
  bands: string[];
  photo?: string;
  favorite: boolean;
  createdAt: number;
}

interface MusicianFormProps {
  musician?: Musician;
  onSave: (musician: Musician) => void;
  onCancel: () => void;
}

export function MusicianForm({ musician, onSave, onCancel }: MusicianFormProps) {
  const [name, setName] = useState(musician?.name || '');
  const [instruments, setInstruments] = useState(musician?.instruments.join(', ') || '');
  const [contact, setContact] = useState(musician?.contact || '');
  const [availability, setAvailability] = useState(musician?.availability || 'Ambos');
  const [status, setStatus] = useState(musician?.status || 'Disponível');
  const [selectedBands, setSelectedBands] = useState<string[]>(musician?.bands || []);
  const [photo, setPhoto] = useState(musician?.photo || '');
  const [availableBands, setAvailableBands] = useState<{id: string, name: string}[]>([]);
  const { closeModal } = useModalStore();

  useEffect(() => {
    const stored = localStorage.getItem('church-bands-list');
    if (stored) {
      const bands = JSON.parse(stored);
      setAvailableBands(bands);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const musicianData: Musician = {
      id: musician?.id || Date.now().toString(),
      name,
      instruments: instruments.split(',').map(i => i.trim()).filter(i => i),
      contact,
      availability,
      status,
      bands: selectedBands,
      photo,
      favorite: musician?.favorite || false,
      createdAt: musician?.createdAt || Date.now(),
    };
    onSave(musicianData);
    if (!musician) closeModal('musician-form-new');
  };

  return (
    <form onSubmit={handleSubmit} className="p-6 space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Nome *</label>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg" required />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Instrumentos * (separados por vírgula)</label>
        <input type="text" value={instruments} onChange={(e) => setInstruments(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg" placeholder="Guitarra, Violão, Baixo" required />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Contato</label>
        <input type="text" value={contact} onChange={(e) => setContact(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg" placeholder="Email ou telefone" />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Disponibilidade</label>
        <select value={availability} onChange={(e) => setAvailability(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg">
          <option>Sábados</option>
          <option>Domingos</option>
          <option>Ambos</option>
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
        <select value={status} onChange={(e) => setStatus(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg">
          <option>Disponível</option>
          <option>Banco de Músicos</option>
          <option>Em Avaliação</option>
          <option>Indisponível</option>
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Bandas</label>
        <div className="space-y-2 max-h-40 overflow-y-auto border border-gray-200 rounded-lg p-3">
          {availableBands.map(band => (
            <label key={band.id} className="flex items-center gap-2 p-2 hover:bg-gray-50 rounded cursor-pointer">
              <input
                type="checkbox"
                checked={selectedBands.includes(band.name)}
                onChange={(e) => {
                  if (e.target.checked) {
                    setSelectedBands([...selectedBands, band.name]);
                  } else {
                    setSelectedBands(selectedBands.filter(b => b !== band.name));
                  }
                }}
                className="w-4 h-4"
              />
              <span className="text-sm">{band.name}</span>
            </label>
          ))}
          {availableBands.length === 0 && (
            <div className="text-sm text-gray-500 text-center py-2">Nenhuma banda cadastrada</div>
          )}
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Foto (URL)</label>
        <input type="text" value={photo} onChange={(e) => setPhoto(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg" placeholder="https://exemplo.com/foto.jpg" />
        {photo && <img src={photo} alt="Preview" className="mt-2 w-20 h-20 rounded-full object-cover" />}
      </div>
      <div className="flex gap-2 pt-4">
        <button type="submit" className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">Salvar</button>
        <button type="button" onClick={onCancel} className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300">Cancelar</button>
      </div>
    </form>
  );
}
