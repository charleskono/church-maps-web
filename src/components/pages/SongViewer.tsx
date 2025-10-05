import React, { useState, useEffect, useRef } from 'react';
import { PlayIcon, PauseIcon, Cog6ToothIcon, MusicalNoteIcon, MicrophoneIcon, MapIcon, PencilIcon } from '@heroicons/react/24/outline';
import { transposeLyrics } from '../../utils/transposeChords';

interface SongViewerProps {
  song: any;
  onUpdate?: (song: any) => void;
}

export function SongViewer({ song, onUpdate }: SongViewerProps) {
  const [activeTab, setActiveTab] = useState<'cifra' | 'mapa'>('cifra');
  const [isEditingMap, setIsEditingMap] = useState(false);
  const [mapContent, setMapContent] = useState(song.map || '');
  const [currentKey, setCurrentKey] = useState(song.key);
  const [transposedLyrics, setTransposedLyrics] = useState(song.lyrics || '');
  const [transposedMap, setTransposedMap] = useState(song.map || '');
  const [isAutoScroll, setIsAutoScroll] = useState(false);
  const [scrollSpeed, setScrollSpeed] = useState(1);
  const [bpm, setBpm] = useState(song.bpm);
  const [isMetronome, setIsMetronome] = useState(false);
  const [metronomeSound, setMetronomeSound] = useState(true);
  const [timeSignature, setTimeSignature] = useState(song.timeSignature);
  const [currentBeat, setCurrentBeat] = useState(0);
  const [accentBeats, setAccentBeats] = useState<number[]>([0]);
  const [soundPreset, setSoundPreset] = useState('classico');
  const [showSoundSettings, setShowSoundSettings] = useState(false);
  const [showSpeedControl, setShowSpeedControl] = useState(false);
  const [showBeatConfig, setShowBeatConfig] = useState(false);
  const [beatFlash, setBeatFlash] = useState(false);
  const [fontSize, setFontSize] = useState(1);
  const [tapTimes, setTapTimes] = useState<number[]>([]);
  const [countdown, setCountdown] = useState(0);
  const [tapFlash, setTapFlash] = useState(false);
  const [showFontControl, setShowFontControl] = useState(false);
  const [vocalMode, setVocalMode] = useState(false);
  
  const soundPresets: Record<string, { accent: number; normal: number }> = {
    classico: { accent: 1000, normal: 800 },
    madeira: { accent: 600, normal: 500 },
    digital: { accent: 1500, normal: 1200 },
    grave: { accent: 400, normal: 350 },
    agudo: { accent: 2000, normal: 1800 }
  };
  
  const scrollRef = useRef<HTMLDivElement>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const speedControlRef = useRef<HTMLDivElement>(null);
  const beatConfigRef = useRef<HTMLDivElement>(null);
  const fontControlRef = useRef<HTMLDivElement>(null);

  const playPitchWhistle = () => {
    if (!audioContextRef.current) {
      audioContextRef.current = new AudioContext();
    }
    
    const ctx = audioContextRef.current;
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    const noteFrequencies: Record<string, number> = {
      'C': 261.63, 'C#': 277.18, 'D': 293.66, 'D#': 311.13,
      'E': 329.63, 'F': 349.23, 'F#': 369.99, 'G': 392.00,
      'G#': 415.30, 'A': 440.00, 'A#': 466.16, 'B': 493.88
    };
    
    oscillator.frequency.value = noteFrequencies[currentKey] || 440;
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0, ctx.currentTime);
    gainNode.gain.linearRampToValueAtTime(0.3, ctx.currentTime + 0.1);
    gainNode.gain.linearRampToValueAtTime(0.3, ctx.currentTime + 0.8);
    gainNode.gain.linearRampToValueAtTime(0, ctx.currentTime + 1);
    
    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + 1);
  };

  useEffect(() => {
    if (song.lyrics) {
      const transposed = transposeLyrics(song.lyrics, song.key, currentKey);
      setTransposedLyrics(transposed);
    }
    if (song.map) {
      const transposed = transposeLyrics(song.map, song.key, currentKey);
      setTransposedMap(transposed);
    }
  }, [currentKey, song.key, song.lyrics, song.map]);

  const handleSaveMap = () => {
    if (onUpdate) {
      onUpdate({ ...song, map: mapContent });
    }
    setIsEditingMap(false);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (speedControlRef.current && !speedControlRef.current.contains(event.target as Node)) {
        setShowSpeedControl(false);
      }
      if (beatConfigRef.current && !beatConfigRef.current.contains(event.target as Node)) {
        setShowBeatConfig(false);
      }
      if (fontControlRef.current && !fontControlRef.current.contains(event.target as Node)) {
        setShowFontControl(false);
      }
    };

    if (showSpeedControl || showBeatConfig || showFontControl) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showSpeedControl, showBeatConfig, showFontControl]);

  useEffect(() => {
    if (!isAutoScroll || !scrollRef.current) return;
    
    const interval = setInterval(() => {
      if (scrollRef.current) {
        scrollRef.current.scrollTop += scrollSpeed;
      }
    }, 50);
    
    return () => clearInterval(interval);
  }, [isAutoScroll, scrollSpeed]);

  useEffect(() => {
    if (!isMetronome) {
      setCurrentBeat(0);
      return;
    }
    
    if (!audioContextRef.current && metronomeSound) {
      audioContextRef.current = new AudioContext();
    }
    
    const beatsPerMeasure = parseInt(timeSignature.split('/')[0]);
    let beat = 0;
    
    const interval = 60000 / bpm;
    const metronomeInterval = setInterval(() => {
      setCurrentBeat(beat % beatsPerMeasure);
      setBeatFlash(true);
      setTimeout(() => setBeatFlash(false), 100);
      
      if (navigator.vibrate) {
        navigator.vibrate(accentBeats.includes(beat % beatsPerMeasure) ? 50 : 30);
      }
      
      if (metronomeSound && audioContextRef.current) {
        const ctx = audioContextRef.current;
        const oscillator = ctx.createOscillator();
        const gainNode = ctx.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(ctx.destination);
        
        const preset = soundPresets[soundPreset];
        oscillator.frequency.value = accentBeats.includes(beat % beatsPerMeasure) ? preset.accent : preset.normal;
        gainNode.gain.value = 0.3;
        
        oscillator.start(ctx.currentTime);
        oscillator.stop(ctx.currentTime + 0.05);
      }
      
      beat++;
    }, interval);
    
    return () => clearInterval(metronomeInterval);
  }, [isMetronome, bpm, metronomeSound, timeSignature]);

  const handleTapTempo = () => {
    const now = Date.now();
    const newTapTimes = [...tapTimes, now].slice(-4);
    setTapTimes(newTapTimes);
    
    setTapFlash(true);
    setTimeout(() => setTapFlash(false), 100);
    
    if (newTapTimes.length >= 2) {
      const intervals = [];
      for (let i = 1; i < newTapTimes.length; i++) {
        intervals.push(newTapTimes[i] - newTapTimes[i - 1]);
      }
      const avgInterval = intervals.reduce((a, b) => a + b, 0) / intervals.length;
      const calculatedBpm = Math.round(60000 / avgInterval);
      if (calculatedBpm >= 40 && calculatedBpm <= 200) {
        setBpm(calculatedBpm);
      }
    }
  };

  const startMetronomeWithCountdown = () => {
    setCountdown(3);
    let count = 3;
    const countdownInterval = setInterval(() => {
      count--;
      setCountdown(count);
      if (count === 0) {
        clearInterval(countdownInterval);
        setIsMetronome(true);
        setTimeout(() => setCountdown(0), 500);
      }
    }, 60000 / bpm);
  };

  return (
    <div className="flex flex-col h-full bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="hidden md:block p-6 border-b bg-gradient-to-r from-blue-600 to-indigo-600 shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-white">{song.title}</h2>
            <p className="text-blue-100 text-lg">{song.artist}</p>
          </div>
          {song.link && (
            <a href={song.link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 text-white rounded-lg transition-colors">
              <MusicalNoteIcon className="w-5 h-5" />
              <span>Ouvir Música</span>
            </a>
          )}
        </div>
      </div>
      
      <div className="flex items-center gap-2 p-2 md:p-3 border-b bg-white">
        <button onClick={() => setActiveTab('cifra')} className={`px-4 py-2 rounded-lg font-medium transition-colors ${activeTab === 'cifra' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
          Cifra
        </button>
        <button onClick={() => setActiveTab('mapa')} className={`px-4 py-2 rounded-lg font-medium transition-colors ${activeTab === 'mapa' ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
          <MapIcon className="w-4 h-4 inline mr-1" />
          Mapa
        </button>
      </div>
      
      {activeTab === 'cifra' && (
      <div className={`flex items-center justify-between p-2 md:p-3 gap-1.5 md:gap-2 transition-all duration-100 shadow-md ${
        isMetronome && beatFlash
          ? accentBeats.includes(currentBeat) ? 'bg-gradient-to-r from-red-400 to-red-500' : 'bg-gradient-to-r from-green-400 to-green-500'
          : 'bg-white'
      }`}>
        <div className="flex items-center gap-1.5 md:gap-2 text-xs">
          <div className="flex items-center gap-1 bg-white/80 backdrop-blur-sm px-1.5 py-1 rounded-lg shadow-sm">
            <label className="text-xs font-semibold text-gray-700">Tom:</label>
            <select value={currentKey} onChange={(e) => setCurrentKey(e.target.value)} className="px-1.5 py-0.5 border-0 rounded-md bg-gray-50 text-xs font-semibold text-blue-600 focus:ring-2 focus:ring-blue-500">
              {['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'].map(key => (
                <option key={key} value={key}>{key}</option>
              ))}
            </select>
          </div>
          
          <div className="flex items-center gap-1 bg-white/80 backdrop-blur-sm px-1.5 py-1 rounded-lg shadow-sm">
            <span className="px-1.5 py-0.5 bg-gray-50 rounded-md font-bold text-xs text-gray-700">{timeSignature}</span>
          </div>
          
          <div className="flex items-center gap-1 bg-white/80 backdrop-blur-sm px-1.5 py-1 rounded-lg shadow-sm">
            <label className="text-xs font-semibold text-gray-700">BPM:</label>
            <input type="number" min="40" max="200" value={bpm} onChange={(e) => setBpm(Number(e.target.value))} className="w-12 px-1.5 py-0.5 border-0 rounded-md bg-gray-50 text-xs font-semibold text-blue-600 focus:ring-2 focus:ring-blue-500" />
          </div>
          
          <button onClick={() => isMetronome ? setIsMetronome(false) : startMetronomeWithCountdown()} className={`w-8 h-8 flex items-center justify-center rounded-lg transition-all shadow-sm relative ${isMetronome ? 'bg-green-600 text-white shadow-lg scale-105' : 'bg-white border hover:bg-gray-50'}`} title={isMetronome ? 'Metrônomo ON' : 'Metrônomo OFF'}>
            {countdown > 0 && <span className="absolute inset-0 flex items-center justify-center text-sm font-bold">{countdown}</span>}
            {countdown === 0 && (
            <svg className="w-4 h-4" viewBox="0 0 512 512" fill="currentColor">
              <path d="M256 32L96 480h320L256 32zm0 64l128 352H128L256 96z"/>
              <path d="M256 128l-16 224h32l-16-224z" opacity="0.6"/>
              <circle cx="256" cy="352" r="16"/>
            </svg>
            )}
          </button>
          
          <button onClick={handleTapTempo} className={`w-8 h-8 flex items-center justify-center rounded-lg transition-all shadow-sm ${tapFlash ? 'bg-blue-500 text-white scale-110' : 'bg-white border hover:bg-gray-50'}`} title="Tap Tempo">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 11.5V14m0-2.5v-6a1.5 1.5 0 113 0m-3 6a1.5 1.5 0 00-3 0v2a7.5 7.5 0 0015 0v-5a1.5 1.5 0 00-3 0m-6-3V11m0-5.5v-1a1.5 1.5 0 013 0v1m0 0V11m0-5.5a1.5 1.5 0 013 0v3m0 0V11" />
            </svg>
          </button>
          
          <div className="relative" ref={beatConfigRef}>
            <button onClick={() => setShowBeatConfig(!showBeatConfig)} className="w-8 h-8 flex items-center justify-center bg-white hover:bg-gray-50 rounded-lg transition shadow-sm border" title="Configurar metrônomo">
              <Cog6ToothIcon className="w-4 h-4" />
            </button>
            
            {showBeatConfig && (
              <div className="absolute right-0 md:left-0 top-full mt-2 bg-white border rounded-xl shadow-2xl p-4 z-10 w-64">
                <h3 className="text-sm font-semibold text-gray-900 mb-3">Configurações</h3>
                
                <label className="flex items-center gap-2 mb-3 cursor-pointer">
                  <input type="checkbox" checked={metronomeSound} onChange={(e) => setMetronomeSound(e.target.checked)} className="w-4 h-4" />
                  <span className="text-sm text-gray-700">Som</span>
                </label>
                
                <div className="mb-3">
                  <label className="text-xs font-medium text-gray-700 block mb-2">Predefinição de Som</label>
                  <select value={soundPreset} onChange={(e) => setSoundPreset(e.target.value)} className="w-full px-3 py-2 border rounded-lg bg-white text-sm">
                    {Object.keys(soundPresets).map((preset) => (
                      <option key={preset} value={preset} className="capitalize">{preset}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="text-xs font-medium text-gray-700 block mb-2">Tempos Acentuados</label>
                  <div className="flex gap-2">
                    {Array.from({ length: parseInt(timeSignature.split('/')[0]) }).map((_, i) => (
                      <button key={i} onClick={() => {
                          if (accentBeats.includes(i)) {
                            setAccentBeats(accentBeats.filter(b => b !== i));
                          } else {
                            setAccentBeats([...accentBeats, i]);
                          }
                        }} className={`w-8 h-8 rounded-full transition-all ${accentBeats.includes(i) ? 'bg-red-500 text-white' : 'bg-gray-300 hover:bg-gray-400'}`} title={`Tempo ${i + 1}`}>
                        {i + 1}
                      </button>
                    ))}
                  </div>
                  <p className="text-xs text-gray-500 mt-2">Clique para acentuar/desacentuar</p>
                </div>
              </div>
            )}
          </div>
          
          <button onClick={() => setIsAutoScroll(!isAutoScroll)} className={`w-8 h-8 flex items-center justify-center rounded-lg transition-all shadow-sm ${isAutoScroll ? 'bg-blue-600 text-white shadow-lg' : 'bg-white border hover:bg-gray-50'}`} title={isAutoScroll ? 'Pausar' : 'Auto-Scroll'}>
            {isAutoScroll ? <PauseIcon className="w-4 h-4" /> : <PlayIcon className="w-4 h-4" />}
          </button>
          
          <div className="relative" ref={speedControlRef}>
          <button onClick={() => setShowSpeedControl(!showSpeedControl)} className="w-8 h-8 flex items-center justify-center bg-white hover:bg-gray-50 rounded-lg transition shadow-sm border" title="Velocidade">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </button>
          
          {showSpeedControl && (
            <div className="absolute right-0 top-full mt-2 bg-white border rounded-xl shadow-2xl p-3 z-10 w-48">
              <label className="text-xs font-medium text-gray-700 block mb-2">Velocidade</label>
              <input type="range" min="0.5" max="3" step="0.5" value={scrollSpeed} onChange={(e) => setScrollSpeed(Number(e.target.value))} className="w-full" />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>0.5x</span>
                <span>3x</span>
              </div>
            </div>
          )}
          </div>
          
          <div className="relative" ref={fontControlRef}>
            <button onClick={() => setShowFontControl(!showFontControl)} className="w-8 h-8 flex items-center justify-center bg-white hover:bg-gray-50 rounded-lg transition shadow-sm border" title="Tamanho da fonte">
              <span className="text-sm font-bold">A</span>
            </button>
            
            {showFontControl && (
              <div className="absolute right-0 top-full mt-2 bg-white border rounded-xl shadow-2xl p-3 z-10 w-48">
                <label className="text-xs font-medium text-gray-700 block mb-2">Tamanho da Fonte</label>
                <input type="range" min="0.7" max="1.5" step="0.1" value={fontSize} onChange={(e) => setFontSize(Number(e.target.value))} className="w-full" />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>Pequeno</span>
                  <span>Grande</span>
                </div>
              </div>
            )}
          </div>
          
          <button onClick={() => setVocalMode(!vocalMode)} className={`w-8 h-8 flex items-center justify-center rounded-lg transition-all shadow-sm ${vocalMode ? 'bg-pink-600 text-white shadow-lg' : 'bg-white border hover:bg-gray-50'}`} title={vocalMode ? 'Modo Vocal ATIVO' : 'Modo Vocal'}>
            <MicrophoneIcon className="w-4 h-4" />
          </button>
          
          {vocalMode && (
            <button onClick={playPitchWhistle} className="w-8 h-8 flex items-center justify-center bg-yellow-500 hover:bg-yellow-600 text-white rounded-lg transition-all shadow-sm" title="Apito no Tom">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"/>
              </svg>
            </button>
          )}
          
          {song.link && (
            <a href={song.link} target="_blank" rel="noopener noreferrer" className="w-8 h-8 flex items-center justify-center bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-all shadow-sm" title="Ouvir Música">
              <MusicalNoteIcon className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>
      )}
      
      {activeTab === 'mapa' && (
      <div className="flex items-center justify-between p-2 md:p-3 gap-1.5 md:gap-2 bg-white shadow-md">
        <div className="flex items-center gap-1.5 md:gap-2 text-xs">
          <div className="flex items-center gap-1 bg-white/80 backdrop-blur-sm px-1.5 py-1 rounded-lg shadow-sm">
            <label className="text-xs font-semibold text-gray-700">Tom:</label>
            <select value={currentKey} onChange={(e) => setCurrentKey(e.target.value)} className="px-1.5 py-0.5 border-0 rounded-md bg-gray-50 text-xs font-semibold text-blue-600 focus:ring-2 focus:ring-blue-500">
              {['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'].map(key => (
                <option key={key} value={key}>{key}</option>
              ))}
            </select>
          </div>
          
          <div className="relative" ref={fontControlRef}>
            <button onClick={() => setShowFontControl(!showFontControl)} className="w-8 h-8 flex items-center justify-center bg-white hover:bg-gray-50 rounded-lg transition shadow-sm border" title="Tamanho da fonte">
              <span className="text-sm font-bold">A</span>
            </button>
            
            {showFontControl && (
              <div className="absolute right-0 top-full mt-2 bg-white border rounded-xl shadow-2xl p-3 z-10 w-48">
                <label className="text-xs font-medium text-gray-700 block mb-2">Tamanho da Fonte</label>
                <input type="range" min="0.7" max="1.5" step="0.1" value={fontSize} onChange={(e) => setFontSize(Number(e.target.value))} className="w-full" />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>Pequeno</span>
                  <span>Grande</span>
                </div>
              </div>
            )}
          </div>
          
          {onUpdate && (
            <button onClick={() => setIsEditingMap(!isEditingMap)} className={`w-8 h-8 flex items-center justify-center rounded-lg transition-all shadow-sm ${isEditingMap ? 'bg-purple-600 text-white' : 'bg-white border hover:bg-gray-50'}`} title="Editar Mapa">
              <PencilIcon className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
      )}
      
      <div ref={scrollRef} className="flex-1 overflow-auto p-4 md:p-8">
        {activeTab === 'cifra' && (
        <div className="whitespace-pre-wrap font-mono leading-relaxed max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-6 md:p-8" style={{ fontSize: `${fontSize}rem` }}>
          <div className="mb-6 pb-4 border-b border-gray-200">
            <div className="flex items-center gap-4 text-sm text-gray-600">
              <span className="px-3 py-1 bg-blue-50 rounded-full font-semibold text-blue-700">Tom: {currentKey}</span>
              <span className="px-3 py-1 bg-purple-50 rounded-full font-semibold text-purple-700">BPM: {song.tempo}</span>
            </div>
          </div>
          {transposedLyrics ? (
            <div>
              {transposedLyrics.split('\n').map((line, index) => {
                const trimmed = line.trim();
                const isChordLine = trimmed && /^[A-G][#b]?[m]?[0-9]*(\s+[A-G][#b]?[m]?[0-9]*)*\s*$/.test(trimmed);
                
                if (vocalMode && isChordLine) {
                  return null;
                }
                
                return (
                  <div key={index} style={isChordLine ? { color: '#2563eb', fontWeight: 600 } : {}}>
                    {line || '\u00A0'}
                  </div>
                );
              })}
            </div>
          ) : (() => {
              const exampleLyrics = `Intro: C G Am F

C        G
Amazing grace, how sweet the sound
Am           F
That saved a wretch like me
C        G
I once was lost, but now I'm found
Am      F      C
Was blind, but now I see

C        G
'Twas grace that taught my heart to fear
Am           F
And grace my fears relieved
C        G
How precious did that grace appear
Am      F      C
The hour I first believed`;
              
              const transposed = transposeLyrics(exampleLyrics, 'C', currentKey);
              
              return (
                <div>
                  {transposed.split('\n').map((line, index) => {
                    const trimmed = line.trim();
                    const isChordLine = trimmed && /^[A-G][#b]?[m]?[0-9]*(\s+[A-G][#b]?[m]?[0-9]*)*\s*$/.test(trimmed);
                    
                    if (vocalMode && isChordLine) {
                      return null;
                    }
                    
                    return (
                      <div key={index} style={isChordLine ? { color: '#2563eb', fontWeight: 600 } : {}}>
                        {line || '\u00A0'}
                      </div>
                    );
                  })}
                </div>
              );
            })()}
        </div>
        )}
        
        {activeTab === 'mapa' && (
        <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-6 md:p-8">
          {isEditingMap ? (
            <div className="space-y-4">
              <textarea
                value={mapContent}
                onChange={(e) => setMapContent(e.target.value)}
                className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-purple-500 font-mono text-sm"
                rows={20}
                placeholder="Estrutura da música, progressões de acordes, observações...&#10;&#10;Exemplo:&#10;Intro: C G Am F&#10;&#10;Verso: C G Am F (2x)&#10;Refrão: F G C Am (2x)&#10;Ponte: Dm G C&#10;&#10;Observações:&#10;- Fazer pausa antes do refrão&#10;- Repetir refrão 2x no final"
              />
              <div className="flex gap-3">
                <button onClick={handleSaveMap} className="flex-1 bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors font-medium">
                  Salvar Mapa
                </button>
                <button onClick={() => { setIsEditingMap(false); setMapContent(song.map || ''); }} className="flex-1 bg-gray-200 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-300 transition-colors font-medium">
                  Cancelar
                </button>
              </div>
            </div>
          ) : (
            <div className="whitespace-pre-wrap font-mono leading-relaxed" style={{ fontSize: `${fontSize}rem` }}>
              {transposedMap || (
                <div className="text-gray-400 text-center py-12">
                  <MapIcon className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <p className="text-lg">Nenhum mapa cadastrado</p>
                  {onUpdate && (
                    <button onClick={() => setIsEditingMap(true)} className="mt-4 px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors">
                      Criar Mapa
                    </button>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
        )}
      </div>
    </div>
  );
}
