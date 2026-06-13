'use client'
import { motion } from 'framer-motion'
import { RoomCard } from '@/components/guest/RoomCard'
import { Button } from '@/components/ui/Button'
import { ROOMS } from '@/lib/mockData'
import { ArrowRight } from 'lucide-react'

const previewRooms = ROOMS.filter(r => r.categories.name === 'The Sapphire Suite' || r.categories.name === 'The Gold Standard' || r.categories.name === 'The Pearl Room').slice(0,3)

export default function HomePage() {
  return <main className="min-h-screen">
    <nav className="fixed top-0 left-0 right-0 z-40 bg-dr-cream/90 backdrop-blur-sm border-b border-dr-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <a href="/" className="font-display text-xl text-dr-navy">Diamond Residence</a>
        <div className="hidden sm:flex items-center gap-8">
          <a href="/rooms" className="font-ui text-sm text-dr-ink-light hover:text-dr-navy transition-colors">Rooms</a>
          <a href="/rooms" className="font-ui text-sm text-dr-ink-light hover:text-dr-navy transition-colors">About</a>
          <Button variant="primary" size="sm" onClick={()=>window.location.href='/rooms'}>Book Your Stay</Button>
        </div>
      </div>
    </nav>
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-dr-navy-deep">
        <div className="absolute inset-0 opacity-20">
          <svg width="100%" height="100%"><defs><pattern id="hp" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M 40 0 L 0 0 0 40" fill="none" stroke="#D4AF37" strokeWidth="0.3"/></pattern></defs><rect width="100%" height="100%" fill="url(#hp)"/></svg>
        </div>
        <div className="absolute inset-0" style={{background:'linear-gradient(to bottom,rgba(5,22,56,0.2),rgba(5,22,56,0.7))'}}/>
      </div>
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto pt-20">
        <h1 className="font-display text-dr-cream mb-6" style={{fontSize:'clamp(3rem,6vw,5.5rem)',lineHeight:'1.1',letterSpacing:'-0.02em'}}>
          {['Experience','Quiet','Luxury'].map((w,i)=><motion.span key={i} className="inline-block mr-[0.3em]" initial={{clipPath:'inset(100% 0 0 0)',y:12,opacity:0}} animate={{clipPath:'inset(0% 0 0 0)',y:0,opacity:1}} transition={{duration:0.4,ease:[0.16,1,0.3,1],delay:0.1+i*0.08}}>{w}</motion.span>)}
        </h1>
        <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.6,duration:0.5}} className="font-ui text-lg sm:text-xl text-dr-cream/80 mb-8">Rooms from ₦25,000 · Benin City, Nigeria</motion.p>
        <motion.div initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:0.8,duration:0.4}}>
          <Button variant="primary" size="lg" className="w-[200px] h-14" onClick={()=>window.location.href='/rooms'}>Book Your Stay</Button>
        </motion.div>
      </div>
    </section>
    <section className="py-24 sm:py-32 lg:py-40 px-4 sm:px-6 lg:px-8 bg-surface">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{opacity:0}} whileInView={{opacity:1}} viewport={{once:true}} transition={{duration:0.5}} className="text-center mb-12 sm:mb-16">
          <p className="font-ui text-xs tracking-[0.08em] uppercase text-dr-gold mb-3">Our Residences</p>
          <h2 className="font-display text-3xl sm:text-4xl text-dr-ink">Where Comfort Meets Elegance</h2>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">{previewRooms.map((r,i)=><RoomCard key={r.id} room={r} index={i}/>)}</div>
        <div className="text-center mt-10 sm:mt-12"><Button variant="ghost" size="md" onClick={()=>window.location.href='/rooms'} className="inline-flex items-center gap-2">See All Rooms<ArrowRight className="w-4 h-4"/></Button></div>
      </div>
    </section>
    <section className="py-24 sm:py-32 lg:py-40 px-4 sm:px-6 lg:px-8 bg-dr-cream-alt">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          <div className="relative">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-dr-navy leading-tight">&ldquo;Designed for those who know the difference.&rdquo;</h2>
            <div className="hidden lg:block absolute -right-8 top-0 bottom-0 w-px bg-dr-gold"/>
          </div>
          <div className="space-y-6">
            <p className="font-ui text-lg text-dr-ink-light leading-relaxed">Diamond Residence is a premier hospitality destination in the heart of Benin City. We believe that true luxury lies in the details — the thread count of our linens, the warmth of our welcome, and the quiet confidence of spaces designed with intention.</p>
            <p className="font-ui text-lg text-dr-ink-light leading-relaxed">Every room is thoughtfully appointed to provide a serene retreat for business travellers and leisure guests alike. From our Pearl Rooms to the exclusive Executive Lounge, each space tells a story of understated opulence.</p>
          </div>
        </div>
      </div>
    </section>
    <section className="py-24 sm:py-32 lg:py-40 px-4 sm:px-6 lg:px-8 bg-surface">
      <div className="max-w-3xl mx-auto text-center">
        <span className="font-display text-dr-gold text-7xl sm:text-8xl leading-none">&ldquo;</span>
        <p className="font-display italic text-xl sm:text-2xl text-dr-navy mt-4 mb-6">We are new, but we are ready. Be the first to experience Diamond Residence.</p>
        <div className="w-16 h-px bg-dr-gold mx-auto"/>
      </div>
    </section>
    <footer className="bg-dr-navy-deep text-dr-cream py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 sm:gap-12">
          <div><h3 className="font-display text-2xl mb-3">Diamond Residence</h3><p className="font-ui text-sm text-dr-cream/60 leading-relaxed">Understated opulence in the heart of Benin City. Where every detail is designed for your comfort.</p></div>
          <div><h4 className="font-ui font-medium text-sm tracking-[0.08em] uppercase mb-4 text-dr-cream/80">Contact</h4><div className="space-y-2 font-ui text-sm text-dr-cream/60"><p>+234 800 123 4567</p><p>reservations@diamondresidence.com</p><p>12 Diamond Road, GRA, Benin City</p></div></div>
          <div><h4 className="font-ui font-medium text-sm tracking-[0.08em] uppercase mb-4 text-dr-cream/80">Quick Links</h4><div className="space-y-2 font-ui text-sm"><a href="/rooms" className="block text-dr-cream/60 hover:text-dr-gold transition-colors">Browse Rooms</a><a href="/booking/HTL-20260613-A3F9" className="block text-dr-cream/60 hover:text-dr-gold transition-colors">Find Your Booking</a><a href="/admin/login" className="block text-dr-cream/60 hover:text-dr-gold transition-colors">Staff Login</a></div></div>
        </div>
        <div className="mt-12 pt-8 border-t border-dr-cream/10"><p className="font-ui text-xs text-dr-cream/40 text-center">© 2026 Diamond Residence. All rights reserved.</p></div>
      </div>
    </footer>
  </main>
}
