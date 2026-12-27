import { cva } from 'class-variance-authority'

export const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-lg text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default: 'bg-emerald-400 text-zinc-950 hover:bg-emerald-300',
        outline:
          'border border-zinc-800 bg-zinc-950/60 text-zinc-100 hover:border-zinc-700 hover:bg-zinc-900',
        ghost: 'text-zinc-400 hover:bg-zinc-900 hover:text-zinc-100',
      },
      size: {
        default: 'h-10 px-4',
        sm: 'h-9 px-3',
        icon: 'size-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)
