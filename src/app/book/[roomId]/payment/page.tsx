'use client'
import { useState, useEffect, useRef } from 'react'
import { useParams, useSearchParams } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { BookingProgress } from '@/components/guest/BookingProgress'
import { ROOMS } from '@/lib/mockData'
import { formatPrice } from '@/lib/utils'
import { Check, Copy, CheckCircle, AlertCircle, Clock } from 'lucide-react'

export default function PaymentPage() {
  const roomId = useParams().roomId as string
  const sp = useSearchParams()
  const room = ROOMS.find(r=>r.id===roomId)
  const guestName = sp.get('name')||'Guest'
  const numNights = parseInt(sp.get('nights')||'1')
  const [payStatus, setPayStatus] = useState<'pending'|'confirmed'|'cancelled'>('pending')
  const [copied, setCopied] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const ivRef = useRef<NodeJS.Timeout|null>(null)
  const total = room?room.categories.price_per_night*numNights:0
  const bRef = `HTL-20260613-${Math.random().toString(36).substring(2,6).toUpperCase()}`
  useEffect(()=>{
    ivRef.current = setInterval(()=>{setElapsed(p=>{const n=p+1;if(n>=8){setPayStatus('confirmed');if(ivRef.current)clearInterval(ivRef.current)}return n})},1000)
    return ()=>{if(ivRef.current)clearInterval(ivRef.current)}
  },[])
  const copy = ()=>{navigator.clipboard.writeText('1234567890');setCopied(true);setTimeout(()=>setCopied(false),2000)}
  if(!room) return <div className="min-h-screen bg-surface flex items-center justify-center"><Button variant="secondary" onClick={()=>window.location.href='/rooms'}>Browse All Rooms</Button></div>
  return <main className="min-h-screen bg-surface">
    <nav className="sticky top-0 z-40 bg-dr-cream/90 backdrop-blur-sm border-b border-dr-border"><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between"><a href="/" className="font-display text-xl text-dr-navy">Diamond Residence</a></div></nav>
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <BookingProgress currentStep={3}/>
      <AnimatePresence mode="wait">
        {payStatus==='pending'&&<motion.div key="p" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="mt-10 sm:mt-12 space-y-8">
          <div className="rounded-dr-lg border border-dr-border bg-white p-6 sm:p-8 text-center">
            <p className="font-display text-dr-gold text-lg mb-4">Your Reservation is Held</p>
            <p className="font-ui text-sm text-dr-ink-light mb-1">Booking Ref: <span className="font-medium text-dr-ink">{bRef}</span></p>
            <p className="font-ui text-sm text-dr-ink-light mb-6">Room: {room.room_number} · {room.categories.name} · {numNights} {numNights===1?'night':'nights'}</p>
            <p className="font-display text-4xl text-dr-gold">{formatPrice(total)}</p>
          </div>
          <div className="rounded-dr-lg border border-dr-border bg-white p-6 sm:p-8">
            <h3 className="font-ui font-medium text-lg text-dr-ink mb-4">Pay via Bank Transfer</h3>
            <div className="space-y-4">
              <div className="flex justify-between font-ui text-sm"><span className="text-dr-ink-light">Bank</span><span className="text-dr-ink font-medium">Wema Bank</span></div>
              <div className="flex justify-between items-center font-ui text-sm"><span className="text-dr-ink-light">Account Number</span><button onClick={copy} className="flex items-center gap-2 text-dr-navy font-medium hover:text-dr-gold transition-colors">1234567890{copied?<Check className="w-4 h-4 text-green-600"/>:<Copy className="w-4 h-4"/>}</button></div>
              <div className="flex justify-between font-ui text-sm"><span className="text-dr-ink-light">Account Name</span><span className="text-dr-ink font-medium">Hotel Booking {bRef.slice(0,12)}</span></div>
            </div>
          </div>
          <div className="rounded-dr-lg border border-dr-border bg-white p-6 sm:p-8 text-center">
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="flex flex-col items-center"><div className="w-8 h-8 rounded-full bg-dr-gold text-dr-navy-deep flex items-center justify-center"><Check className="w-4 h-4"/></div><span className="font-ui text-xs text-dr-ink-light mt-1">Booking</span></div>
              <div className="w-16 h-0.5 bg-dr-gold -mt-5"/>
              <div className="flex flex-col items-center"><div className="w-8 h-8 rounded-full bg-dr-gold text-dr-navy-deep flex items-center justify-center badge-pulse"><Clock className="w-4 h-4"/></div><span className="font-ui text-xs text-dr-ink-light mt-1">Payment</span></div>
              <div className="w-16 h-0.5 bg-dr-border -mt-5"/>
              <div className="flex flex-col items-center"><div className="w-8 h-8 rounded-full border-2 border-dr-border text-dr-ink-light flex items-center justify-center"><Check className="w-4 h-4"/></div><span className="font-ui text-xs text-dr-ink-light mt-1">Confirmed</span></div>
            </div>
            <p className="font-ui text-sm text-dr-ink-light">Waiting for payment confirmation...</p>
            <p className="font-ui text-xs text-dr-ink-light/60 mt-2">We&apos;ll update this page automatically. Check your SMS or email in 60s.</p>
          </div>
        </motion.div>}
        {payStatus==='confirmed'&&<motion.div key="c" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="mt-10 sm:mt-12 text-center space-y-8">
          <motion.div initial={{scale:0}} animate={{scale:1}} transition={{type:'spring',duration:0.6}} className="w-20 h-20 rounded-full bg-[#F0FDF4] flex items-center justify-center mx-auto"><CheckCircle className="w-10 h-10 text-[#22C55E]"/></motion.div>
          <div><motion.h2 initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:0.2}} className="font-display text-3xl text-dr-navy mb-3">Welcome to Diamond Residence.</motion.h2><motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.3}} className="font-ui text-dr-ink-light">Your booking <span className="font-medium text-dr-ink">{bRef}</span> has been confirmed.</motion.p></div>
          <motion.div initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:0.4}} className="rounded-dr-lg border border-dr-border bg-white p-6 max-w-md mx-auto">
            <div className="space-y-3 text-left">
              <div className="flex justify-between font-ui text-sm"><span className="text-dr-ink-light">Guest</span><span className="text-dr-ink font-medium">{guestName}</span></div>
              <div className="flex justify-between font-ui text-sm"><span className="text-dr-ink-light">Room</span><span className="text-dr-ink font-medium">{room.room_number} · {room.categories.name}</span></div>
              <div className="flex justify-between font-ui text-sm"><span className="text-dr-ink-light">Amount Paid</span><span className="font-display text-dr-gold">{formatPrice(total)}</span></div>
            </div>
          </motion.div>
          <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.5}}><Button variant="primary" size="lg" onClick={()=>window.location.href=`/booking/${bRef}`}>View Your Booking</Button></motion.div>
        </motion.div>}
        {payStatus==='cancelled'&&<motion.div key="x" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="mt-10 sm:mt-12 text-center space-y-8">
          <div className="w-20 h-20 rounded-full bg-[#FEF2F2] flex items-center justify-center mx-auto"><AlertCircle className="w-10 h-10 text-[#991B1B]"/></div>
          <div><h2 className="font-display text-2xl text-dr-ink mb-3">Reservation Expired</h2><p className="font-ui text-dr-ink-light">Your reservation has expired. Rooms are held for 24 hours from booking.</p></div>
          <Button variant="secondary" size="lg" onClick={()=>window.location.href='/rooms'}>Book Again</Button>
        </motion.div>}
      </AnimatePresence>
    </div>
  </main>
}
