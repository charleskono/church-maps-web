import { useState, useEffect } from 'react';
import { useModalStore } from '../../stores/modalStore';

interface Band {
  id: string;
  name: string;
  musicianIds: string[];
  leader: string;
  cultos: string[];
  photo?: string;
  favorite: boolean;
  createdAt: number;
}

interface Musician {
  id: string;
  name: string;
  instruments: string[];
  photo?: string;
}

interface BandFormProps {
  band?: Band;
  onSave: (band: Band) => void;
  onCancel: () => void;
}

interface Slot {
  instrument: string;
  musicianId: string;
}

export function BandForm({ band, onSave, onCancel }: BandFormProps) {
  const [name, setName] = useState(band?.name || '');
  const [leader, setLeader] = useState(band?.leader || '');
  const [selectedCultos, setSelectedCultos] = useState<string[]>(band?.cultos || []);
  const [availableCultos, setAvailableCultos] = useState<string[]>([]);
  const [musicians, setMusicians] = useState<Musician[]>([]);
  const [slots, setSlots] = useState<Slot[]>([
    { instrument: 'Vocal', musicianId: '' },
    { instrument: 'Vocal', musicianId: '' },
    { instrument: 'Vocal', musicianId: '' },
    { instrument: 'Guitarra', musicianId: '' },
    { instrument: 'Violão', musicianId: '' },
    { instrument: 'Baixo', musicianId: '' },
    { instrument: 'Bateria', musicianId: '' },
    { instrument: 'Teclado', musicianId: '' },
  ]);
  const { closeModal } = useModalStore();

  useEffect(() => {
    const stored = localStorage.getItem('church-musicians');
    if (stored) {
      const loadedMusicians = JSON.parse(stored);
      setMusicians(loadedMusicians);
      
      // Se está editando, preencher os slots com os músicos da banda
      if (band?.musicianIds && band.musicianIds.length > 0) {
        const newSlots = [...slots];
        band.musicianIds.forEach(musicianId => {
          const musician = loadedMusicians.find((m: Musician) => m.id === musicianId);
          if (musician && musician.instruments) {
            // Encontrar o primeiro slot vazio que corresponde ao instrumento
            for (let i = 0; i < newSlots.length; i++) {
              if (!newSlots[i].musicianId && musician.instruments.some(inst => 
                inst.toLowerCase().includes(newSlots[i].instrument.toLowerCase())
              )) {
                newSlots[i].musicianId = musicianId;
                break;
              }
            }
          }
        });
        setSlots(newSlots);
      }
    }
    
    const storedCultos = localStorage.getItem('church-cultos');
    if (storedCultos) {
      const cultos = JSON.parse(storedCultos).filter((c: string) => c !== 'Domingo');
      setAvailableCultos(cultos);
    } else {
      setAvailableCultos(['Vila Jovem', 'Culto da Família']);
    }
  }, [band]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const selectedMusicianIds = slots.filter(s => s.musicianId).map(s => s.musicianId);
    
    const bandData: Band = {
      id: band?.id || Date.now().toString(),
      name,
      leader,
      musicianIds: selectedMusicianIds,
      cultos: selectedCultos,
      createdAt: band?.createdAt || Date.now(),
    };
    onSave(bandData);
    if (!band) closeModal('band-form-new');
  };

  const updateSlot = (index: number, musicianId: string) => {
    const newSlots = [...slots];
    newSlots[index].musicianId = musicianId;
    setSlots(newSlots);
  };

  const getMusiciansByInstrument = (instrument: string) => {
    return musicians.filter(m => 
      m.instruments?.some(i => i.toLowerCase().includes(instrument.toLowerCase()))
    );
  };

  return (
    <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Nome da Banda *</label>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg" required />
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Líder *</label>
        <input type="text" value={leader} onChange={(e) => setLeader(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg" required />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Cultos</label>
        <div className="flex flex-wrap gap-2">
          {availableCultos.map(culto => (
            <label key={culto} className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
              <input
                type="checkbox"
                checked={selectedCultos.includes(culto)}
                onChange={(e) => {
                  if (e.target.checked) {
                    setSelectedCultos([...selectedCultos, culto]);
                  } else {
                    setSelectedCultos(selectedCultos.filter(c => c !== culto));
                  }
                }}
                className="w-4 h-4"
              />
              <span className="text-sm">{culto}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Formação da Banda</label>
        <div className="space-y-3">
          {slots.map((slot, index) => {
            const availableMusicians = getMusiciansByInstrument(slot.instrument);
            return (
              <div key={index} className="flex items-center gap-2">
                <div className="w-24 text-sm font-medium text-gray-700">{slot.instrument}</div>
                <select
                  value={slot.musicianId}
                  onChange={(e) => updateSlot(index, e.target.value)}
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
      </div>

      <div className="flex gap-2 pt-4 sticky bottom-0 bg-white">
        <button type="submit" className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 font-medium">Salvar</button>
        <button type="button" onClick={onCancel} className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300">Cancelar</button>
      </div>
    </form>
  );
}
