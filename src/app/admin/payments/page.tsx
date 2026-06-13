'use client'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { BOOKINGS } from '@/lib/mockData'
import { formatPrice, formatDate } from '@/lib/utils'
import { CreditCard } from 'lucide-react'

export default function PaymentsPage() {
  const payments = BOOKINGS.filter(b=>b.status!=='cancelled')
  return <div className="space-y-6">
    <h1 className="font-display text-2xl text-dr-navy">Payments</h1>
    <div className="rounded-dr-md border border-dr-border bg-white overflow-hidden"><div className="overflow-x-auto"><table className="w-full"><thead><tr className="border-b border-dr-border bg-dr-cream-alt">{['Payment Ref','Booking Ref','Guest','Amount','Status','Date'].map(h=><th key={h} className="px-4 py-3 text-left font-ui text-xs font-medium text-dr-ink-light uppercase tracking-wider">{h}</th>)}</tr></thead><tbody>{payments.length===0?<tr><td colSpan={6} className="px-4 py-12 text-center"><div className="flex flex-col items-center"><CreditCard className="w-10 h-10 text-dr-border mb-3"/><p className="font-ui text-dr-ink-light">No payments recorded yet.</p></div></td></tr>:payments.map(b=><tr key={b.id} className="border-b border-dr-border last:border-b-0 hover:bg-dr-cream-alt/50"><td className="px-4 py-3 font-ui text-sm text-dr-navy font-medium">{b.payment_ref}</td><td className="px-4 py-3 font-ui text-sm text-dr-ink">{b.booking_ref}</td><td className="px-4 py-3 font-ui text-sm text-dr-ink">{b.guests.name}</td><td className="px-4 py-3 font-ui text-sm text-dr-ink font-medium">{formatPrice(b.total_amount)}</td><td className="px-4 py-3"><StatusBadge status={b.status==='checked_out'?'confirmed':b.status==='pending_payment'?'pending_payment':'confirmed'}/></td><td className="px-4 py-3 font-ui text-sm text-dr-ink-light">{formatDate(b.check_in_at)}</td></tr>)}</tbody></table></div></div>
  </div>
}
