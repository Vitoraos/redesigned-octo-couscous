'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { Button } from '@/components/ui/Button'
import { StatCardSkeleton } from '@/components/ui/Skeleton'
import { ROOMS, BOOKINGS, DASHBOARD_STATS } from '@/lib/mockData'
import { formatPrice } from '@/lib/utils'
import { BedDouble, Clock, TrendingUp, CalendarCheck, CheckCircle, LogOut } from 'lucide-react'
import type { Room, Booking, DashboardStats } from '@/types/api'

function useCountUp(target: number, duration = 800) {
  const [value, setValue] = useState(0)
  useEffect(() => {
    const start = Date.now()
    const tick = () => {
      const elapsed = Date.now() - start
      const progress = Math.min(elapsed / duration, 1)
      setValue(Math.floor(target * Math.sqrt(progress)))
      if (progress < 1) requestAnimationFrame(tick)
      else setValue(target)
    }
    requestAnimationFrame(tick)
  }, [target, duration])
  return value
}

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [rooms, setRooms] = useState<Room[]>([])
  const [recentBookings, setRecentBookings] = useState<Booking[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    setTimeout(() => {
      setStats(DASHBOARD_STATS)
      setRooms(ROOMS)
      setRecentBookings(BOOKINGS.slice(0, 5))
      setIsLoading(false)
    }, 800)
  }, [])

  const revenue = useCountUp(stats?.revenueConfirmed || 0)
  const occupancyRate = stats
    ? Math.round((stats.rooms.occupied / (stats.rooms.available + stats.rooms.occupied + stats.rooms.cleaning + stats.rooms.maintenance)) * 100)
    : 0
  const occupancyDisplay = useCountUp(occupancyRate)

  if (isLoading) {
    return (
      <div className="space-y-8">
        <h1 className="font-display text-2xl text-dr-navy">Dashboard</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map(i => <StatCardSkeleton key={i} />)}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <h1 className="font-display text-2xl text-dr-navy">Dashboard</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="rounded-dr-md border border-dr-border bg-white p-6">
          <div className="flex items-center justify-between mb-3">
            <p className="font-ui text-sm text-dr-ink-light">Revenue (30d)</p>
            <TrendingUp className="w-5 h-5 text-dr-gold" />
          </div>
          <p className="font-display text-3xl text-dr-navy tabular-nums">₦{revenue.toLocaleString('en-NG')}</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="rounded-dr-md border border-dr-border bg-white p-6">
          <div className="flex items-center justify-between mb-3">
            <p className="font-ui text-sm text-dr-ink-light">Occupancy</p>
            <BedDouble className="w-5 h-5 text-dr-navy" />
          </div>
          <p className="font-display text-3xl text-dr-navy tabular-nums">{occupancyDisplay}%</p>
          <p className="font-ui text-xs text-dr-ink-light mt-1">
            {stats?.rooms.occupied}/{stats ? stats.rooms.available + stats.rooms.occupied + stats.rooms.cleaning + stats.rooms.maintenance : 0} Rooms
          </p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="rounded-dr-md border border-dr-border bg-white p-6">
          <div className="flex items-center justify-between mb-3">
            <p className="font-ui text-sm text-dr-ink-light">Cleaning</p>
            <Clock className="w-5 h-5 text-[#A855F7]" />
          </div>
          <p className="font-display text-3xl text-dr-navy tabular-nums">{stats?.rooms.cleaning}</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="rounded-dr-md border border-dr-border bg-white p-6">
          <div className="flex items-center justify-between mb-3">
            <p className="font-ui text-sm text-dr-ink-light">Bookings (30d)</p>
            <CalendarCheck className="w-5 h-5 text-[#22C55E]" />
          </div>
          <p className="font-display text-3xl text-dr-navy tabular-nums">{stats?.bookingsLast30Days}</p>
        </motion.div>
      </div>

      <div>
        <h2 className="font-display text-xl text-dr-navy mb-4">Room Status</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {rooms.map((room, i) => (
            <motion.div key={room.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.03 }} className="rounded-dr-md border border-dr-border bg-white p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="font-display text-lg text-dr-navy">{room.room_number}</span>
                <div className={`w-2 h-2 rounded-full ${
                  room.status === 'available' ? 'bg-[#22C55E]' :
                  room.status === 'occupied' ? 'bg-dr-navy' :
                  room.status === 'cleaning' ? 'bg-[#A855F7]' : 'bg-[#F43F5E]'
                }`} />
              </div>
              <p className="font-ui text-xs text-dr-ink-light mb-2 truncate">{room.categories.name}</p>
              <StatusBadge status={room.status} className="text-[10px] px-2 py-0.5" />
              {room.status === 'cleaning' && room.cleaning_started_at && (
                <p className="font-ui text-xs text-dr-ink-light mt-2">
                  {Math.floor((Date.now() - new Date(room.cleaning_started_at).getTime()) / 60000)}min
                </p>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      <div>
        <h2 className="font-display text-xl text-dr-navy mb-4">Recent Bookings</h2>
        <div className="rounded-dr-md border border-dr-border bg-white overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-dr-border bg-dr-cream-alt">
                  <th className="px-4 py-3 text-left font-ui text-xs font-medium text-dr-ink-light uppercase tracking-wider">Ref</th>
                  <th className="px-4 py-3 text-left font-ui text-xs font-medium text-dr-ink-light uppercase tracking-wider">Guest</th>
                  <th className="px-4 py-3 text-left font-ui text-xs font-medium text-dr-ink-light uppercase tracking-wider">Room</th>
                  <th className="px-4 py-3 text-left font-ui text-xs font-medium text-dr-ink-light uppercase tracking-wider">Status</th>
                  <th className="px-4 py-3 text-left font-ui text-xs font-medium text-dr-ink-light uppercase tracking-wider">Amount</th>
                  <th className="px-4 py-3 text-left font-ui text-xs font-medium text-dr-ink-light uppercase tracking-wider">Action</th>
                </tr>
              </thead>
              <tbody>
                {recentBookings.map((booking, i) => (
                  <motion.tr key={booking.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.03 }} className="border-b border-dr-border last:border-b-0 hover:bg-dr-cream-alt/50 row-enter">
                    <td className="px-4 py-3 font-ui text-sm text-dr-navy font-medium">{booking.booking_ref}</td>
                    <td className="px-4 py-3 font-ui text-sm text-dr-ink">{booking.guests.name}</td>
                    <td className="px-4 py-3 font-ui text-sm text-dr-ink-light">{booking.rooms.room_number}</td>
                    <td className="px-4 py-3"><StatusBadge status={booking.status} /></td>
                    <td className="px-4 py-3 font-ui text-sm text-dr-ink font-medium">{formatPrice(booking.total_amount)}</td>
                    <td className="px-4 py-3">
                      {booking.status === 'confirmed' ? (
                        <Button variant="secondary" size="sm"><CheckCircle className="w-3.5 h-3.5 mr-1" />Check In</Button>
                      ) : booking.status === 'checked_in' ? (
                        <Button variant="secondary" size="sm"><LogOut className="w-3.5 h-3.5 mr-1" />Check Out</Button>
                      ) : (
                        <Button variant="ghost" size="sm">View</Button>
                      )}
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
