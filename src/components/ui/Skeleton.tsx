'use client'
import { cn } from '@/lib/utils'
export function Skeleton({ className }: { className?: string }) {
  return <div className={cn('shimmer rounded-dr-sm', className)} />
}
export function RoomCardSkeleton() {
  return <div className="rounded-dr-md overflow-hidden border border-dr-border bg-surface-raised">
    <div className="aspect-[3/2] shimmer" />
    <div className="p-4 space-y-3">
      <div className="flex gap-2"><Skeleton className="h-4 w-16"/><Skeleton className="h-4 w-12"/></div>
      <Skeleton className="h-4 w-full"/><Skeleton className="h-4 w-2/3"/>
      <div className="flex items-center justify-between pt-2"><Skeleton className="h-6 w-24"/><Skeleton className="h-10 w-28"/></div>
    </div>
  </div>
}
export function StatCardSkeleton() {
  return <div className="rounded-dr-md border border-dr-border bg-surface-raised p-6 space-y-3"><Skeleton className="h-4 w-24"/><Skeleton className="h-10 w-32"/></div>
}
