import { BandViewer } from './BandViewer';

interface Band {
  id: string;
  name: string;
  musicianIds: string[];
  leader: string;
  cultos: string[];
  createdAt: number;
}

interface ScaleViewerProps {
  scale: any;
  band: Band;
}

export function ScaleViewer({ scale, band }: ScaleViewerProps) {
  return (
    <div className="h-full flex flex-col">
      <div className="p-4 bg-purple-50 border-b">
        <div className="text-sm text-gray-600">
          {new Date(scale.date).toLocaleDateString('pt-BR', { 
            weekday: 'long', 
            day: '2-digit', 
            month: 'long',
            year: 'numeric'
          })}
        </div>
        {scale.week && (
          <div className="text-xs text-gray-500 mt-1">{scale.week}</div>
        )}
      </div>
      <div className="flex-1 overflow-y-auto">
        <BandViewer band={band} repertoire={scale.repertoire || []} />
      </div>
    </div>
  );
}
