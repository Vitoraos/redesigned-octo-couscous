'use client'
import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { Button } from '@/components/ui/Button'
import { ROOMS } from '@/lib/mockData'
import { formatPrice } from '@/lib/utils'
import { Plus, Pencil, Trash2 } from 'lucide-react'
import type { RoomStatus } from '@/types/api'

const filters: {label:string;value:RoomStatus|'all'}[] = [{label:'All',value:'all'},{label:'Available',value:'available'},{label:'Occupied',value:'occupied'},{label:'Cleaning',value:'cleaning'},{label:'Maintenance',value:'maintenance'}]

export default function RoomsPage() {
  const [af,setAf]=useState<RoomStatus|'all'>('all')
  const [rooms,setRooms]=useState(ROOMS)
  const fr=useMemo(()=>af==='all'?rooms:rooms.filter(r=>r.status===af),[af,rooms])
  const us=(id:string,ns:RoomStatus)=>setRooms(p=>p.map(r=>r.id===id?{...r,status:ns}:r))
  return <div className="space-y-6">
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"><h1 className="font-display text-2xl text-dr-navy">Rooms</h1><Button variant="primary" size="sm" onClick={()=>window.location.href='/admin/rooms/new'}><Plus className="w-4 h-4 mr-2"/>Add Room</Button></div>
    <div className="flex flex-wrap gap-2">{filters.map(f=><button key={f.value} onClick={()=>setAf(f.value)} className={`px-4 py-2 rounded-dr-pill text-sm font-ui font-medium transition-all ${af===f.value?'bg-dr-navy text-dr-cream':'bg-white border border-dr-border text-dr-ink-light hover:bg-dr-cream-alt'}`}>{f.label}</button>)}</div>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">{fr.map((r,i)=><motion.div key={r.id} initial={{opacity:0}} animate={{opacity:1}} transition={{delay:i*0.03}} className="rounded-dr-md border border-dr-border bg-white p-5">
      <div className="flex items-start justify-between mb-4"><div><h3 className="font-display text-2xl text-dr-navy">{r.room_number}</h3><p className="font-ui text-xs text-dr-ink-light">Floor {r.floor}</p></div><StatusBadge status={r.status}/></div>
      <p className="font-ui text-sm text-dr-ink font-medium mb-1">{r.categories.name}</p>
      <p className="font-display text-lg text-dr-gold mb-4">{formatPrice(r.categories.price_per_night)}<span className="text-sm text-dr-ink-light font-ui ml-1">/ night</span></p>
      {r.status==='cleaning'&&r.cleaning_started_at&&<div className="rounded-dr-sm p-3 mb-3 bg-[#FAF5FF]"><p className="font-ui text-xs text-[#7E22CE]">Cleaning for {Math.floor((Date.now()-new Date(r.cleaning_started_at).getTime())/60000)}min</p></div>}
      <div className="flex gap-2 mt-4 pt-4 border-t border-dr-border"><Button variant="ghost" size="sm" className="flex-1" onClick={()=>window.location.href=`/admin/rooms/${r.id}/edit`}><Pencil className="w-3.5 h-3.5 mr-1"/>Edit</Button>{r.status==='cleaning'&&<Button variant="secondary" size="sm" className="flex-1" onClick={()=>us(r.id,'available')}>Mark Available</Button>}<Button variant="danger" size="sm"><Trash2 className="w-3.5 h-3.5"/></Button></div>
    </motion.div>)}</div>
  </div>
}
