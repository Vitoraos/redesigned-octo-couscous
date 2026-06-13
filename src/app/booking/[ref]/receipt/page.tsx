'use client'

import React, { useState } from 'react'
import { useParams } from 'next/navigation'
import { Button } from '@/components/ui/Button'
import { BOOKINGS } from '@/lib/mockData'
import { formatPrice, formatDate, getDaysBetween } from '@/lib/utils'
import { Download, Printer } from 'lucide-react'

export default function ReceiptPage() {
  const ref = useParams().ref as string
  const booking = BOOKINGS.find(b => b.booking_ref === ref)

  if (!booking) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="font-display text-2xl text-dr-ink mb-4">Receipt Not Found</h1>
          <Button variant="secondary" onClick={() => window.location.href = '/'}>
            Return Home
          </Button>
        </div>
      </div>
    )
  }

  const nights = getDaysBetween(booking.check_in_at, booking.check_out_at)
  const receiptNumber = booking.receipts[0]?.receipt_number || `RCP-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-PENDING`

  return (
    <div className="min-h-screen bg-dr-cream py-8 sm:py-12 px-4">
      <div className="max-w-[680px] mx-auto">
        <div className="no-print flex justify-end gap-3 mb-6">
          <Button variant="ghost" size="sm" onClick={() => window.print()}>
            <Printer className="w-4 h-4 mr-2" />
            Print
          </Button>
          <Button variant="primary" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Download PDF
          </Button>
        </div>

        <div className="bg-white rounded-dr-lg overflow-hidden shadow-sm">
          <div className="h-2 bg-dr-gold" />
          <div className="p-8 sm:p-12">
            <div className="mb-8">
              <h1 className="font-display text-3xl text-dr-navy mb-1">Diamond Residence</h1>
              <p className="font-ui text-sm tracking-[0.08em] uppercase text-dr-ink-light">Receipt</p>
              <p className="font-ui text-sm text-dr-ink-light mt-1">{receiptNumber}</p>
            </div>

            <div className="h-px bg-dr-border mb-8" />

            <div className="space-y-4">
              <div className="flex justify-between font-ui">
                <span className="text-dr-ink-light">Guest</span>
                <span className="text-dr-ink font-medium">{booking.guests.name}</span>
              </div>
              <div className="flex justify-between font-ui">
                <span className="text-dr-ink-light">Room</span>
                <span className="text-dr-ink font-medium">{booking.rooms.room_number} &mdash; {booking.categories.name}</span>
              </div>
              <div className="flex justify-between font-ui">
                <span className="text-dr-ink-light">Check-in</span>
                <span className="text-dr-ink font-medium">{formatDate(booking.check_in_at)}</span>
              </div>
              <div className="flex justify-between font-ui">
                <span className="text-dr-ink-light">Check-out</span>
                <span className="text-dr-ink font-medium">{formatDate(booking.check_out_at)}</span>
              </div>
              <div className="flex justify-between font-ui">
                <span className="text-dr-ink-light">Nights</span>
                <span className="text-dr-ink font-medium">{nights}</span>
              </div>
              <div className="flex justify-between font-ui">
                <span className="text-dr-ink-light">Amount Paid</span>
                <span className="font-display text-xl text-dr-gold">{formatPrice(booking.total_amount)}</span>
              </div>
              <div className="flex justify-between font-ui">
                <span className="text-dr-ink-light">Status</span>
                <span className="text-[#166534] font-medium bg-[#F0FDF4] px-3 py-0.5 rounded-dr-pill text-xs">CONFIRMED</span>
              </div>
            </div>

            <div className="h-px bg-dr-border my-8" />

            <div className="text-center">
              <p className="font-display text-lg text-dr-navy mb-1">
                Thank you for choosing Diamond Residence.
              </p>
              <p className="font-ui text-sm text-dr-ink-light">12 Diamond Road, GRA, Benin City</p>
              <p className="font-ui text-sm text-dr-ink-light">+234 800 123 4567</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
