import React, { useState } from 'react';
import { BookOpenIcon, MagnifyingGlassIcon, GlobeAltIcon } from '@heroicons/react/24/outline';

export function BibleReader() {
  const [selectedBook, setSelectedBook] = useState('');
  const [selectedChapter, setSelectedChapter] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSite, setSelectedSite] = useState('biblia');

  const bibleSites = [
    { id: 'biblia', name: 'Bíblia Online', url: 'https://www.bibliaonline.com.br' },
    { id: 'abiblia', name: 'A Bíblia Digital', url: 'https://www.abibliadigital.com.br' },
    { id: 'youversion', name: 'YouVersion', url: 'https://www.bible.com/pt' },
    { id: 'bibliagateway', name: 'Bible Gateway', url: 'https://www.biblegateway.com/passage/?version=ARC' }
  ];

  const bibleBooks = [
    { name: 'Gênesis', chapters: 50, testament: 'Antigo', abbr: 'gn', apiAbbr: 'gn' },
    { name: 'Êxodo', chapters: 40, testament: 'Antigo', abbr: 'ex', apiAbbr: 'ex' },
    { name: 'Salmos', chapters: 150, testament: 'Antigo', abbr: 'sl', apiAbbr: 'sl' },
    { name: 'Provérbios', chapters: 31, testament: 'Antigo', abbr: 'pv', apiAbbr: 'pv' },
    { name: 'Isaías', chapters: 66, testament: 'Antigo', abbr: 'is', apiAbbr: 'is' },
    { name: 'Mateus', chapters: 28, testament: 'Novo', abbr: 'mt', apiAbbr: 'mt' },
    { name: 'Marcos', chapters: 16, testament: 'Novo', abbr: 'mc', apiAbbr: 'mc' },
    { name: 'Lucas', chapters: 24, testament: 'Novo', abbr: 'lc', apiAbbr: 'lc' },
    { name: 'João', chapters: 21, testament: 'Novo', abbr: 'jo', apiAbbr: 'jo' },
    { name: 'Atos', chapters: 28, testament: 'Novo', abbr: 'at', apiAbbr: 'at' },
    { name: 'Romanos', chapters: 16, testament: 'Novo', abbr: 'rm', apiAbbr: 'rm' },
    { name: 'Efésios', chapters: 6, testament: 'Novo', abbr: 'ef', apiAbbr: 'ef' },
    { name: 'Filipenses', chapters: 4, testament: 'Novo', abbr: 'fp', apiAbbr: 'fp' },
    { name: 'Colossenses', chapters: 4, testament: 'Novo', abbr: 'cl', apiAbbr: 'cl' },
    { name: 'Apocalipse', chapters: 22, testament: 'Novo', abbr: 'ap', apiAbbr: 'ap' }
  ];

  const filteredBooks = bibleBooks.filter(book => 
    book.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const selectedBookData = bibleBooks.find(b => b.name === selectedBook);

  const openBibleSite = () => {
    const site = bibleSites.find(s => s.id === selectedSite);
    if (site) {
      window.open(site.url, '_blank');
    }
  };

  const openVerse = () => {
    if (!selectedBook || !selectedBookData) return;
    
    let url = '';
    const book = selectedBookData.abbr;
    const chapter = selectedChapter;
    
    switch (selectedSite) {
      case 'biblia':
        url = `https://www.bibliaonline.com.br/acf/${book}/${chapter}`;
        break;
      case 'abiblia':
        url = `https://www.abibliadigital.com.br/pt/biblia/nvi/${book}/${chapter}`;
        break;
      case 'youversion':
        url = `https://www.bible.com/pt/bible/211/${book}.${chapter}`;
        break;
      case 'bibliagateway':
        url = `https://www.biblegateway.com/passage/?search=${selectedBook}+${chapter}&version=ARC`;
        break;
    }
    
    if (url) {
      window.open(url, '_blank');
    }
  };

  return (
    <div className="flex flex-col h-full bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="p-4 md:p-6 bg-white border-b">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <BookOpenIcon className="w-8 h-8 text-teal-600" />
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-gray-900">Bíblia Sagrada</h2>
              <p className="text-sm text-gray-600">Leia e medite na Palavra de Deus</p>
            </div>
            <button onClick={openBibleSite} className="flex items-center gap-2 px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors">
              <GlobeAltIcon className="w-5 h-5" />
              <span className="hidden sm:inline">Abrir Site</span>
            </button>
          </div>
          
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">Escolha o site da Bíblia:</label>
            <select value={selectedSite} onChange={(e) => setSelectedSite(e.target.value)} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-teal-500">
              {bibleSites.map(site => (
                <option key={site.id} value={site.id}>{site.name}</option>
              ))}
            </select>
          </div>
          
          <div className="relative mb-4">
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar livro..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-teal-500"
            />
          </div>

          {selectedBook && (
            <div className="flex items-center gap-3">
              <select
                value={selectedBook}
                onChange={(e) => { setSelectedBook(e.target.value); setSelectedChapter(1); }}
                className="flex-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-teal-500"
              >
                <option value="">Selecione um livro</option>
                {bibleBooks.map(book => (
                  <option key={book.name} value={book.name}>{book.name}</option>
                ))}
              </select>
              
              {selectedBookData && (
                <>
                  <select
                    value={selectedChapter}
                    onChange={(e) => setSelectedChapter(Number(e.target.value))}
                    className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-teal-500"
                  >
                    {Array.from({ length: selectedBookData.chapters }, (_, i) => i + 1).map(ch => (
                      <option key={ch} value={ch}>Cap. {ch}</option>
                    ))}
                  </select>
                  <button onClick={openVerse} className="px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors whitespace-nowrap">
                    Abrir
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      </div>
      
      <div className="flex-1 overflow-auto p-4 md:p-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-teal-50 border-l-4 border-teal-500 p-4 mb-6">
            <p className="text-sm text-teal-800">
              <strong>Como usar:</strong> Selecione um livro e capítulo, depois clique em "Abrir" para ler no site escolhido.
            </p>
          </div>
          
          {!selectedBook ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {filteredBooks.map(book => (
                <button
                  key={book.name}
                  onClick={() => setSelectedBook(book.name)}
                  className="p-4 bg-white rounded-lg border hover:border-teal-500 hover:shadow-md transition-all text-left"
                >
                  <h3 className="font-semibold text-gray-900">{book.name}</h3>
                  <p className="text-sm text-gray-500">{book.chapters} capítulos</p>
                  <span className={`inline-block mt-2 px-2 py-0.5 rounded text-xs font-medium ${book.testament === 'Antigo' ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800'}`}>
                    {book.testament} Testamento
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
              <div className="mb-6 pb-4 border-b flex items-center justify-between">
                <h3 className="text-2xl font-bold text-gray-900">{selectedBook} {selectedChapter}</h3>
                <button onClick={openVerse} className="flex items-center gap-2 px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors">
                  <GlobeAltIcon className="w-5 h-5" />
                  Ler Online
                </button>
              </div>
              
              <div className="prose prose-lg max-w-none">
                <div className="text-center py-8">
                  <BookOpenIcon className="w-20 h-20 text-teal-300 mx-auto mb-4" />
                  <p className="text-gray-600 mb-4">Pronto para ler {selectedBook} {selectedChapter}?</p>
                  <button onClick={openVerse} className="inline-flex items-center gap-2 px-6 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors text-lg font-medium">
                    <GlobeAltIcon className="w-6 h-6" />
                    Abrir no {bibleSites.find(s => s.id === selectedSite)?.name}
                  </button>
                </div>
              </div>
              
              <div className="mt-6 flex gap-3">
                <button
                  onClick={() => setSelectedChapter(Math.max(1, selectedChapter - 1))}
                  disabled={selectedChapter === 1}
                  className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  ← Anterior
                </button>
                <button
                  onClick={() => setSelectedChapter(Math.min(selectedBookData?.chapters || 1, selectedChapter + 1))}
                  disabled={selectedChapter === selectedBookData?.chapters}
                  className="px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Próximo →
                </button>
                <button
                  onClick={() => setSelectedBook('')}
                  className="ml-auto px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
                >
                  Voltar aos Livros
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
