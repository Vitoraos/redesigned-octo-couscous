'use client'
import { useState } from 'react'
import { useParams } from 'next/navigation'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { ROOMS, ROOM_CATEGORIES } from '@/lib/mockData'
import { ArrowLeft } from 'lucide-react'

export default function EditRoomPage() {
  const room = ROOMS.find(r=>r.id===useParams().id as string)
  const [form,setForm]=useState({roomNumber:room?.room_number||'',floor:room?.floor||1,categoryId:room?.categories.id||'',status:room?.status||'available'})
  const [saving,setSaving]=useState(false)
  if(!room) return <div className="text-center py-12"><h2 className="font-display text-2xl text-dr-navy mb-4">Room Not Found</h2><Button variant="secondary" onClick={()=>window.location.href='/admin/rooms'}>Back to Rooms</Button></div>
  const handleSubmit=async(e:React.FormEvent)=>{e.preventDefault();setSaving(true);await new Promise(r=>setTimeout(r,800));setSaving(false);window.location.href='/admin/rooms'}
  return <div className="max-w-2xl mx-auto">
    <div className="mb-8"><a href="/admin/rooms" className="inline-flex items-center gap-2 font-ui text-sm text-dr-ink-light hover:text-dr-navy transition-colors mb-4"><ArrowLeft className="w-4 h-4"/>Back to Rooms</a><h1 className="font-display text-2xl text-dr-navy">Edit Room {room.room_number}</h1></div>
    <form onSubmit={handleSubmit} className="space-y-6 rounded-dr-md border border-dr-border bg-white p-6 sm:p-8">
      <Input label="Room Number" value={form.roomNumber} onChange={e=>setForm(p=>({...p,roomNumber:e.target.value}))} required/>
      <Input label="Floor" type="number" min={1} max={10} value={form.floor} onChange={e=>setForm(p=>({...p,floor:parseInt(e.target.value)||1}))} required/>
      <div className="flex flex-col gap-1.5"><label className="font-ui font-medium text-sm text-dr-ink-light">Room Category</label><select value={form.categoryId} onChange={e=>setForm(p=>({...p,categoryId:e.target.value}))} className="h-12 px-4 bg-white border border-dr-border rounded-dr-sm font-ui text-base focus:outline-none focus:ring-2 focus:ring-dr-gold">{ROOM_CATEGORIES.map(c=><option key={c.id} value={c.id}>{c.name} — ₦{c.price_per_night.toLocaleString('en-NG')}/night</option>)}</select></div>
      <div className="flex flex-col gap-1.5"><label className="font-ui font-medium text-sm text-dr-ink-light">Status</label><select value={form.status} onChange={e=>setForm(p=>({...p,status:e.target.value as any}))} className="h-12 px-4 bg-white border border-dr-border rounded-dr-sm font-ui text-base focus:outline-none focus:ring-2 focus:ring-dr-gold"><option value="available">Available</option><option value="occupied">Occupied</option><option value="cleaning">Cleaning</option><option value="maintenance">Maintenance</option></select></div>
      <div className="flex gap-3 pt-4"><Button type="submit" variant="primary" isLoading={saving}>Save Changes</Button><Button type="button" variant="ghost" onClick={()=>window.location.href='/admin/rooms'}>Cancel</Button></div>
    </form>
  </div>
}
