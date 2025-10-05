import React from 'react';
import { SongCard } from '../cards/SongCard';
import type { Song } from '../../data/mocks';

interface HotListSectionProps {
  title: string;
  subtitle: string;
  songs: Song[];
  icon: React.ComponentType<any>;
}

export function HotListSection({ title, subtitle, songs, icon: Icon }: HotListSectionProps) {
  return (
    <div className="mb-8">
      <div className="flex items-center space-x-2 mb-4">
        <Icon className="h-6 w-6 text-green-600" />
        <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
      </div>
      <p className="text-gray-600 mb-6">{subtitle}</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {songs.map((song) => (
          <SongCard key={song.id} song={song} />
        ))}
      </div>
      
      {songs.length === 0 && (
        <div className="text-center py-8 bg-gray-50 rounded-xl">
          <p className="text-gray-500">Nenhuma música disponível</p>
        </div>
      )}
    </div>
  );
}
