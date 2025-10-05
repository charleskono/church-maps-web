// src/features/home/SongList.tsx
import { Card } from '../../components/ui/Card'; // Nosso componente base
import type { Song } from '../../data/mocks';   // O formato da nossa música

type SongListProps = {
  songs: Song[]; // O componente espera receber uma lista de músicas
};

// Componente para exibir um único card de música
function SongCard({ song }: { song: Song }) {
  return (
    <Card className="flex flex-col">
      <h3 className="font-bold text-lg text-green-800">{song.title}</h3>
      <p className="text-sm text-gray-500">{song.artist}</p>
      <div className="mt-4">
        <span className="bg-green-100 text-green-800 text-xs font-semibold px-2.5 py-0.5 rounded-full">
          Tom: {song.key}
        </span>
      </div>
    </Card>
  );
}

// Componente principal que renderiza a lista
export function SongList({ songs }: SongListProps) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-700 mb-4">Músicas Recentes</h2>
      {/* Usamos grid para criar um layout responsivo para os cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Usamos .map() para transformar cada item do array de músicas em um componente SongCard */}
        {songs.map((song) => (
          <SongCard key={song.id} song={song} />
        ))}
      </div>
    </div>
  );
}