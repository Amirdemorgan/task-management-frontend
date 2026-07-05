import type { ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
}

export default function Button({ children, variant = 'primary', className = '', ...props }: ButtonProps) {
  const base = "px-6 py-3 rounded-lg font-medium transition";
  const styles = variant === 'primary' 
    ? "bg-blue-600 hover:bg-blue-700 text-white" 
    : "bg-gray-200 hover:bg-gray-300 text-gray-800";

  return (
    <button className={`${base} ${styles} ${className}`} {...props}>
      {children}
    </button>
  );
}