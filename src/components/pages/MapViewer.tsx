import React, { useState, useEffect } from 'react';
import { CalendarIcon, ClockIcon, MusicalNoteIcon } from '@heroicons/react/24/outline';
import { transposeLyrics } from '../../utils/transposeChords';

interface MapViewerProps {
  map: any;
}

export function MapViewer({ map }: MapViewerProps) {
  const [fontSize, setFontSize] = useState(1);
  const [currentKey, setCurrentKey] = useState(map.key);
  const [transposedContent, setTransposedContent] = useState(map.content || '');

  useEffect(() => {
    if (map.content) {
      setTransposedContent(transposeLyrics(map.content, map.key, currentKey));
    }
  }, [currentKey, map.key, map.content]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Ativo': return 'bg-green-100 text-green-800';
      case 'Planejado': return 'bg-blue-100 text-blue-800';
      case 'Concluído': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="flex flex-col h-full bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header - Oculto no mobile */}
      <div className="hidden md:block p-6 border-b bg-gradient-to-r from-green-600 to-emerald-600 shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-white">{map.title}</h2>
            {map.artist && <p className="text-green-100 text-lg">{map.artist}</p>}
          </div>
        </div>
      </div>
      
      {/* Controles */}
      <div className="flex items-center justify-between p-2 md:p-3 gap-1.5 md:gap-2 bg-white shadow-md">
        <div className="flex items-center gap-1.5 md:gap-2 text-xs">
          <div className="flex items-center gap-1 bg-white/80 backdrop-blur-sm px-1.5 py-1 rounded-lg shadow-sm">
            <label className="text-xs font-semibold text-gray-700">Tom:</label>
            <select
              value={currentKey}
              onChange={(e) => setCurrentKey(e.target.value)}
              className="px-1.5 py-0.5 border-0 rounded-md bg-gray-50 text-xs font-semibold text-blue-600 focus:ring-2 focus:ring-blue-500"
            >
              {['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B', 'Db', 'Eb', 'Gb', 'Ab', 'Bb'].map(key => (
                <option key={key} value={key}>{key}</option>
              ))}
            </select>
          </div>
          
          {map.date && (
            <div className="flex items-center gap-1 bg-white/80 backdrop-blur-sm px-1.5 py-1 rounded-lg shadow-sm">
              <CalendarIcon className="w-4 h-4 text-gray-600" />
              <span className="text-xs text-gray-700">{new Date(map.date).toLocaleDateString('pt-BR')}</span>
            </div>
          )}
          
          {map.time && (
            <div className="flex items-center gap-1 bg-white/80 backdrop-blur-sm px-1.5 py-1 rounded-lg shadow-sm">
              <ClockIcon className="w-4 h-4 text-gray-600" />
              <span className="text-xs text-gray-700">{map.time}</span>
            </div>
          )}
          
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(map.status)}`}>
            {map.status}
          </span>
        </div>
        
        <div className="flex items-center gap-1 bg-white/80 backdrop-blur-sm px-1.5 py-1 rounded-lg shadow-sm">
          <button
            onClick={() => setFontSize(Math.max(0.7, fontSize - 0.1))}
            className="w-6 h-6 flex items-center justify-center hover:bg-gray-200 rounded"
            title="Diminuir fonte"
          >
            <span className="text-lg font-bold">-</span>
          </button>
          <span className="text-xs font-medium px-2">A</span>
          <button
            onClick={() => setFontSize(Math.min(1.5, fontSize + 0.1))}
            className="w-6 h-6 flex items-center justify-center hover:bg-gray-200 rounded"
            title="Aumentar fonte"
          >
            <span className="text-lg font-bold">+</span>
          </button>
        </div>
      </div>
      
      {/* Conteúdo */}
      <div className="flex-1 overflow-auto p-4 md:p-8">
        <div 
          className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-6 md:p-8"
          style={{ fontSize: `${fontSize}rem` }}
        >
          <div className="mb-6 pb-4 border-b border-gray-200">
            <h1 className="text-2xl font-bold text-gray-900 mb-2 flex items-center gap-2">
              <MusicalNoteIcon className="w-6 h-6 text-green-600" />
              {map.title}
            </h1>
            {map.artist && (
              <p className="text-gray-600 text-lg">{map.artist}</p>
            )}
            <div className="flex items-center gap-3 mt-3">
              <span className="px-3 py-1 bg-blue-50 rounded-full font-semibold text-blue-700 text-sm">
                Tom: {currentKey}
              </span>
            </div>
          </div>

          {/* Ordem Resumida */}
          {map.structure && (
            <div className="mb-6 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-100">
              <h3 className="text-sm font-bold text-gray-900 mb-2">📌 Ordem Resumida</h3>
              <p className="text-gray-700 font-medium">{map.structure}</p>
            </div>
          )}

          {/* Conteúdo do Mapa */}
          <div className="whitespace-pre-wrap font-mono text-sm leading-relaxed text-gray-900">
            {transposedContent}
          </div>

          {!transposedContent && (
            <div className="text-center py-8 text-gray-500">
              <p>Nenhum conteúdo adicionado ainda.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
