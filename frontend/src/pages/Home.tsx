import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);

  return (
    <div className="relative min-h-screen bg-black overflow-hidden flex items-center justify-center">
      {/* Background Layer */}
      <motion.div
        style={{ y }}
        className="absolute inset-0 z-0"
      >
        <div
          className="absolute inset-0 bg-cover bg-center brightness-[0.6] blur-[8px]"
          style={{ backgroundImage: "url('/hero-bg.webp')" }}
        />
        {/* Overlays: Dark Overlay via linear-gradient and Vignette via shadow */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/40 to-[#121212] pointer-events-none" />
        <div className="absolute inset-0 shadow-[inset_0_0_200px_rgba(0,0,0,0.9)] pointer-events-none" />
      </motion.div>

      {/* Main Content Layer */}
      <div className="container relative z-10 mx-auto px-6 max-w-6xl flex flex-col items-center text-center -mt-10">

        {/* Floating Container */}
        <motion.div
          animate={{ y: [0, -5, 0, 5, 0] }}
          transition={{ duration: 6, ease: "easeInOut", repeat: Infinity }}
          className="flex flex-col items-center"
        >
          {/* Cinematic Reveal Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-5xl md:text-7xl font-semibold tracking-tight mb-6 text-white max-w-4xl"
          >
            Building Smart Digital Solutions.
          </motion.h1>

          {/* Staggered Content Delay 0.2s */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="text-lg md:text-xl text-white/80 mb-10 max-w-[600px] leading-relaxed font-light"
          >
            We engineer scalable web, mobile, and NestJS backend systems for the modern enterprise.
          </motion.p>

          {/* Staggered CTA Button Delay 0.4s */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
          >
            <Link
              to="/contact"
              className="relative overflow-hidden inline-flex items-center gap-2 bg-white/5 border border-white/20 text-white px-8 py-4 rounded-full font-medium hover:bg-white/10 transition-all group backdrop-blur-md"
            >
              Start Your Project <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />

              {/* Shimmer Effect */}
              <div className="absolute inset-0 -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent w-full animate-[shimmer_3s_infinite_linear]" />
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
      >
        <span className="text-white/40 text-[10px] tracking-widest uppercase">Scroll</span>
        <div className="w-[1px] h-16 bg-white/10 relative overflow-hidden">
          <motion.div
            animate={{ y: [-64, 64] }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-transparent via-white/50 to-transparent"
          />
        </div>
      </motion.div>
    </div>
  );
}
