import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { ArrowUpRightIcon } from './Icons';

type Variant = 'lime' | 'dark' | 'outline' | 'glass';

interface PillButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: Variant;
  showIcon?: boolean;
  children: ReactNode;
}

export function PillButton({
  variant = 'lime',
  showIcon = true,
  children,
  className = '',
  ...props
}: PillButtonProps) {
  return (
    <a className={`pill-button pill-button--${variant} ${className}`} {...props}>
      <span className="pill-button__label">{children}</span>
      {showIcon && <ArrowUpRightIcon className="pill-button__icon" />}
    </a>
  );
}
