import { cn } from '@/shared/lib/cn'

interface UiSkeletonProps {
  className?: string
  rounded?: 'sm' | 'md' | 'lg' | 'full'
}

const roundedClass = {
  sm: 'rounded-md',
  md: 'rounded-xl',
  lg: 'rounded-2xl',
  full: 'rounded-full',
} as const

/** Базовый пульсирующий плейсхолдер */
export function UiSkeleton({ className, rounded = 'md' }: UiSkeletonProps) {
  return (
    <div
      aria-hidden
      className={cn(
        'animate-pulse bg-gradient-to-r from-slate-200/90 via-slate-100 to-slate-200/90 bg-[length:200%_100%]',
        roundedClass[rounded],
        className,
      )}
    />
  )
}
