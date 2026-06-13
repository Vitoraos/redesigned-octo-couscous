'use client'
import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { RoomCard } from '@/components/guest/RoomCard'
import { RoomCardSkeleton } from '@/components/ui/Skeleton'
import { ROOMS } from '@/lib/mockData'
import type { RoomStatus } from '@/types/api'

const filters: {label:string;value:RoomStatus|'all'}[] = [
  {label:'All Rooms',value:'all'},{label:'Available',value:'available'},{label:'Occupied',value:'occupied'},{label:'Cleaning',value:'cleaning'}
]

export default function RoomsPage() {
  const [activeFilter, setActiveFilter] = useState<RoomStatus|'all'>('all')
  const [isLoading] = useState(false)
  const filtered = useMemo(() => activeFilter==='all'?ROOMS:ROOMS.filter(r=>r.status===activeFilter),[activeFilter])
  return <main className="min-h-screen bg-surface">
    <nav className="sticky top-0 z-40 bg-dr-cream/90 backdrop-blur-sm border-b border-dr-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <a href="/" className="font-display text-xl text-dr-navy">Diamond Residence</a>
        <div className="flex items-center gap-4"><a href="/" className="font-ui text-sm text-dr-ink-light hover:text-dr-navy transition-colors">Home</a><span className="font-ui text-sm text-dr-ink-light">Rooms</span></div>
      </div>
    </nav>
    <section className="pt-12 sm:pt-16 pb-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{duration:0.4}}>
          <p className="font-ui text-xs tracking-[0.08em] uppercase text-dr-gold mb-3">Our Collection</p>
          <h1 className="font-display text-dr-ink" style={{fontSize:'clamp(2.25rem,4vw,3.5rem)',lineHeight:'1.1'}}>Choose Your Residence</h1>
        </motion.div>
        <div className="flex flex-wrap gap-2 mt-8">{filters.map(f=><button key={f.value} onClick={()=>setActiveFilter(f.value)} className={`px-4 py-2 rounded-dr-pill text-sm font-ui font-medium transition-all ${activeFilter===f.value?'bg-dr-navy text-dr-cream':'bg-dr-cream-alt text-dr-ink-light hover:bg-dr-border'}`}>{f.label}{f.value!=='all'&&<span className="ml-2 text-xs opacity-60">{ROOMS.filter(r=>r.status===f.value).length}</span>}</button>)}</div>
      </div>
    </section>
    <section className="pb-20 sm:pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {isLoading?<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">{[1,2,3].map(i=><RoomCardSkeleton key={i}/>)}</div>:
        filtered.length===0?<div className="flex flex-col items-center justify-center py-24 px-4 text-center bg-dr-navy-deep rounded-dr-lg">
          <svg className="w-24 h-24 mb-6 text-dr-gold/30" viewBox="0 0 96 96" fill="none"><path d="M16 80V36L48 16L80 36V80H56V56H40V80H16Z" stroke="currentColor" strokeWidth="2"/></svg>
          <h3 className="font-display text-2xl text-dr-cream mb-3">All our residences are currently occupied.</h3>
          <a href="/" className="font-ui text-sm text-dr-gold hover:text-dr-gold-muted transition-colors">Return to homepage</a>
        </div>:
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">{filtered.map((r,i)=><RoomCard key={r.id} room={r} index={i}/>)}</div>}
      </div>
    </section>
  </main>
}
