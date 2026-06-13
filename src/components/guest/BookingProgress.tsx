'use client'
import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
export function BookingProgress({ currentStep }: { currentStep: number }) {
  const steps = [{label:'Room Details',n:1},{label:'Guest Information',n:2},{label:'Payment',n:3}]
  return <div className="w-full max-w-md mx-auto"><div className="flex items-center justify-between">{steps.map((s,i)=>{const done=currentStep>s.n,act=currentStep===s.n;return <div key={s.n} className="flex items-center flex-1 last:flex-none"><div className="flex flex-col items-center gap-1.5"><motion.div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${done?'bg-dr-gold text-dr-navy-deep':act?'bg-dr-navy text-dr-cream ring-4 ring-dr-gold/20':'border-2 border-dr-border text-dr-ink-light'}`} animate={act?{scale:[1,1.05,1]}:{}} transition={{duration:2,repeat:Infinity}}>{done?<Check className="w-4 h-4"/>:s.n}</motion.div><span className={`text-xs font-ui whitespace-nowrap ${act?'text-dr-navy font-medium':'text-dr-ink-light'}`}>{s.label}</span></div>{i<steps.length-1&&<div className="flex-1 h-0.5 bg-dr-border mx-3 relative -mt-5"><motion.div className="absolute inset-y-0 left-0 bg-dr-gold" initial={{width:'0%'}} animate={{width:done?'100%':'0%'}} transition={{duration:0.4,ease:[0.16,1,0.3,1]}}/></div>}</div>})}</div></div>
}
