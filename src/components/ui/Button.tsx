import type { AnchorHTMLAttributes, ReactNode } from 'react';

interface ButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: 'primary' | 'dark' | 'surface';
  children: ReactNode;
}

// The slanted clip-path would cut off an outline, so focus swaps the fill to white instead.
const BASE =
  'slant inline-flex items-center justify-center gap-2.5 px-[22px] py-[18px] font-display text-[21px] font-bold leading-none transition-colors duration-150 focus-visible:bg-white focus-visible:text-app-bg focus-visible:outline-none';

const VARIANTS = {
  primary: 'bg-app-accent text-app-bg hover:bg-[#5cffb0]',
  dark: 'bg-app-bg text-app-text hover:bg-black',
  surface: 'bg-app-surface text-app-text hover:bg-[#3a3a36]',
};

export default function Button({ variant = 'primary', className = '', children, ...rest }: ButtonProps) {
  return (
    <a className={`${BASE} ${VARIANTS[variant]} ${className}`} {...rest}>
      {children}
    </a>
  );
}
