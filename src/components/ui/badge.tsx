import type { ComponentProps } from 'react'

import { cn } from '../../lib/utils'

export function Badge({
  className,
  ...props
}: ComponentProps<'span'>) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border border-zinc-800 bg-zinc-900/70 px-2.5 py-1 text-xs text-zinc-400',
        className,
      )}
      {...props}
    />
  )
}
