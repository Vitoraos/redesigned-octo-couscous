'use client'

import React, { useState, useMemo } from 'react'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { Button } from '@/components/ui/Button'
import { BOOKINGS } from '@/lib/mockData'
import { formatPrice, formatDate } from '@/lib/utils'
import { CheckCircle, LogOut, Search, X } from 'lucide-react'
import type { Booking, BookingStatus } from '@/types/api'

const filters: { label: string; value: BookingStatus | 'all' }[] = [
  { label: 'All', value: 'all' },
  { label: 'Pending', value: 'pending_payment' },
  { label: 'Confirmed', value: 'confirmed' },
  { label: 'Checked In', value: 'checked_in' },
  { label: 'Checked Out', value: 'checked_out' },
  { label: 'Cancelled', value: 'cancelled' },
]

export default function BookingsPage() {
  const [activeFilter, setActiveFilter] = useState<BookingStatus | 'all'>('all')
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null)
  const [searchQuery, setSearchQuery] = useState('')

  const filteredBookings = useMemo(() => {
    let result = BOOKINGS
    if (activeFilter !== 'all') {
      result = result.filter(b => b.status === activeFilter)
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      result = result.filter(b =>
        b.booking_ref.toLowerCase().includes(q) ||
        b.guests.name.toLowerCase().includes(q) ||
        b.rooms.room_number.includes(q)
      )
    }
    return result
  }, [activeFilter, searchQuery])

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="font-display text-2xl text-dr-navy">Bookings</h1>
        <div className="relative max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dr-ink-light" />
          <input
            type="text"
            placeholder="Search bookings..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full h-10 pl-10 pr-4 bg-white border border-dr-border rounded-dr-sm font-ui text-sm focus:outline-none focus:ring-2 focus:ring-dr-gold focus:border-transparent"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {filters.map(filter => (
          <button
            key={filter.value}
            onClick={() => setActiveFilter(filter.value)}
            className={`px-4 py-2 rounded-dr-pill text-sm font-ui font-medium transition-all ${
              activeFilter === filter.value
                ? 'bg-dr-navy text-dr-cream'
                : 'bg-white border border-dr-border text-dr-ink-light hover:bg-dr-cream-alt'
            }`}
          >
            {filter.label}
            {filter.value !== 'all' && (
              <span className="ml-2 text-xs opacity-60">
                {BOOKINGS.filter(b => b.status === filter.value).length}
              </span>
            )}
          </button>
        ))}
      </div>

      <div className="rounded-dr-md border border-dr-border bg-white overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-dr-border bg-dr-cream-alt">
                <th className="px-4 py-3 text-left font-ui text-xs font-medium text-dr-ink-light uppercase tracking-wider">Ref</th>
                <th className="px-4 py-3 text-left font-ui text-xs font-medium text-dr-ink-light uppercase tracking-wider">Guest</th>
                <th className="px-4 py-3 text-left font-ui text-xs font-medium text-dr-ink-light uppercase tracking-wider">Room</th>
                <th className="px-4 py-3 text-left font-ui text-xs font-medium text-dr-ink-light uppercase tracking-wider">Check-in</th>
                <th className="px-4 py-3 text-left font-ui text-xs font-medium text-dr-ink-light uppercase tracking-wider">Nights</th>
                <th className="px-4 py-3 text-left font-ui text-xs font-medium text-dr-ink-light uppercase tracking-wider">Amount</th>
                <th className="px-4 py-3 text-left font-ui text-xs font-medium text-dr-ink-light uppercase tracking-wider">Status</th>
                <th className="px-4 py-3 text-left font-ui text-xs font-medium text-dr-ink-light uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredBookings.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-4 py-12 text-center">
                    <p className="font-ui text-dr-ink-light">No bookings found.</p>
                  </td>
                </tr>
              ) : (
                filteredBookings.map(booking => (
                  <tr
                    key={booking.id}
                    className="border-b border-dr-border last:border-b-0 hover:bg-dr-cream-alt/50 cursor-pointer row-enter"
                    onClick={() => setSelectedBooking(booking)}
                  >
                    <td className="px-4 py-3 font-ui text-sm text-dr-navy font-medium">{booking.booking_ref}</td>
                    <td className="px-4 py-3 font-ui text-sm text-dr-ink">{booking.guests.name}</td>
                    <td className="px-4 py-3 font-ui text-sm text-dr-ink-light">{booking.rooms.room_number}</td>
                    <td className="px-4 py-3 font-ui text-sm text-dr-ink-light">{formatDate(booking.check_in_at)}</td>
                    <td className="px-4 py-3 font-ui text-sm text-dr-ink-light">{booking.num_nights}</td>
                    <td className="px-4 py-3 font-ui text-sm text-dr-ink font-medium">{formatPrice(booking.total_amount)}</td>
                    <td className="px-4 py-3"><StatusBadge status={booking.status} /></td>
                    <td className="px-4 py-3" onClick={e => e.stopPropagation()}>
                      {booking.status === 'confirmed' ? (
                        <Button variant="secondary" size="sm"><CheckCircle className="w-3.5 h-3.5 mr-1" />Check In</Button>
                      ) : booking.status === 'checked_in' ? (
                        <Button variant="secondary" size="sm"><LogOut className="w-3.5 h-3.5 mr-1" />Check Out</Button>
                      ) : (
                        <Button variant="ghost" size="sm">View</Button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {selectedBooking && (
        <>
          <div className="fixed inset-0 z-40 bg-dr-navy-deep/40" onClick={() => setSelectedBooking(null)} />
          <div className="fixed top-16 right-0 bottom-0 z-50 w-full sm:w-[480px] bg-white shadow-lg overflow-y-auto side-panel open">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="font-ui text-xs text-dr-gold tracking-wider uppercase mb-1">Booking Detail</p>
                  <h2 className="font-display text-xl text-dr-navy">{selectedBooking.booking_ref}</h2>
                </div>
                <button onClick={() => setSelectedBooking(null)} className="p-2 hover:bg-dr-cream-alt rounded-dr-sm transition-colors">
                  <X className="w-5 h-5 text-dr-ink-light" />
                </button>
              </div>

              <StatusBadge status={selectedBooking.status} className="mb-6" />

              <div className="space-y-4 mb-6">
                <div>
                  <p className="font-ui text-xs text-dr-ink-light uppercase tracking-wider mb-1">Guest</p>
                  <p className="font-ui text-sm text-dr-ink font-medium">{selectedBooking.guests.name}</p>
                  <p className="font-ui text-sm text-dr-ink-light">{selectedBooking.guests.phone}</p>
                  {selectedBooking.guests.email && (
                    <p className="font-ui text-sm text-dr-ink-light">{selectedBooking.guests.email}</p>
                  )}
                </div>
              </div>

              <div className="h-px bg-dr-border mb-6" />
              <div className="space-y-4 mb-6">
                <div className="flex justify-between font-ui text-sm">
                  <span className="text-dr-ink-light">Room</span>
                  <span className="text-dr-ink font-medium">{selectedBooking.rooms.room_number} &middot; {selectedBooking.categories.name}</span>
                </div>
                <div className="flex justify-between font-ui text-sm">
                  <span className="text-dr-ink-light">Check-in</span>
                  <span className="text-dr-ink">{formatDate(selectedBooking.check_in_at)}</span>
                </div>
                <div className="flex justify-between font-ui text-sm">
                  <span className="text-dr-ink-light">Check-out</span>
                  <span className="text-dr-ink">{formatDate(selectedBooking.check_out_at)}</span>
                </div>
                <div className="flex justify-between font-ui text-sm">
                  <span className="text-dr-ink-light">Nights</span>
                  <span className="text-dr-ink">{selectedBooking.num_nights}</span>
                </div>
              </div>

              <div className="h-px bg-dr-border mb-6" />
              <div className="mb-8">
                <p className="font-ui text-xs text-dr-ink-light uppercase tracking-wider mb-2">Total Amount</p>
                <p className="font-display text-3xl text-dr-gold">{formatPrice(selectedBooking.total_amount)}</p>
              </div>

              <div className="space-y-3">
                {selectedBooking.status === 'confirmed' && (
                  <Button variant="primary" className="w-full"><CheckCircle className="w-4 h-4 mr-2" />Verify &amp; Check In</Button>
                )}
                {selectedBooking.status === 'checked_in' && (
                  <Button variant="primary" className="w-full"><LogOut className="w-4 h-4 mr-2" />Check Out</Button>
                )}
                {(selectedBooking.status === 'confirmed' || selectedBooking.status === 'pending_payment') && (
                  <Button variant="danger" className="w-full">Cancel Booking</Button>
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
