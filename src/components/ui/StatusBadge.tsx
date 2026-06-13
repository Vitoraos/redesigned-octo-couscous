'use client'
import { cn } from '@/lib/utils'
import type { RoomStatus, BookingStatus } from '@/types/api'
interface StatusBadgeProps { status: RoomStatus | BookingStatus; className?: string }
const RSC: Record<RoomStatus, {bg:string;text:string;dot:string;label:string}> = {
  available:{bg:'bg-[#F0FDF4]',text:'text-[#166534]',dot:'bg-[#22C55E]',label:'Available'},
  occupied:{bg:'bg-[#EFF6FF]',text:'text-[#1E40AF]',dot:'bg-dr-navy',label:'Occupied'},
  cleaning:{bg:'bg-[#FAF5FF]',text:'text-[#7E22CE]',dot:'bg-[#A855F7]',label:'Cleaning'},
  maintenance:{bg:'bg-[#FFF1F2]',text:'text-[#9F1239]',dot:'bg-[#F43F5E]',label:'Maintenance'},
}
const BSC: Record<BookingStatus, {bg:string;text:string;label:string}> = {
  pending_payment:{bg:'bg-[#FEF9C3]',text:'text-[#854D0E]',label:'Awaiting Payment'},
  confirmed:{bg:'bg-[#F0FDF4]',text:'text-[#166534]',label:'Confirmed'},
  checked_in:{bg:'bg-[#EFF6FF]',text:'text-[#1E40AF]',label:'Checked In'},
  checked_out:{bg:'bg-[#F5F5F5]',text:'text-[#525252]',label:'Checked Out'},
  cancelled:{bg:'bg-[#FEF2F2]',text:'text-[#991B1B]',label:'Cancelled'},
  incomplete_payment:{bg:'bg-[#FFF7ED]',text:'text-[#9A3412]',label:'Incomplete Payment'},
}
function isRS(s: RoomStatus|BookingStatus): s is RoomStatus { return ['available','occupied','cleaning','maintenance'].includes(s as RoomStatus) }
export function StatusBadge({ status, className }: StatusBadgeProps) {
  if (isRS(status)) {
    const c = RSC[status]
    return <span className={cn('inline-flex items-center gap-1.5 px-3 py-1 rounded-dr-pill text-xs font-medium font-ui', c.bg, c.text, className)}><span className={cn('w-1.5 h-1.5 rounded-full', c.dot)}/>{c.label}</span>
  }
  const c = BSC[status]
  return <span className={cn('inline-flex items-center px-3 py-1 rounded-dr-pill text-xs font-medium font-ui', c.bg, c.text, className)}>{c.label}</span>
}
