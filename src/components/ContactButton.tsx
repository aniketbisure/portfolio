import { type ButtonHTMLAttributes } from 'react';

interface ContactButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label?: string;
}

export function ContactButton({
  label = 'Contact Me',
  className = '',
  style,
  type = 'button',
  ...rest
}: ContactButtonProps) {
  return (
    <button
      type={type}
      className={`contact-btn group relative overflow-hidden inline-flex items-center justify-center rounded-full text-white font-medium uppercase tracking-widest px-6 py-2.5 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base whitespace-nowrap shrink-0 cursor-pointer transition-all duration-200 hover:scale-[1.03] hover:shadow-[0_10px_28px_rgba(182,0,168,0.35)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2 ${className}`}
      style={{
        background:
          'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
        boxShadow:
          '0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset',
        outline: '2px solid #FFFFFF',
        outlineOffset: '-3px',
        ...style,
      }}
      {...rest}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-[130%] skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[130%]"
      />
      <span className="relative z-10">{label}</span>
    </button>
  );
}
