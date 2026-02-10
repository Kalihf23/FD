import React from 'react';

export const Logo: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center mb-10">
      <div className="w-16 h-16 bg-brand-red rounded-2xl flex items-center justify-center shadow-soft mb-5">
        <svg 
          width="28" 
          height="28" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="white" 
          strokeWidth="2.5" 
          strokeLinecap="round" 
          strokeLinejoin="round"
        >
          <line x1="18" y1="20" x2="18" y2="10"></line>
          <line x1="12" y1="20" x2="12" y2="4"></line>
          <line x1="6" y1="20" x2="6" y2="14"></line>
        </svg>
      </div>
      <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">
        GSM <span className="text-brand-red">Performance</span>
      </h1>
      <p className="text-[10px] font-bold tracking-[0.25em] text-brand-red/70 mt-2">
        PORTAIL AGENT
      </p>
    </div>
  );
};