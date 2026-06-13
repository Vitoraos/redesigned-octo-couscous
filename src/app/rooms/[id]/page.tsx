'use client'
import { useParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { ROOMS } from '@/lib/mockData'
import { formatPrice } from '@/lib/utils'
import { ArrowLeft, Wifi, Car, Coffee, Shield, Phone } from 'lucide-react'

export default function RoomDetailPage() {
  const roomId = useParams().id as string
  const room = ROOMS.find(r=>r.id===roomId)
  if(!room) return <div className="min-h-screen bg-surface flex items-center justify-center px-4"><div className="text-center"><h1 className="font-display text-3xl text-dr-ink mb-4">Room Not Found</h1><Button variant="secondary" onClick={()=>window.location.href='/rooms'}>Browse All Rooms</Button></div></div>
  const isAvail = room.status==='available'
  return <main className="min-h-screen bg-surface">
    <nav className="sticky top-0 z-40 bg-dr-cream/90 backdrop-blur-sm border-b border-dr-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <a href="/" className="font-display text-xl text-dr-navy">Diamond Residence</a>
        <a href="/rooms" className="font-ui text-sm text-dr-ink-light hover:text-dr-navy transition-colors flex items-center gap-1"><ArrowLeft className="w-4 h-4"/>Back to Rooms</a>
      </div>
    </nav>
    <section className="relative w-full aspect-[16/9] sm:aspect-[21/9] bg-dr-navy-deep overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <svg width="100%" height="100%"><defs><pattern id={`dg-${room.id}`} width="30" height="30" patternUnits="userSpaceOnUse"><path d="M 30 0 L 0 0 0 30" fill="none" stroke="#D4AF37" strokeWidth="0.4"/></pattern></defs><rect width="100%" height="100%" fill={`url(#dg-${room.id})`}/></svg>
      </div>
      <div className="absolute inset-0 room-image-overlay"/>
      <div className="absolute bottom-6 sm:bottom-10 left-4 sm:left-8 lg:left-16">
        <StatusBadge status={room.status} className="mb-3"/>
        <motion.h1 className="font-display text-dr-cream" style={{fontSize:'clamp(2rem,4vw,3.5rem)',lineHeight:'1.1'}} initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:0.5,ease:[0.16,1,0.3,1]}}>{room.categories.name}</motion.h1>
      </div>
    </section>
    <section className="py-10 sm:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-16">
          <motion.div className="lg:col-span-2 space-y-8" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.2,duration:0.4}}>
            <div><div className="flex items-center gap-3 mb-4"><span className="font-ui text-sm text-dr-ink-light">Room {room.room_number}</span><span className="text-dr-border">·</span><span className="font-ui text-sm text-dr-ink-light">Floor {room.floor}</span></div>
            <p className="font-ui text-lg text-dr-ink-light leading-relaxed">{room.categories.description}. Experience the perfect blend of comfort and sophistication in this meticulously appointed space. Every detail has been carefully curated to ensure a memorable stay.</p></div>
            <div><h3 className="font-ui font-medium text-lg text-dr-ink mb-4">Amenities</h3><div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {[{i:Wifi,l:'High-Speed WiFi'},{i:Car,l:'Secure Parking'},{i:Coffee,l:'Complimentary Breakfast'},{i:Shield,l:'24/7 Security'},{i:Phone,l:'Room Service'},{i:Coffee,l:'Premium Linens'}].map((a,idx)=><div key={idx} className="flex items-center gap-3 p-3 rounded-dr-md bg-dr-cream-alt"><a.i className="w-5 h-5 text-dr-navy"/><span className="font-ui text-sm text-dr-ink-light">{a.l}</span></div>)}
            </div></div>
          </motion.div>
          <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.3,duration:0.4}}>
            <div className="sticky top-24 rounded-dr-lg border border-dr-border bg-white p-6 booking-summary-shadow">
              <div className="mb-6"><p className="font-ui text-sm text-dr-ink-light mb-1">Price per night</p><p className="font-display text-3xl text-dr-gold">{formatPrice(room.categories.price_per_night)}</p></div>
              <div className="space-y-4 mb-6 pt-4 border-t border-dr-border">
                <div className="flex justify-between font-ui text-sm"><span className="text-dr-ink-light">Room Type</span><span className="text-dr-ink font-medium">{room.categories.name}</span></div>
                <div className="flex justify-between font-ui text-sm"><span className="text-dr-ink-light">Room Number</span><span className="text-dr-ink font-medium">{room.room_number}</span></div>
                <div className="flex justify-between font-ui text-sm"><span className="text-dr-ink-light">Floor</span><span className="text-dr-ink font-medium">{room.floor}</span></div>
              </div>
              <Button variant="primary" size="lg" className="w-full" disabled={!isAvail} onClick={()=>window.location.href=`/book/${room.id}`}>{isAvail?'Book Your Stay':'Room Unavailable'}</Button>
              {!isAvail&&<p className="mt-3 text-center font-ui text-xs text-dr-ink-light">This room is currently {room.status}. Please check other rooms.</p>}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  </main>
}
