'use client'
import { cn } from '@/lib/utils'
type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'
type ButtonSize = 'sm' | 'md' | 'lg'
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant; size?: ButtonSize; isLoading?: boolean; children: React.ReactNode
}
const vStyles: Record<ButtonVariant, string> = {
  primary: 'bg-dr-gold text-dr-navy-deep font-semibold tracking-[0.02em] border-none hover:bg-dr-gold-muted active:scale-[0.98]',
  secondary: 'bg-dr-navy text-dr-cream hover:bg-dr-navy-deep',
  ghost: 'bg-transparent border border-dr-navy text-dr-navy hover:bg-dr-navy/5',
  danger: 'bg-[#FEF2F2] border border-[#FECACA] text-[#991B1B] hover:bg-[#FECACA]',
}
const sStyles: Record<ButtonSize, string> = { sm: 'h-10 px-4 text-sm', md: 'h-12 px-6 text-base', lg: 'h-14 px-8 text-lg' }
export function Button({ variant='primary', size='md', isLoading=false, className, children, disabled, ...p }: ButtonProps) {
  return (
    <button className={cn('inline-flex items-center justify-center rounded-dr-md font-ui transition-all duration-[200ms] cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed', vStyles[variant], sStyles[size], className)} disabled={disabled||isLoading} {...p}>
      {isLoading ? <span className="flex items-center gap-2"><span>Reserving</span><span className="flex gap-1"><span className="w-1.5 h-1.5 rounded-full bg-current dot-pulse"/><span className="w-1.5 h-1.5 rounded-full bg-current dot-pulse [animation-delay:0.2s]"/><span className="w-1.5 h-1.5 rounded-full bg-current dot-pulse [animation-delay:0.4s]"/></span></span> : children}
    </button>
  )
}
