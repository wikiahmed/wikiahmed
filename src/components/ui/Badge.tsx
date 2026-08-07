import React from 'react';
import { cn } from '../../lib/utils';

type BadgeVariant = 'default' | 'success' | 'warning' | 'danger' | 'info';

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  size?: 'sm' | 'md';
  className?: string;
}

const variants: Record<BadgeVariant, string> = {
  default: 'bg-gray-100 text-gray-800',
  success: 'bg-green-100 text-green-800',
  warning: 'bg-yellow-100 text-yellow-800',
  danger: 'bg-red-100 text-red-800',
  info: 'bg-blue-100 text-blue-800',
};

const sizes: Record<'sm' | 'md', string> = {
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-2.5 py-0.5 text-sm',
};

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'default',
  size = 'md',
  className,
}) => {
  return (
    <span
      className={cn(
        'inline-flex items-center font-medium rounded-full',
        variants[variant],
        sizes[size],
        className
      )}
    >
      {children}
    </span>
  );
};

export const StatusBadge: React.FC<{ status: 'pending' | 'approved' | 'rejected' | 'draft' | 'published' | 'archived' }> = ({
  status,
}) => {
  const variantMap = {
    pending: 'warning' as BadgeVariant,
    approved: 'success' as BadgeVariant,
    rejected: 'danger' as BadgeVariant,
    draft: 'default' as BadgeVariant,
    published: 'success' as BadgeVariant,
    archived: 'default' as BadgeVariant,
  };

  return <Badge variant={variantMap[status]}>{status.charAt(0).toUpperCase() + status.slice(1)}</Badge>;
};
