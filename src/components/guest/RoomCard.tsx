'use client'
import { motion } from 'framer-motion'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { Button } from '@/components/ui/Button'
import type { Room } from '@/types/api'
import { formatPrice } from '@/lib/utils'

export function RoomCard({ room, index=0 }: { room: Room; index?: number }) {
  return (
    <motion.div initial={{ clipPath: 'inset(100% 0 0 0)' }} animate={{ clipPath: 'inset(0% 0 0 0)' }} transition={{ duration: 0.5, ease: [0.16,1,0.3,1], delay: index*0.08 }} className="group rounded-dr-md overflow-hidden border border-dr-border bg-surface-raised">
      <a href={`/rooms/${room.id}`} className="block relative aspect-[3/2] overflow-hidden">
        <div className="absolute inset-0 bg-dr-cream-alt" />
        <div className="absolute inset-0 opacity-30">
          <svg width="100%" height="100%"><defs><pattern id={`g-${room.id}`} width="20" height="20" patternUnits="userSpaceOnUse"><path d="M 20 0 L 0 0 0 20" fill="none" stroke="#0A2463" strokeWidth="0.5"/></pattern></defs><rect width="100%" height="100%" fill={`url(#g-${room.id})`} /></svg>
        </div>
        <div className="absolute inset-0 room-image-overlay" />
        <div className="absolute top-3 right-3"><StatusBadge status={room.status} /></div>
        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="font-display text-xl text-dr-cream group-hover:text-dr-gold transition-colors duration-200">{room.categories.name}</h3>
        </div>
      </a>
      <div className="p-4 space-y-3">
        <div className="flex items-center gap-2 text-sm text-dr-ink-light font-ui"><span>Floor {room.floor}</span><span>·</span><span>Room {room.room_number}</span></div>
        <p className="text-sm text-dr-ink-light font-ui line-clamp-2">{room.categories.description}</p>
        <div className="flex items-center justify-between pt-1">
          <span className="font-display text-lg text-dr-gold">{formatPrice(room.categories.price_per_night)}<span className="text-sm text-dr-ink-light font-ui ml-1">/ night</span></span>
          <Button variant="primary" size="sm" onClick={() => window.location.href=`/rooms/${room.id}`}>View Room</Button>
        </div>
      </div>
    </motion.div>
  )
}
