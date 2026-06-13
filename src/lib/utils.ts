import { type ClassValue, clsx } from 'clsx'
export function cn(...inputs: ClassValue[]) { return clsx(inputs) }
export function formatPrice(amount: number): string { return `₦${amount.toLocaleString('en-NG')}` }
export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
}
export function getDaysBetween(start: string, end: string): number {
  return Math.ceil((new Date(end).getTime() - new Date(start).getTime()) / (1000 * 60 * 60 * 24))
}
