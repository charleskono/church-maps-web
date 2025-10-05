import React from 'react';
import { BookOpenIcon } from '@heroicons/react/24/outline';

interface DevotionalViewerProps {
  devotional: any;
}

export function DevotionalViewer({ devotional }: DevotionalViewerProps) {
  return (
    <div className="flex flex-col h-full bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="hidden md:block p-6 border-b bg-gradient-to-r from-teal-600 to-emerald-600 shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-white">{devotional.title}</h2>
            <p className="text-teal-100 text-lg">{devotional.verse}</p>
          </div>
        </div>
      </div>
      
      <div className="flex-1 overflow-auto p-4 md:p-8">
        <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-6 md:p-8">
          <div className="mb-6 pb-4 border-b border-gray-200">
            <div className="flex items-center gap-4 text-sm text-gray-600">
              <span className="px-3 py-1 bg-teal-50 rounded-full font-semibold text-teal-700">
                <BookOpenIcon className="w-4 h-4 inline mr-1" />
                {devotional.verse}
              </span>
              <span className="px-3 py-1 bg-amber-50 rounded-full font-semibold text-amber-700">
                {new Date(devotional.date).toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })}
              </span>
            </div>
          </div>
          
          <div className="prose prose-lg max-w-none">
            <div className="whitespace-pre-wrap text-gray-700 leading-relaxed">
              {devotional.content}
            </div>
          </div>
          
          {devotional.tags && devotional.tags.length > 0 && (
            <div className="mt-8 pt-6 border-t border-gray-200">
              <div className="flex flex-wrap gap-2">
                {devotional.tags.map((tag: string, index: number) => (
                  <span key={index} className="px-3 py-1 bg-teal-100 text-teal-800 rounded-full text-sm font-medium">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
