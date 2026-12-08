import { type ButtonHTMLAttributes } from 'react';

interface LiveProjectButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label?: string;
}

export function LiveProjectButton({
  label = 'Live Project',
  className = '',
  type = 'button',
  ...rest
}: LiveProjectButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] font-medium uppercase tracking-widest px-6 py-2.5 sm:px-10 sm:py-3.5 text-xs sm:text-base whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 hover:bg-[#D7E2EA]/10 focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2 ${className}`}
      {...rest}
    >
      {label}
    </button>
  );
}
