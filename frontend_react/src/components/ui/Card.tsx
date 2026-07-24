

import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  raised?: boolean;
  glass?: boolean;
}

export function Card({ raised, glass, className = '', children, ...props }: CardProps) {
  return (
    <div
      className={`rounded-2xl border border-line ${
      glass ? 'bg-surface/70 backdrop-blur-md' : raised ? 'bg-surface-2' : 'bg-surface'} ${
      className}`}
      {...props}>
      
      {children}
    </div>);

}