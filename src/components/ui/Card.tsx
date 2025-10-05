// src/components/ui/Card.tsx
import React from 'react';

// Definimos as props que nosso Card pode receber
type CardProps = {
  children: React.ReactNode; // O conteúdo que virá dentro do card
  className?: string;        // Uma classe CSS opcional para customização
};

export function Card({ children, className = '' }: CardProps) {
  // Usamos classes do Tailwind para estilizar o card
  // bg-white: fundo branco
  // rounded-lg: bordas arredondadas
  // shadow: uma sombra sutil
  // transition-all hover:shadow-lg: aumenta a sombra ao passar o mouse
  // p-4: padding (espaçamento interno)
  const baseClasses = 'bg-white rounded-lg shadow transition-all hover:shadow-lg p-4';

  return (
    <div className={`${baseClasses} ${className}`}>
      {children}
    </div>
  );
}