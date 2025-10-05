import React from 'react';
import '../../styles/components/layout.css';

export interface ContainerProps {
  children: React.ReactNode;
  variant?: 'default' | 'posts';
  className?: string;
}

export const Container: React.FC<ContainerProps> = ({
  children,
  variant = 'default',
  className = '',
}) => {
  const baseClass = 'container';
  const variantClass = variant !== 'default' ? `container--${variant}` : '';

  const containerClasses = [baseClass, variantClass, className]
    .filter(Boolean)
    .join(' ');

  return <div className={containerClasses}>{children}</div>;
};
