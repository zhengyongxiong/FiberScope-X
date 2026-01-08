import Link from 'next/link';
import { ReactNode } from 'react';

interface ButtonProps {
  href: string;
  variant?: 'primary' | 'secondary';
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}

export default function Button({ href, variant = 'primary', children, className = '', onClick }: ButtonProps) {
  const baseStyles = "inline-flex items-center justify-center rounded-2xl px-6 py-3 text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-zinc-400 focus:ring-offset-2 focus:ring-offset-zinc-950";
  const variants = {
    primary: "bg-white text-zinc-950 hover:bg-zinc-200",
    secondary: "border border-zinc-700 bg-transparent text-white hover:bg-zinc-800",
  };

  return (
    <Link 
      href={href} 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      onClick={onClick}
    >
      {children}
    </Link>
  );
}
