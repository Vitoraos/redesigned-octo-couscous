'use client'
import { Button } from '@/components/ui/Button'
import { BOOKINGS } from '@/lib/mockData'
import { formatPrice, formatDate } from '@/lib/utils'
import { FileText, Clock } from 'lucide-react'

export default function ReceiptsPage() {
  const receipts = BOOKINGS.filter(b=>b.status==='checked_out'||b.receipts.length>0)
  return <div className="space-y-6">
    <h1 className="font-display text-2xl text-dr-navy">Receipts</h1>
    <div className="rounded-dr-md border border-dr-border bg-white overflow-hidden"><div className="overflow-x-auto"><table className="w-full"><thead><tr className="border-b border-dr-border bg-dr-cream-alt">{['Receipt #','Booking Ref','Guest','Amount','Issued','Action'].map(h=><th key={h} className="px-4 py-3 text-left font-ui text-xs font-medium text-dr-ink-light uppercase tracking-wider">{h}</th>)}</tr></thead><tbody>{receipts.length===0?<tr><td colSpan={6} className="px-4 py-12 text-center"><div className="flex flex-col items-center"><Clock className="w-10 h-10 text-dr-border mb-3"/><p className="font-ui text-dr-ink-light">Receipts appear after guests check in.</p></div></td></tr>:receipts.map(b=><tr key={b.id} className="border-b border-dr-border last:border-b-0 hover:bg-dr-cream-alt/50"><td className="px-4 py-3 font-ui text-sm text-dr-navy font-medium">{b.receipts[0]?.receipt_number||'Pending'}</td><td className="px-4 py-3 font-ui text-sm text-dr-ink">{b.booking_ref}</td><td className="px-4 py-3 font-ui text-sm text-dr-ink">{b.guests.name}</td><td className="px-4 py-3 font-ui text-sm text-dr-ink font-medium">{formatPrice(b.total_amount)}</td><td className="px-4 py-3 font-ui text-sm text-dr-ink-light">{b.receipts[0]?formatDate(b.receipts[0].issued_at):'—'}</td><td className="px-4 py-3"><Button variant="ghost" size="sm"><FileText className="w-3.5 h-3.5 mr-1"/>View</Button></td></tr>)}</tbody></table></div></div>
  </div>
}
