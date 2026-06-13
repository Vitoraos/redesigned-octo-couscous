'use client'

import { useParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { BOOKINGS } from '@/lib/mockData'
import { formatPrice, formatDate, getDaysBetween } from '@/lib/utils'
import { FileText, ArrowLeft } from 'lucide-react'

export default function BookingLookupPage() {
  const ref = useParams().ref as string
  const booking = BOOKINGS.find(b => b.booking_ref === ref)

  if (!booking) {
    return (
      <main className="min-h-screen bg-surface flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <h1 className="font-display text-3xl text-dr-ink mb-4">Booking Not Found</h1>
          <p className="font-ui text-dr-ink-light mb-6">
            We couldn&apos;t find a booking with reference <span className="font-medium">{ref}</span>.
          </p>
          <Button variant="secondary" onClick={() => window.location.href = '/'}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Return Home
          </Button>
        </div>
      </main>
    )
  }

  const nights = getDaysBetween(booking.check_in_at, booking.check_out_at)

  return (
    <main className="min-h-screen bg-surface">
      <nav className="sticky top-0 z-40 bg-dr-cream/90 backdrop-blur-sm border-b border-dr-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="/" className="font-display text-xl text-dr-navy">Diamond Residence</a>
          <a href="/" className="font-ui text-sm text-dr-ink-light hover:text-dr-navy transition-colors">Home</a>
        </div>
      </nav>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="rounded-dr-lg border border-dr-border bg-white p-6 sm:p-10"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8 pb-6 border-b border-dr-border">
            <div>
              <p className="font-ui text-xs tracking-[0.08em] uppercase text-dr-gold mb-1">Booking Confirmation</p>
              <h1 className="font-display text-2xl sm:text-3xl text-dr-navy">{booking.booking_ref}</h1>
            </div>
            <StatusBadge status={booking.status} />
          </div>

          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <p className="font-ui text-sm text-dr-ink-light mb-1">Guest Name</p>
                <p className="font-ui font-medium text-dr-ink">{booking.guests.name}</p>
              </div>
              <div>
                <p className="font-ui text-sm text-dr-ink-light mb-1">Phone</p>
                <p className="font-ui font-medium text-dr-ink">{booking.guests.phone}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <p className="font-ui text-sm text-dr-ink-light mb-1">Room</p>
                <p className="font-ui font-medium text-dr-ink">{booking.rooms.room_number} &middot; {booking.categories.name}</p>
              </div>
              <div>
                <p className="font-ui text-sm text-dr-ink-light mb-1">Nights</p>
                <p className="font-ui font-medium text-dr-ink">{nights}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <p className="font-ui text-sm text-dr-ink-light mb-1">Check-in</p>
                <p className="font-ui font-medium text-dr-ink">{formatDate(booking.check_in_at)}</p>
              </div>
              <div>
                <p className="font-ui text-sm text-dr-ink-light mb-1">Check-out</p>
                <p className="font-ui font-medium text-dr-ink">{formatDate(booking.check_out_at)}</p>
              </div>
            </div>

            <div className="pt-4 border-t border-dr-border">
              <div className="flex justify-between items-center">
                <div>
                  <p className="font-ui text-sm text-dr-ink-light">Total Amount</p>
                  <p className="font-ui text-xs text-dr-ink-light">{nights} nights &times; {formatPrice(booking.price_per_night)}</p>
                </div>
                <p className="font-display text-3xl text-dr-gold">{formatPrice(booking.total_amount)}</p>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-dr-border flex flex-col sm:flex-row gap-3">
            <Button variant="primary" className="flex-1" onClick={() => window.location.href = `/booking/${ref}/receipt`}>
              <FileText className="w-4 h-4 mr-2" />
              View Receipt
            </Button>
            <Button variant="ghost" className="flex-1" onClick={() => window.print()}>
              Print
            </Button>
          </div>
        </motion.div>
      </div>
    </main>
  )
}
