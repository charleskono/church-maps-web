interface Musician {
  id: string;
  name: string;
  instruments: string[];
  contact: string;
  availability: string;
  status: string;
  bands: string[];
  photo?: string;
}

interface MusicianViewerProps {
  musician: Musician;
}

export function MusicianViewer({ musician }: MusicianViewerProps) {
  if (!musician) {
    return <div className="p-6">Músico não encontrado</div>;
  }

  return (
    <div className="p-6 space-y-6">
      {musician.photo && (
        <div className="flex justify-center">
          <img src={musician.photo} alt={musician.name} className="w-32 h-32 rounded-full object-cover border-4 border-blue-100" />
        </div>
      )}
      
      <div>
        <h3 className="text-sm font-semibold text-gray-500 uppercase mb-2">Nome</h3>
        <p className="text-lg font-semibold text-gray-900">{musician.name || 'Sem nome'}</p>
      </div>

      {musician.instruments && musician.instruments.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold text-gray-500 uppercase mb-2">Instrumentos</h3>
          <div className="flex flex-wrap gap-2">
            {musician.instruments.map((instrument, i) => (
              <span key={i} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">{instrument}</span>
            ))}
          </div>
        </div>
      )}

      {musician.contact && (
        <div>
          <h3 className="text-sm font-semibold text-gray-500 uppercase mb-2">Contato</h3>
          <p className="text-gray-900">{musician.contact}</p>
        </div>
      )}

      <div>
        <h3 className="text-sm font-semibold text-gray-500 uppercase mb-2">Disponibilidade</h3>
        <div className="flex flex-wrap gap-2">
          {musician.availability === 'Ambos' ? (
            <>
              <span className="inline-flex px-3 py-1 rounded-full text-sm font-medium bg-purple-100 text-purple-800">Sábados</span>
              <span className="inline-flex px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">Domingos</span>
            </>
          ) : (
            <span className={`inline-flex px-3 py-1 rounded-full text-sm font-medium ${
              musician.availability === 'Domingos' ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800'
            }`}>{musician.availability || 'Não informado'}</span>
          )}
        </div>
      </div>

      <div>
        <h3 className="text-sm font-semibold text-gray-500 uppercase mb-2">Status</h3>
        <span className={`inline-flex px-3 py-1 rounded-full text-sm font-medium ${
          musician.status === 'Disponível' ? 'bg-green-100 text-green-800' :
          musician.status === 'Banco de Músicos' ? 'bg-blue-100 text-blue-800' :
          musician.status === 'Em Avaliação' ? 'bg-yellow-100 text-yellow-800' :
          'bg-red-100 text-red-800'
        }`}>{musician.status || 'Não informado'}</span>
      </div>

      {musician.bands && musician.bands.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold text-gray-500 uppercase mb-2">Bandas</h3>
          <div className="flex flex-wrap gap-2">
            {musician.bands.map((band, i) => (
              <span key={i} className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm font-medium">{band}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
