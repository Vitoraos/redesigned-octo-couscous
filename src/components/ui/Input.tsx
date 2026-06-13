'use client'
import { cn } from '@/lib/utils'
import { forwardRef } from 'react'
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string; error?: string; helperText?: string
}
export const Input = forwardRef<HTMLInputElement, InputProps>(({ label, error, helperText, className, ...p }, ref) => (
  <div className="flex flex-col gap-1.5">
    {label && <label className="font-ui font-medium text-sm text-dr-ink-light">{label}</label>}
    <input ref={ref} className={cn('h-12 px-4 bg-white border border-dr-border rounded-dr-sm font-ui text-base focus:outline-none focus:ring-2 focus:ring-dr-gold focus:border-transparent disabled:opacity-60 disabled:cursor-not-allowed placeholder:text-dr-ink-light/50', error&&'border-[#F87171] focus:ring-[#F87171]', className)} {...p} />
    {error && <p className="text-sm text-[#991B1B] font-ui">{error}</p>}
    {helperText && !error && <p className="text-sm text-dr-ink-light font-ui">{helperText}</p>}
  </div>
))
Input.displayName = 'Input'
