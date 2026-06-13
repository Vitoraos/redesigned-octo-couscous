'use client'
import { useParams } from 'next/navigation'
import { Button } from '@/components/ui/Button'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { BOOKINGS } from '@/lib/mockData'
import { formatPrice, formatDate, getDaysBetween } from '@/lib/utils'
import { ArrowLeft, CheckCircle, LogOut, Ban } from 'lucide-react'

export default function BookingDetailPage() {
  const booking = BOOKINGS.find(b=>b.id===useParams().id as string)
  if(!booking) return <div className="text-center py-12"><h2 className="font-display text-2xl text-dr-navy mb-4">Booking Not Found</h2><Button variant="secondary" onClick={()=>window.location.href='/admin/bookings'}>Back to Bookings</Button></div>
  const nights = getDaysBetween(booking.check_in_at, booking.check_out_at)
  return <div className="max-w-3xl mx-auto">
    <div className="mb-8"><a href="/admin/bookings" className="inline-flex items-center gap-2 font-ui text-sm text-dr-ink-light hover:text-dr-navy transition-colors mb-4"><ArrowLeft className="w-4 h-4"/>Back to Bookings</a><div className="flex items-center justify-between"><h1 className="font-display text-2xl text-dr-navy">{booking.booking_ref}</h1><StatusBadge status={booking.status}/></div></div>
    <div className="rounded-dr-md border border-dr-border bg-white p-6 sm:p-8 space-y-6">
      <div><h3 className="font-ui font-medium text-lg text-dr-ink mb-4">Guest Information</h3><div className="grid grid-cols-1 sm:grid-cols-2 gap-4"><div><p className="font-ui text-xs text-dr-ink-light uppercase tracking-wider mb-1">Name</p><p className="font-ui font-medium text-dr-ink">{booking.guests.name}</p></div><div><p className="font-ui text-xs text-dr-ink-light uppercase tracking-wider mb-1">Phone</p><p className="font-ui font-medium text-dr-ink">{booking.guests.phone}</p></div>{booking.guests.email&&<div className="sm:col-span-2"><p className="font-ui text-xs text-dr-ink-light uppercase tracking-wider mb-1">Email</p><p className="font-ui font-medium text-dr-ink">{booking.guests.email}</p></div>}</div></div>
      <div className="h-px bg-dr-border"/>
      <div><h3 className="font-ui font-medium text-lg text-dr-ink mb-4">Room Details</h3><div className="grid grid-cols-1 sm:grid-cols-2 gap-4"><div><p className="font-ui text-xs text-dr-ink-light uppercase tracking-wider mb-1">Room</p><p className="font-ui font-medium text-dr-ink">{booking.rooms.room_number} · {booking.categories.name}</p></div><div><p className="font-ui text-xs text-dr-ink-light uppercase tracking-wider mb-1">Floor</p><p className="font-ui font-medium text-dr-ink">{booking.rooms.floor}</p></div></div></div>
      <div className="h-px bg-dr-border"/>
      <div><h3 className="font-ui font-medium text-lg text-dr-ink mb-4">Stay Details</h3><div className="grid grid-cols-1 sm:grid-cols-2 gap-4"><div><p className="font-ui text-xs text-dr-ink-light uppercase tracking-wider mb-1">Check-in</p><p className="font-ui font-medium text-dr-ink">{formatDate(booking.check_in_at)}</p></div><div><p className="font-ui text-xs text-dr-ink-light uppercase tracking-wider mb-1">Check-out</p><p className="font-ui font-medium text-dr-ink">{formatDate(booking.check_out_at)}</p></div><div><p className="font-ui text-xs text-dr-ink-light uppercase tracking-wider mb-1">Nights</p><p className="font-ui font-medium text-dr-ink">{nights}</p></div><div><p className="font-ui text-xs text-dr-ink-light uppercase tracking-wider mb-1">Price/Night</p><p className="font-ui font-medium text-dr-ink">{formatPrice(booking.price_per_night)}</p></div></div></div>
      <div className="h-px bg-dr-border"/>
      <div><h3 className="font-ui font-medium text-lg text-dr-ink mb-4">Payment</h3><div className="flex justify-between items-center"><div><p className="font-ui text-xs text-dr-ink-light uppercase tracking-wider mb-1">Total Amount</p></div><div className="text-right"><p className="font-ui text-xs text-dr-ink-light uppercase tracking-wider mb-1">Payment Ref</p><p className="font-ui text-sm text-dr-ink font-medium">{booking.payment_ref}</p></div></div><p className="font-display text-3xl text-dr-gold mt-2">{formatPrice(booking.total_amount)}</p></div>
      <div className="h-px bg-dr-border"/>
      <div className="flex flex-wrap gap-3">{booking.status==='confirmed'&&<Button variant="primary"><CheckCircle className="w-4 h-4 mr-2"/>Verify & Check In</Button>}{booking.status==='checked_in'&&<Button variant="primary"><LogOut className="w-4 h-4 mr-2"/>Check Out</Button>}{(booking.status==='confirmed'||booking.status==='pending_payment')&&<Button variant="danger"><Ban className="w-4 h-4 mr-2"/>Cancel Booking</Button>}</div>
    </div>
  </div>
}
