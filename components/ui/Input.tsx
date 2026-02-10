import React, { InputHTMLAttributes, ReactNode, useState } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  icon?: ReactNode;
  rightElement?: ReactNode;
}

export const Input: React.FC<InputProps> = ({ 
  label, 
  icon, 
  rightElement, 
  className = '', 
  ...props 
}) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div className="w-full space-y-2">
      <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">
        {label}
      </label>
      <div 
        className={`
          relative flex items-center bg-gray-50 border transition-all duration-200 rounded-xl overflow-hidden
          ${isFocused ? 'bg-white border-brand-red shadow-[0_0_0_4px_rgba(239,28,28,0.1)]' : 'border-transparent hover:bg-gray-100'}
        `}
      >
        {icon && (
          <div className={`pl-4 pr-2 ${isFocused ? 'text-brand-red' : 'text-gray-400'}`}>
            {icon}
          </div>
        )}
        <input
          {...props}
          onFocus={(e) => {
            setIsFocused(true);
            props.onFocus?.(e);
          }}
          onBlur={(e) => {
            setIsFocused(false);
            props.onBlur?.(e);
          }}
          className={`
            w-full py-4 text-sm font-medium text-gray-800 bg-transparent border-none outline-none placeholder-gray-400
            ${!icon ? 'pl-4' : ''}
            ${className}
          `}
        />
        {rightElement && (
          <div className="pr-4 pl-2 text-gray-400">
            {rightElement}
          </div>
        )}
      </div>
    </div>
  );
};