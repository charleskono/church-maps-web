import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function Logo({ className = '', size = 'md' }: LogoProps) {
  const sizeClasses = {
    sm: 'w-12 h-12',
    md: 'w-16 h-16',
    lg: 'w-24 h-24'
  };

  return (
    <img 
      src="/logo.png" 
      alt="Church Maps Logo" 
      className={`${sizeClasses[size]} ${className} object-contain`}
      style={{ background: 'transparent' }}
    />
  );
}