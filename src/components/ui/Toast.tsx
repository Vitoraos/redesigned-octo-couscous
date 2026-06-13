'use client'
import { useState, useEffect, useCallback, createContext, useContext } from 'react'
import { cn } from '@/lib/utils'
import { X } from 'lucide-react'
type ToastType = 'success' | 'error' | 'warning' | 'info'
interface Toast { id: string; type: ToastType; message: string }
interface ToastCtx { toast: (type: ToastType, message: string) => void }
const ToastContext = createContext<ToastCtx|undefined>(undefined)
const TS: Record<ToastType, {border:string;bg:string;text:string}> = {
  success:{border:'#22C55E',bg:'#F0FDF4',text:'#166534'},
  error:{border:'#F43F5E',bg:'#FFF1F2',text:'#9F1239'},
  warning:{border:'#D4AF37',bg:'#FEFCE8',text:'#854D0E'},
  info:{border:'#0A2463',bg:'#EFF6FF',text:'#1E40AF'},
}
export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([])
  const toast = useCallback((type: ToastType, message: string) => {
    const id = Math.random().toString(36).substring(2,9)
    setToasts(p => [...p.slice(-2), {id, type, message}])
  }, [])
  const dismiss = useCallback((id: string) => setToasts(p => p.filter(t => t.id !== id)), [])
  return (
    <ToastContext.Provider value={{toast}}>
      {children}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 sm:bottom-6 sm:right-6">
        {toasts.map(t => <ToastItem key={t.id} toast={t} onDismiss={dismiss} />)}
      </div>
    </ToastContext.Provider>
  )
}
function ToastItem({ toast: t, onDismiss }: { toast: Toast; onDismiss: (id: string) => void }) {
  const s = TS[t.type]
  useEffect(() => { const tm = setTimeout(() => onDismiss(t.id), t.type==='error'?6000:4000); return () => clearTimeout(tm) }, [t.id, t.type, onDismiss])
  return <div className="toast-slide-in flex items-start gap-3 px-4 py-3 rounded-dr-md border-l-4 min-w-[280px] max-w-[400px] shadow-sm" style={{backgroundColor:s.bg, borderLeftColor:s.border, color:s.text}}>
    <p className="flex-1 text-sm font-ui font-medium">{t.message}</p>
    <button onClick={() => onDismiss(t.id)} className="p-0.5 hover:opacity-70 transition-opacity" aria-label="Dismiss"><X className="w-4 h-4"/></button>
  </div>
}
export function useToast() { const c = useContext(ToastContext); if(!c) throw new Error('useToast must be in ToastProvider'); return c }
