import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'white';
  fullWidth?: boolean;
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false, 
  className = '', 
  ...props 
}) => {
  // Base styles: Bold, rounded-lg (modern standard), smooth transition
  const baseStyles = "inline-flex items-center justify-center px-8 py-3 text-base font-bold rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    // Primary: Flat Orange-600, lift on hover
    primary: "text-white bg-orange-600 hover:bg-orange-700 shadow-lg shadow-orange-600/30 hover:shadow-orange-600/40 hover:-translate-y-1 border-transparent",
    
    // Outline: Slate-900 border
    outline: "bg-transparent text-slate-900 border-2 border-slate-900 hover:bg-slate-900 hover:text-white",
    
    // White: For dark backgrounds
    white: "bg-white text-slate-900 hover:bg-gray-100 shadow-md hover:shadow-lg border-transparent hover:-translate-y-1"
  };

  const widthStyle = fullWidth ? "w-full" : "";

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${widthStyle} ${className}`} 
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;