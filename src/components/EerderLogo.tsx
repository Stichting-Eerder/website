import React from 'react';
import {
  IMAGES,
} from '../data/eerderData';

interface EerderLogoProps {
  variant?: 'dark' | 'light' | 'adaptive';
  className?: string;
}

export const EerderLogo: React.FC<EerderLogoProps> = ({ variant = 'dark', className = '' }) => {
  if (variant === 'light') {
    return (
      <span
        className={`inline-flex items-center rounded-xl bg-[#FAF8F7] px-3.5 py-2 shadow-sm select-none ${className}`}
      >
        <img
          src={IMAGES.logo}
          alt="Stichting EERDER — Voor eerdere opsporing van eierstokkanker."
          className="h-11 sm:h-12 w-auto object-contain block"
        />
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center select-none ${className}`}>
      <img
        src="/images/logo-voorpagina.png"
        alt="Stichting EERDER — Voor eerdere opsporing van eierstokkanker."
        className="h-[38px] sm:h-[48px] w-auto object-contain block"
      />
    </span>
  );
};
