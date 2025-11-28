import React from 'react';
import { PRODUCT_DETAILS } from '../../constants';

interface ButtonProps {
  text: string;
  className?: string;
  variant?: 'primary' | 'secondary';
  fullWidth?: boolean;
}

const Button: React.FC<ButtonProps> = ({ 
  text, 
  className = '', 
  variant = 'primary',
  fullWidth = false
}) => {
  const baseStyles = "inline-flex items-center justify-center font-bold uppercase tracking-wide transition-all duration-300 rounded shadow-md transform hover:-translate-y-0.5";
  const variants = {
    primary: "bg-cta hover:bg-cta-hover text-white border-b-4 border-orange-800 hover:border-orange-900 shadow-orange-200",
    secondary: "bg-blue-600 hover:bg-blue-700 text-white border-b-4 border-blue-800 shadow-blue-200"
  };
  const widthClass = fullWidth ? "w-full py-4 text-xl" : "px-8 py-3 text-lg";

  return (
    <a 
      href={PRODUCT_DETAILS.affiliateLink}
      target="_blank"
      rel="noopener noreferrer"
      className={`${baseStyles} ${variants[variant]} ${widthClass} ${className}`}
    >
      {text}
      <svg className="w-5 h-5 ml-2 -mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
      </svg>
    </a>
  );
};

export default Button;