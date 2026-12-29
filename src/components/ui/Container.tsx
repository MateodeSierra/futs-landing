import type { ReactNode } from 'react';

interface ContainerProps {
  children: ReactNode;
  className?: string;
  /** `text` keeps long-form pages at a readable line length. */
  size?: 'wide' | 'text';
}

export default function Container({ children, className = '', size = 'wide' }: ContainerProps) {
  const width = size === 'wide' ? 'max-w-[1280px] px-5 sm:px-10' : 'max-w-5xl px-5 sm:px-6';
  return <div className={`mx-auto w-full ${width} ${className}`}>{children}</div>;
}
