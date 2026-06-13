'use client'
import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { ADMIN_USERS } from '@/lib/mockData'
import { Plus, Shield, UserCheck, User } from 'lucide-react'
import type { AdminRole } from '@/types/api'

export default function UsersPage() {
  const [users]=useState(ADMIN_USERS)
  const gi=(r:AdminRole)=>{switch(r){case'owner':return<Shield className="w-4 h-4 text-dr-gold"/>;case'manager':return<UserCheck className="w-4 h-4 text-dr-navy"/>;case'front_desk':return<User className="w-4 h-4 text-[#7E22CE]"/>}}
  const gs=(r:AdminRole)=>{switch(r){case'owner':return'bg-dr-navy text-dr-cream';case'manager':return'bg-[#EFF6FF] text-[#1E40AF]';case'front_desk':return'bg-[#FAF5FF] text-[#7E22CE]'}}
  return <div className="space-y-6">
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"><div><h1 className="font-display text-2xl text-dr-navy">Staff Management</h1><p className="font-ui text-sm text-dr-ink-light mt-1">Manage staff accounts and permissions</p></div><Button variant="primary" size="sm"><Plus className="w-4 h-4 mr-2"/>Add Staff</Button></div>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">{users.map(u=><div key={u.id} className="rounded-dr-md border border-dr-border bg-white p-5">
      <div className="flex items-start justify-between mb-4"><div className="w-12 h-12 rounded-full bg-dr-cream-alt flex items-center justify-center"><span className="font-display text-lg text-dr-navy">{u.fullName.charAt(0)}</span></div><span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-dr-pill text-xs font-medium font-ui ${gs(u.role)}`}>{gi(u.role)}{u.role.replace('_',' ')}</span></div>
      <h3 className="font-ui font-medium text-dr-ink mb-1">{u.fullName}</h3><p className="font-ui text-sm text-dr-ink-light mb-4">{u.email}</p>
      <div className="flex items-center justify-between pt-4 border-t border-dr-border"><span className={`font-ui text-xs font-medium ${u.isActive?'text-[#166534]':'text-[#991B1B]'}`}>{u.isActive?'● Active':'● Inactive'}</span><Button variant="ghost" size="sm">Edit</Button></div>
    </div>)}</div>
    <div className="rounded-dr-md border border-dr-border bg-white p-6"><h3 className="font-ui font-medium text-dr-ink mb-4">Permission Overview</h3><div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div className="space-y-2"><div className="flex items-center gap-2"><Shield className="w-4 h-4 text-dr-gold"/><span className="font-ui text-sm font-medium text-dr-ink">Owner</span></div><p className="font-ui text-xs text-dr-ink-light pl-6">Full access to all features including staff management and financial data.</p></div>
      <div className="space-y-2"><div className="flex items-center gap-2"><UserCheck className="w-4 h-4 text-dr-navy"/><span className="font-ui text-sm font-medium text-dr-ink">Manager</span></div><p className="font-ui text-xs text-dr-ink-light pl-6">Can manage rooms, bookings, payments, and receipts. Cannot manage staff.</p></div>
      <div className="space-y-2"><div className="flex items-center gap-2"><User className="w-4 h-4 text-[#7E22CE]"/><span className="font-ui text-sm font-medium text-dr-ink">Front Desk</span></div><p className="font-ui text-xs text-dr-ink-light pl-6">Can view and manage bookings and room status. Cannot cancel bookings or view payments.</p></div>
    </div></div>
  </div>
}
