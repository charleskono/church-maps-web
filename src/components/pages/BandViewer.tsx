import { useState, useEffect } from 'react';
import { UserIcon } from '@heroicons/react/24/outline';

interface Band {
  id: string;
  name: string;
  musicianIds: string[];
  leader: string;
  cultos: string[];
  createdAt: number;
}

interface Musician {
  id: string;
  name: string;
  instruments: string[];
  photo?: string;
}

interface BandViewerProps {
  band: Band;
  repertoire?: string[];
}

export function BandViewer({ band }: BandViewerProps) {
  const [musicians, setMusicians] = useState<Musician[]>([]);

  useEffect(() => {
    const storedMusicians = localStorage.getItem('church-musicians');
    if (storedMusicians) {
      const allMusicians: Musician[] = JSON.parse(storedMusicians);
      setMusicians(allMusicians.filter(m => band.musicianIds.includes(m.id)));
    }
  }, [band.musicianIds]);

  if (!band) {
    return <div className="p-6">Banda não encontrada</div>;
  }

  return (
    <div className="p-6 space-y-6">

      <div>
        <h3 className="text-sm font-semibold text-gray-500 uppercase mb-2">Nome</h3>
        <p className="text-lg font-semibold text-gray-900">{band.name || 'Sem nome'}</p>
      </div>

      <div>
        <h3 className="text-sm font-semibold text-gray-500 uppercase mb-2">Líder</h3>
        <p className="text-gray-900">{band.leader || 'Não informado'}</p>
      </div>

      {band.cultos && band.cultos.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold text-gray-500 uppercase mb-2">Cultos</h3>
          <div className="flex flex-wrap gap-2">
            {band.cultos.map((culto, i) => (
              <span key={i} className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm font-medium">{culto}</span>
            ))}
          </div>
        </div>
      )}

      <div>
        <h3 className="text-sm font-semibold text-gray-500 uppercase mb-2">Músicos ({musicians.length})</h3>
        <div className="space-y-2">
          {musicians.map(musician => (
            <div key={musician.id} className="bg-gray-50 rounded-lg p-3 border border-gray-200 flex items-center gap-3">
              {musician.photo ? (
                <img src={musician.photo} alt={musician.name} className="w-10 h-10 rounded-full object-cover" />
              ) : (
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center">
                  <UserIcon className="w-5 h-5 text-white" />
                </div>
              )}
              <div className="flex-1">
                <div className="font-medium text-gray-900">{musician.name}</div>
                <div className="text-sm text-gray-600">{musician.instruments?.join(', ') || 'Sem instrumentos'}</div>
              </div>
            </div>
          ))}
          {musicians.length === 0 && (
            <div className="text-sm text-gray-500 text-center py-4">Nenhum músico na banda</div>
          )}
        </div>
      </div>
    </div>
  );
}
