'use client'
import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import type { AdminRole } from '@/types/api'
import { LayoutDashboard, CalendarCheck, BedDouble, CreditCard, Receipt, Users, Menu, X, ChevronRight } from 'lucide-react'

interface AdminUser { name: string; email: string; role: AdminRole }

function useAuth() {
  const [user, setUser] = useState<AdminUser|null>(null)
  const [loading, setLoading] = useState(true)
  useEffect(()=>{
    if(window.location.pathname==='/admin/login'){setLoading(false);return}
    const s = sessionStorage.getItem('admin_user')
    if(s){setUser(JSON.parse(s))}else{
      const mu = {name:'James Administrator',email:'owner@diamondresidence.com',role:'owner' as AdminRole}
      sessionStorage.setItem('admin_user',JSON.stringify(mu));setUser(mu)
    }
    setLoading(false)
  },[])
  const logout = ()=>{sessionStorage.removeItem('admin_user');setUser(null);window.location.href='/admin/login'}
  return {user,loading,logout}
}

const RA: Record<string,AdminRole[]> = {'/admin/dashboard':['owner','manager'],'/admin/payments':['owner','manager'],'/admin/users':['owner']}
const NI = [
  {icon:LayoutDashboard,label:'Dashboard',href:'/admin/dashboard',roles:['owner','manager','front_desk'] as AdminRole[]},
  {icon:CalendarCheck,label:'Bookings',href:'/admin/bookings',roles:['owner','manager','front_desk']},
  {icon:BedDouble,label:'Rooms',href:'/admin/rooms',roles:['owner','manager','front_desk']},
  {icon:CreditCard,label:'Payments',href:'/admin/payments',roles:['owner','manager']},
  {icon:Receipt,label:'Receipts',href:'/admin/receipts',roles:['owner','manager','front_desk']},
  {icon:Users,label:'Staff',href:'/admin/users',roles:['owner']},
]

export default function AdminLayout({children}:{children:React.ReactNode}){
  const {user,loading,logout}=useAuth()
  const pathname=usePathname()
  const [sbOpen,setSbOpen]=useState(false)
  useEffect(()=>{if(!loading&&!user&&pathname!=='/admin/login')window.location.href='/admin/login'},[user,loading,pathname])
  if(loading) return <div className="min-h-screen bg-dr-cream flex items-center justify-center"><div className="shimmer w-32 h-8 rounded"/></div>
  if(pathname==='/admin/login') return <>{children}</>
  if(!user) return null
  const rr = RA[pathname]
  if(rr&&!rr.includes(user.role)) return <div className="min-h-screen bg-dr-cream flex items-center justify-center px-4"><div className="text-center max-w-md"><h1 className="font-display text-3xl text-dr-navy mb-4">Access Restricted</h1><p className="font-ui text-dr-ink-light mb-6">You don&apos;t have permission to access this page.</p><a href="/admin/dashboard" className="inline-flex items-center gap-2 font-ui text-sm text-dr-navy hover:text-dr-gold transition-colors"><ChevronRight className="w-4 h-4 rotate-180"/>Back to Dashboard</a></div></div>
  const fn = NI.filter(i=>i.roles.includes(user.role))
  return <div className="min-h-screen bg-dr-cream">
    <header className="fixed top-0 left-0 right-0 z-30 h-16 bg-white border-b border-dr-border flex items-center justify-between px-4 sm:px-6 lg:px-8">
      <div className="flex items-center gap-4">
        <button onClick={()=>setSbOpen(!sbOpen)} className="lg:hidden p-2 hover:bg-dr-cream-alt rounded-dr-sm transition-colors">{sbOpen?<X className="w-5 h-5"/>:<Menu className="w-5 h-5"/>}</button>
        <a href="/admin/dashboard" className="font-display text-xl text-dr-navy">Diamond Residence</a>
      </div>
      <div className="flex items-center gap-4">
        <span className={cn('hidden sm:inline-flex px-3 py-1 rounded-dr-pill text-xs font-medium font-ui',user.role==='owner'&&'bg-dr-navy text-dr-cream',user.role==='manager'&&'bg-[#EFF6FF] text-[#1E40AF]',user.role==='front_desk'&&'bg-[#FAF5FF] text-[#7E22CE]')}>{user.role.replace('_',' ')}</span>
        <div className="flex items-center gap-3"><div className="w-8 h-8 rounded-full bg-dr-navy-deep flex items-center justify-center"><span className="font-ui text-xs font-medium text-dr-cream">{user.name.charAt(0)}</span></div><div className="hidden sm:block"><p className="font-ui text-sm font-medium text-dr-ink">{user.name}</p></div></div>
      </div>
    </header>
    <aside className={cn('fixed top-16 left-0 bottom-0 z-20 w-60 bg-white border-r border-dr-border transition-transform duration-300 lg:translate-x-0',!sbOpen&&'-translate-x-60 lg:translate-x-0',sbOpen&&'translate-x-0')}>
      <nav className="p-4 space-y-1">
        {fn.map(item=>{const a=pathname===item.href||pathname.startsWith(`${item.href}/`);return <a key={item.href} href={item.href} className={cn('flex items-center gap-3 px-4 py-3 rounded-dr-sm font-ui text-sm transition-all',a?'bg-dr-cream-alt text-dr-navy font-medium border-l-[3px] border-dr-gold':'text-dr-ink-light hover:bg-dr-cream-alt hover:text-dr-navy')} onClick={()=>setSbOpen(false)}><item.icon className="w-5 h-5"/>{item.label}</a>})}
      </nav>
      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-dr-border">
        <button onClick={logout} className="w-full flex items-center gap-3 px-4 py-3 rounded-dr-sm font-ui text-sm text-dr-ink-light hover:bg-[#FEF2F2] hover:text-[#991B1B] transition-all"><X className="w-5 h-5"/>Sign Out</button>
      </div>
    </aside>
    {sbOpen&&<div className="fixed inset-0 z-10 bg-dr-navy-deep/40 lg:hidden" onClick={()=>setSbOpen(false)}/>}
    <main className="lg:ml-60 pt-16 min-h-screen"><div className="p-4 sm:p-6 lg:p-8">{children}</div></main>
  </div>
}
