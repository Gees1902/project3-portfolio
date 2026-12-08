import { cn } from '@/lib/utils'

type LinkButtonProps = React.ComponentProps<'a'> & {
  variant?: 'solid' | 'outline'
}

export function LinkButton({ variant = 'solid', className, ...props }: LinkButtonProps) {
  return (
    <a
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all focus-visible:outline-2 focus-visible:outline-offset-4',
        variant === 'solid'
          ? 'bg-champagne text-primary-foreground hover:brightness-110'
          : 'border border-champagne/50 text-foreground hover:border-champagne hover:bg-champagne/10',
        className,
      )}
      {...props}
    />
  )
}
