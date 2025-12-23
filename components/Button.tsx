
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'accent' | 'danger' | 'outline';
  size?: 'sm' | 'md' | 'lg';
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  ...props 
}) => {
  const variants = {
    primary: 'bg-[#1A252F] text-[#FDFBF7] hover:bg-[#2C3E50]',
    secondary: 'bg-[#D1CEC7] text-[#1A252F] hover:bg-[#C1BEB7]',
    accent: 'bg-[#C0392B] text-white hover:bg-[#A93226]',
    danger: 'bg-red-700 text-white hover:bg-red-800',
    outline: 'border-2 border-[#1A252F] text-[#1A252F] hover:bg-[#1A252F] hover:text-[#FDFBF7]'
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-6 py-2.5',
    lg: 'px-8 py-3 text-lg'
  };

  return (
    <button 
      className={`rounded-sm transition-all duration-200 font-medium ${variants[variant]} ${sizes[size]} ${className} disabled:opacity-50 disabled:cursor-not-allowed`}
      {...props}
    >
      {children}
    </button>
  );
};
