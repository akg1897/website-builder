import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glass?: boolean;
}

export default function Card({ children, className = '', hover = false, glass = false }: CardProps) {
  const baseStyles = 'rounded-2xl p-6 md:p-8 transition-all duration-300';
  const glassStyles = glass ? 'glass-card' : 'bg-white dark:bg-gray-800 shadow-lg';
  const hoverStyles = hover ? 'hover:shadow-2xl hover:scale-105 cursor-pointer' : '';

  return (
    <div className={`${baseStyles} ${glassStyles} ${hoverStyles} ${className}`}>
      {children}
    </div>
  );
}
