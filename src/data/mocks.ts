// src/data/mocks.ts

// Definimos o "formato" de um objeto de Música.
// Usar TypeScript aqui nos ajuda a evitar erros no futuro.
export type Song = {
    id: string;
    title: string;
    artist: string;
    key: string; // Tom da música
  };
  
  // Criamos uma lista de músicas de exemplo
  export const mockSongs: Song[] = [
    { id: '1', title: 'Grande é o Senhor', artist: 'Adhemar de Campos', key: 'G' },
    { id: '2', title: 'Deus de Promessas', artist: 'Davi Sacer', key: 'A' },
    { id: '3', title: 'Quão Grande é o Meu Deus', artist: 'Soraya Moraes', key: 'C' },
    { id: '4', title: 'Te Agradeço', artist: 'Diante do Trono', key: 'D' },
    { id: '5', title: 'Me Leva Pra Casa', artist: 'Israel Subirá', key: 'E' },
    { id: '6', title: 'A Bênção', artist: 'Gabriel Guedes', key: 'B' },
  ];