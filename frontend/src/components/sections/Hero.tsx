import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden">
      {/* Background Patterns */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand rounded-full blur-[150px]" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-accent rounded-full blur-[150px]" />
        {/* Subtle grid pattern */}
        <div 
          className="absolute inset-0"
          style={{ backgroundImage: 'radial-gradient(circle at center, rgba(255,255,255,0.05) 1px, transparent 1px)', backgroundSize: '40px 40px' }}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10 max-w-6xl w-full flex flex-col md:flex-row items-center gap-12 lg:gap-24 mt-12 md:mt-0">
        
        {/* Left Content */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex-1 space-y-8"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-card border-brand/30 text-brand-light text-sm font-medium mb-4">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-light"></span>
            </span>
            Premium IT Solutions
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-white leading-[1.1]">
            Building <span className="text-gradient">Smart</span><br />
            Digital Solutions.
          </h1>
          
          <p className="text-lg lg:text-xl text-text-secondary max-w-[500px] leading-relaxed">
            We create scalable web, app, and backend systems engineered for the modern enterprise, taking your startup to the next level.
          </p>
          
          <div className="flex items-center gap-4 pt-4">
             <a 
                href="#services"
                className="relative overflow-hidden inline-flex items-center gap-2 bg-brand text-white px-8 py-4 rounded-full font-semibold hover:bg-brand-light transition-all shadow-[0_0_20px_var(--color-brand-glow)] hover:shadow-[0_0_30px_var(--color-brand-glow)] hover:-translate-y-1"
             >
                Get Started <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
             </a>
             <a 
                href="#portfolio"
                className="inline-flex items-center justify-center px-8 py-4 rounded-full font-semibold text-white glass-card hover:bg-white/10 transition-all border border-white/10 hover:border-white/20"
             >
                View Work
             </a>
          </div>
        </motion.div>

        {/* Right Visual */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="flex-1 relative w-full aspect-square md:aspect-auto md:h-[600px] flex items-center justify-center"
        >
          {/* Main Image Container */}
          <div className="relative w-full max-w-[500px] mx-auto z-10 glass-card p-2 rounded-[2rem]">
            <img 
              src="/hero-visual.png" 
              alt="Digital Solutions" 
              className="w-full h-auto rounded-[1.5rem] shadow-2xl object-cover aspect-[4/5] opacity-90"
            />
          </div>

          {/* Floating Elements */}
          <motion.div 
            animate={{ y: [-15, 15, -15], rotate: [0, 5, 0] }}
            transition={{ duration: 6, ease: "easeInOut", repeat: Infinity }}
            className="absolute -top-10 -right-5 z-20 glass-pill px-6 py-4 flex items-center gap-4"
          >
            <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center text-accent">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>
            </div>
            <div>
              <div className="text-white font-bold">100%</div>
              <div className="text-text-secondary text-xs">Robust Web Apps</div>
            </div>
          </motion.div>

          <motion.div 
            animate={{ y: [15, -15, 15], rotate: [0, -5, 0] }}
            transition={{ duration: 7, ease: "easeInOut", repeat: Infinity, delay: 1 }}
            className="absolute -bottom-5 -left-5 z-20 glass-card rounded-2xl p-4 flex items-center gap-3 backdrop-blur-2xl"
          >
            <div className="w-10 h-10 rounded-full bg-brand/20 flex items-center justify-center text-brand">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>
            </div>
            <div>
              <div className="text-white font-bold text-sm">Scalable</div>
              <div className="text-text-secondary text-[10px]">Infrastructure</div>
            </div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}
