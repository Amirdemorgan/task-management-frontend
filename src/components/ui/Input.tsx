import type { InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export default function Input({ label, className = '', ...props }: InputProps) {
  return (
    <div className="flex flex-col">
      {label && <label className="mb-2 font-medium text-gray-700">{label}</label>}
      <input
        className={`p-4 border border-gray-300 rounded-2xl focus:outline-none focus:border-blue-500 text-lg ${className}`}
        {...props}
      />
    </div>
  );
}