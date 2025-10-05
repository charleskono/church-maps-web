import React from 'react';
import { MusicalNoteIcon } from '@heroicons/react/24/outline';
import type { Song } from '../../data/mocks';

interface SongCardProps {
  song: Song;
  showActions?: boolean;
}

export function SongCard({ song, showActions = true }: SongCardProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md hover:border-gray-300 transition-all duration-150 group">
      <div className="flex items-start space-x-3">
        <div className="flex-shrink-0">
          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
            <MusicalNoteIcon className="h-5 w-5 text-blue-600" />
          </div>
        </div>
        
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-900 truncate group-hover:text-blue-600 transition-colors">
            {song.title}
          </h3>
          <p className="text-sm text-gray-500 truncate">{song.artist}</p>
          
          <div className="mt-2">
            <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-gray-100 text-gray-700">
              Tom: {song.key}
            </span>
          </div>
        </div>
      </div>
      
      {showActions && (
        <div className="mt-4 flex justify-end space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button className="text-sm text-gray-500 hover:text-blue-600 transition-colors">
            Editar
          </button>
          <button className="text-sm text-gray-500 hover:text-red-600 transition-colors">
            Excluir
          </button>
        </div>
      )}
    </div>
  );
}
