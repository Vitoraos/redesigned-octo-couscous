'use client'

import React, { useState } from 'react'
import { useParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { BookingProgress } from '@/components/guest/BookingProgress'
import { ROOMS } from '@/lib/mockData'
import { formatPrice } from '@/lib/utils'

export default function BookingPage() {
  const roomId = useParams().roomId as string
  const room = ROOMS.find(r => r.id === roomId)
  const [form, setForm] = useState({
    guestName: '',
    guestPhone: '',
    guestEmail: '',
    numNights: 1,
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitting, setSubmitting] = useState(false)

  if (!room) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="font-display text-3xl text-dr-ink mb-4">Room Not Found</h1>
          <Button variant="secondary" onClick={() => window.location.href = '/rooms'}>
            Browse All Rooms
          </Button>
        </div>
      </div>
    )
  }

  const total = room.categories.price_per_night * form.numNights

  const validate = () => {
    const e: Record<string, string> = {}
    if (!form.guestName.trim()) e.guestName = 'Full name is required'
    if (!form.guestPhone.trim()) {
      e.guestPhone = 'Phone number is required'
    } else if (!/^0\d{10}$/.test(form.guestPhone)) {
      e.guestPhone = 'Enter a valid Nigerian phone number (08XXXXXXXXX)'
    }
    if (!form.guestEmail.trim()) {
      e.guestEmail = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.guestEmail)) {
      e.guestEmail = 'Enter a valid email address'
    }
    if (form.numNights < 1 || form.numNights > 30) {
      e.numNights = 'Number of nights must be between 1 and 30'
    }
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setSubmitting(true)
    await new Promise(r => setTimeout(r, 1500))
    const sp = new URLSearchParams({
      name: form.guestName,
      phone: form.guestPhone,
      email: form.guestEmail,
      nights: form.numNights.toString(),
    })
    window.location.href = `/book/${roomId}/payment?${sp.toString()}`
  }

  return (
    <main className="min-h-screen bg-surface">
      <nav className="sticky top-0 z-40 bg-dr-cream/90 backdrop-blur-sm border-b border-dr-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="/" className="font-display text-xl text-dr-navy">Diamond Residence</a>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <BookingProgress currentStep={2} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-16 mt-10 sm:mt-12">
          <motion.div className="lg:col-span-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2, duration: 0.4 }}>
            <h1 className="font-display text-dr-ink mb-8" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', lineHeight: '1.1' }}>
              Guest Information
            </h1>
            <form onSubmit={handleSubmit} className="space-y-6 max-w-xl">
              <Input label="Full Name" placeholder="Enter your full name" value={form.guestName} onChange={e => setForm(p => ({ ...p, guestName: e.target.value }))} error={errors.guestName} />
              <Input label="Phone Number" type="tel" placeholder="08XXXXXXXXX" value={form.guestPhone} onChange={e => setForm(p => ({ ...p, guestPhone: e.target.value }))} error={errors.guestPhone} helperText="Enter your Nigerian mobile number" />
              <Input label="Email Address" type="email" placeholder="your@email.com" value={form.guestEmail} onChange={e => setForm(p => ({ ...p, guestEmail: e.target.value }))} error={errors.guestEmail} />
              <Input label="Number of Nights" type="number" min={1} max={30} value={form.numNights} onChange={e => setForm(p => ({ ...p, numNights: parseInt(e.target.value) || 1 }))} error={errors.numNights} />
              <div className="pt-4">
                <Button type="submit" variant="primary" size="lg" className="w-full sm:w-auto" isLoading={submitting}>
                  Proceed to Payment
                </Button>
              </div>
            </form>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.4 }}>
            <div className="sticky top-24 rounded-dr-lg border border-dr-border bg-white p-6 booking-summary-shadow">
              <h3 className="font-display text-xl text-dr-ink mb-4">Booking Summary</h3>
              <div className="space-y-3 mb-6">
                <div className="flex justify-between font-ui text-sm">
                  <span className="text-dr-ink-light">Room</span>
                  <span className="text-dr-ink font-medium">{room.room_number} &middot; {room.categories.name}</span>
                </div>
                <div className="flex justify-between font-ui text-sm">
                  <span className="text-dr-ink-light">Price/Night</span>
                  <span className="text-dr-ink font-medium">{formatPrice(room.categories.price_per_night)}</span>
                </div>
                <div className="flex justify-between font-ui text-sm">
                  <span className="text-dr-ink-light">Nights</span>
                  <span className="text-dr-ink font-medium">{form.numNights}</span>
                </div>
              </div>
              <div className="pt-4 border-t border-dr-border">
                <div className="flex justify-between items-center">
                  <span className="font-ui text-sm text-dr-ink-light">Total</span>
                  <span className="font-display text-2xl text-dr-gold">{formatPrice(total)}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  )
}
