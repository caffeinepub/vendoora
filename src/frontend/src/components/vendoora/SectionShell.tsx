import { ReactNode } from 'react';

interface SectionShellProps {
  children: ReactNode;
  className?: string;
}

export default function SectionShell({ children, className = '' }: SectionShellProps) {
  return (
    <div className={`container mx-auto px-6 md:px-8 max-w-7xl ${className}`}>
      {children}
    </div>
  );
}
