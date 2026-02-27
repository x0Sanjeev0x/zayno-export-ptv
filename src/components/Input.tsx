import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement> {
  label: string;
  error?: string;
  as?: 'input' | 'textarea' | 'select';
  children?: React.ReactNode;
}

export const Input: React.FC<InputProps> = ({ 
  label, 
  error, 
  as = 'input', 
  children, 
  className = '', 
  ...props 
}) => {
  const baseStyles = "w-full bg-brand-cream/50 border-none rounded-xl p-4 text-sm focus:ring-1 focus:ring-brand-gold transition-all outline-none";
  const errorStyles = error ? "ring-1 ring-red-500" : "";
  
  const Component = as as any;

  return (
    <div className="space-y-2">
      <label className="text-[10px] font-bold uppercase tracking-widest text-brand-green/40 block">
        {label}
      </label>
      <Component 
        className={`${baseStyles} ${errorStyles} ${className}`}
        {...props}
      >
        {children}
      </Component>
      {error && <p className="text-[10px] text-red-500 font-bold uppercase tracking-widest">{error}</p>}
    </div>
  );
};
